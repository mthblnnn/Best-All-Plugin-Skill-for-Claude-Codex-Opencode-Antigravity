import { ConfigurationError } from "../domain/configurationErrors.js";
import { PRODUCT_IDENTITY } from "../identity.js";
/** Refusal when a surgical Vibe TOML edit cannot preserve unrelated text. */
export class VibeConfigurationEditError extends ConfigurationError {
}
import { clientConfigurationRecordSchema, isEmptyClientConfigurationText, } from "./ClientConfigurationValues.js";
import { endOfContainer, endOfTomlValue, finishTomlEdit, isBlankOrComment, parseAssignment, parseClientToml, parseTomlTableHeader, readTrivia, rebuildDelimitedEntries, skipWsAndComments, tomlAssignmentSpan, tomlCommentLines, tomlInlineKey, tomlInlineValue, tomlSourceLayout, tomlStringModeAfter, tomlTextHolds, withoutTrailingLineFeeds, } from "./ClientConfigurationToml.js";
const VIBE_ENTRY_FIELD_ORDER = ["name", "transport", "command", "args"];
const isPlainTomlObject = (value) => value !== null &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    !(value instanceof Date);
const isTomlTableArray = (value) => Array.isArray(value) &&
    value.length > 0 &&
    value.every((item) => clientConfigurationRecordSchema.safeParse(item).success);
const stripCarriageReturn = (line) => line.endsWith("\r") ? line.slice(0, -1) : line;
function* orderedVibeEntries(entry) {
    const keys = Object.keys(entry);
    const leading = VIBE_ENTRY_FIELD_ORDER.filter((key) => Object.hasOwn(entry, key));
    const rest = keys.filter((key) => !VIBE_ENTRY_FIELD_ORDER.includes(key));
    for (const key of [...leading, ...rest])
        yield [key, entry[key]];
}
const stringifyVibeTableArray = (items, path) => items
    .map((item) => stringifyVibeSection(orderedVibeEntries(item), path, true))
    .join("\n");
const stringifyVibeSection = (entries, path, arrayEntry = false) => {
    const fields = [];
    const sections = [];
    for (const [name, value] of entries) {
        const key = tomlInlineKey(name);
        const childPath = path === "" ? key : `${path}.${key}`;
        if (isPlainTomlObject(value))
            sections.push(stringifyVibeToml(value, childPath));
        else if (isTomlTableArray(value))
            sections.push(stringifyVibeTableArray(value, childPath));
        else
            fields.push(`${key} = ${tomlInlineValue(value)}`);
    }
    if (arrayEntry)
        fields.unshift(`[[${path}]]`);
    else if (path !== "" && (fields.length > 0 || sections.length === 0))
        fields.unshift(`[${path}]`);
    if (fields.length > 0)
        sections.unshift(`${fields.join("\n")}\n`);
    return sections.join("\n");
};
/** Serialize a Vibe TOML document with `[[table]]` array-of-tables sections. */
export const stringifyVibeToml = (table, path = "") => stringifyVibeSection(Object.entries(table), path);
/** All `[[mcp_servers]]` table entries in `document` whose `name` matches `serverKey`. */
export const vibeServerEntries = (document, serverKey) => {
    if (!Array.isArray(document.mcp_servers))
        return [];
    const matches = [];
    for (const item of document.mcp_servers) {
        const parsed = clientConfigurationRecordSchema.safeParse(item);
        if (parsed.success && parsed.data.name === serverKey)
            matches.push(parsed.data);
    }
    return matches;
};
const isVibeServerArrayHeader = (header) => header.array && header.path.length === 1 && header.path[0] === "mcp_servers";
const isVibeServerSubtableHeader = (header) => header.path.length > 1 && header.path[0] === "mcp_servers";
/** End line (exclusive) of one TOML table section up to the next header. */
const vibeSectionRange = (lines, startIndex) => {
    let index = startIndex + 1;
    let mode = "none";
    while (index < lines.length) {
        const line = stripCarriageReturn(lines[index] ?? "");
        if (mode !== "none") {
            mode = tomlStringModeAfter(line, mode);
            index += 1;
            continue;
        }
        if (parseTomlTableHeader(line) !== undefined)
            break;
        mode = tomlStringModeAfter(line, "none");
        index += 1;
    }
    // Keep trailing comments and blank lines attached to the following section.
    let end = index;
    while (end > startIndex + 1 &&
        isBlankOrComment(stripCarriageReturn(lines[end - 1] ?? "")))
        end -= 1;
    return end;
};
const vibeBlockServerName = (blockText) => {
    try {
        const parsed = parseClientToml(blockText);
        const list = parsed.mcp_servers;
        if (!Array.isArray(list) || list.length === 0)
            return undefined;
        const entry = clientConfigurationRecordSchema.safeParse(list[0]);
        return entry.success && typeof entry.data.name === "string"
            ? entry.data.name
            : undefined;
    }
    catch (cause) {
        void cause;
        return undefined;
    }
};
const vibeInlineEntryName = (elementText) => {
    try {
        const value = parseClientToml(`value = ${elementText}`).value;
        const parsed = clientConfigurationRecordSchema.safeParse(value);
        return parsed.success && typeof parsed.data.name === "string"
            ? parsed.data.name
            : undefined;
    }
    catch (cause) {
        void cause;
        return undefined;
    }
};
const editInlineVibeServerArray = (arrayText, serverKey, entry) => {
    if (!arrayText.startsWith("["))
        return undefined;
    const end = endOfContainer(arrayText, 0);
    if (arrayText[end - 1] !== "]")
        return undefined;
    const pairs = [];
    const comments = [];
    let index = 1;
    let trailing = "";
    const insertion = entry === undefined ? undefined : tomlInlineValue(entry);
    let replaced = false;
    while (index < end - 1) {
        const trivia = readTrivia(arrayText, index, end - 1);
        if (trivia.next >= end - 1) {
            trailing = trivia.text;
            break;
        }
        const valueEnd = endOfTomlValue(arrayText, trivia.next);
        if (valueEnd > end - 1)
            return undefined;
        const itemText = arrayText.slice(trivia.next, valueEnd);
        const matches = vibeInlineEntryName(itemText) === serverKey;
        if (matches) {
            for (const comment of tomlCommentLines(itemText))
                comments.push(comment);
            if (insertion !== undefined && !replaced) {
                pairs.push({ leading: trivia.text, text: insertion, drop: false });
                replaced = true;
            }
            else {
                pairs.push({ leading: trivia.text, text: itemText, drop: true });
            }
        }
        else {
            pairs.push({ leading: trivia.text, text: itemText, drop: false });
        }
        index = valueEnd;
    }
    const trailingInsertion = replaced ? undefined : insertion;
    if (trailingInsertion === undefined &&
        !replaced &&
        pairs.every((pair) => !pair.drop))
        return { text: arrayText, comments };
    return {
        text: rebuildDelimitedEntries(pairs, trailing, trailingInsertion, "[", "]"),
        comments,
    };
};
const formatVibeEntryLines = (entry, crlf) => {
    const fragment = withoutTrailingLineFeeds(stringifyVibeTableArray([entry], "mcp_servers"));
    return fragment.split("\n").map((line) => (crlf ? `${line}\r` : line));
};
const flushPending = (state) => {
    for (const line of state.pending)
        state.kept.push(line);
    state.pending.length = 0;
};
const appendVibeLines = (kept, lines, crlf) => {
    for (const line of lines)
        kept.push(crlf && !line.endsWith("\r") ? `${line}\r` : line);
};
const handleVibeServerBlock = (lineIndex, context) => {
    const { lines, serverKey, entry, crlf, state } = context;
    const endIndex = vibeSectionRange(lines, lineIndex);
    const blockLines = lines.slice(lineIndex, endIndex);
    const blockText = blockLines.map(stripCarriageReturn).join("\n");
    const isTarget = vibeBlockServerName(blockText) === serverKey;
    state.currentServerIsTarget = isTarget;
    if (!isTarget) {
        flushPending(state);
        for (const line of blockLines)
            state.kept.push(line);
        return endIndex;
    }
    const comments = tomlCommentLines(blockText);
    if (entry !== undefined && !state.replaced) {
        flushPending(state);
        appendVibeLines(state.kept, comments, crlf);
        for (const line of formatVibeEntryLines(entry, crlf))
            state.kept.push(line);
        state.replaced = true;
    }
    else if (comments.length > 0) {
        flushPending(state);
        appendVibeLines(state.kept, comments, crlf);
    }
    else {
        state.pending.length = 0;
    }
    return endIndex;
};
const handleVibeServerSubtable = (lineIndex, context) => {
    const { lines, crlf, state } = context;
    const endIndex = vibeSectionRange(lines, lineIndex);
    const blockLines = lines.slice(lineIndex, endIndex);
    if (!state.currentServerIsTarget) {
        flushPending(state);
        for (const line of blockLines)
            state.kept.push(line);
        return endIndex;
    }
    const blockText = blockLines.map(stripCarriageReturn).join("\n");
    const comments = tomlCommentLines(blockText);
    if (comments.length > 0) {
        flushPending(state);
        appendVibeLines(state.kept, comments, crlf);
    }
    else {
        state.pending.length = 0;
    }
    return endIndex;
};
const handleVibeAssignment = (lineIndex, assignment, context) => {
    const { source, lines, lineStarts, tablePath, serverKey, entry, crlf, state, } = context;
    const span = tomlAssignmentSpan(source, lineStarts, lineIndex, assignment.equals);
    const open = skipWsAndComments(source, span.valueOffset);
    const isRootInlineServers = tablePath.length === 0 &&
        assignment.segments.length === 1 &&
        assignment.segments[0] === "mcp_servers" &&
        source[open] === "[";
    flushPending(state);
    if (isRootInlineServers) {
        const edited = editInlineVibeServerArray(source.slice(open, span.valueEnd), serverKey, entry);
        const replacement = edited === undefined
            ? source.slice(span.lineStart, span.statementEnd)
            : `${source.slice(span.lineStart, open)}${edited.text}${source.slice(span.valueEnd, span.statementEnd)}`;
        for (const piece of replacement.split("\n"))
            state.kept.push(piece);
        if (edited !== undefined)
            appendVibeLines(state.kept, edited.comments, crlf);
        state.inlineArray = true;
        state.replaced = true;
    }
    else {
        for (let i = lineIndex; i <= span.endLine; i += 1)
            state.kept.push(lines[i] ?? "");
    }
    return span.endLine + 1;
};
const upsertVibeServerSection = (originalText, serverKey, entry) => {
    const { source, lines, lineStarts, crlf } = tomlSourceLayout(originalText);
    const state = {
        kept: [],
        pending: [],
        replaced: false,
        inlineArray: false,
        currentServerIsTarget: false,
    };
    let mode = "none";
    let tablePath = [];
    let lineIndex = 0;
    while (lineIndex < lines.length) {
        const physical = lines[lineIndex] ?? "";
        const line = stripCarriageReturn(physical);
        if (mode !== "none") {
            mode = tomlStringModeAfter(line, mode);
            state.kept.push(physical);
            lineIndex += 1;
            continue;
        }
        const header = parseTomlTableHeader(line);
        if (header !== undefined) {
            tablePath = header.path;
            if (isVibeServerArrayHeader(header)) {
                lineIndex = handleVibeServerBlock(lineIndex, {
                    lines,
                    serverKey,
                    entry,
                    crlf,
                    state,
                });
                continue;
            }
            if (isVibeServerSubtableHeader(header)) {
                lineIndex = handleVibeServerSubtable(lineIndex, {
                    lines,
                    crlf,
                    state,
                });
                continue;
            }
            flushPending(state);
            state.kept.push(physical);
            lineIndex += 1;
            continue;
        }
        const assignment = parseAssignment(line);
        if (assignment !== undefined) {
            lineIndex = handleVibeAssignment(lineIndex, assignment, {
                source,
                lines,
                lineStarts,
                tablePath,
                serverKey,
                entry,
                crlf,
                state,
            });
            mode = "none";
            continue;
        }
        if (isBlankOrComment(line)) {
            if (line.trimStart().startsWith("#")) {
                flushPending(state);
                state.kept.push(physical);
            }
            else
                state.pending.push(physical);
            lineIndex += 1;
            continue;
        }
        mode = tomlStringModeAfter(line, "none");
        flushPending(state);
        state.kept.push(physical);
        lineIndex += 1;
    }
    flushPending(state);
    return finishTomlEdit(state.kept, originalText, crlf, entry !== undefined && !state.replaced && !state.inlineArray
        ? stringifyVibeTableArray([entry], "mcp_servers")
        : undefined);
};
const withoutEmptyVibeServerArray = (document) => {
    if (!Array.isArray(document.mcp_servers) || document.mcp_servers.length > 0)
        return document;
    const { mcp_servers: empty, ...rest } = document;
    void empty;
    return rest;
};
/**
 * Keep an existing Mistral Vibe `config.toml` intact aside from REA's
 * `[[mcp_servers]]` entry. Refuses the edit instead of silently rewriting
 * unrelated text if the surgical result would alter any other parsed value.
 */
export const serializeVibeConfiguration = (document, originalText) => {
    if (originalText === undefined ||
        isEmptyClientConfigurationText(originalText))
        return stringifyVibeToml(document);
    const edited = upsertVibeServerSection(originalText, PRODUCT_IDENTITY.mcpServerKey, vibeServerEntries(document, PRODUCT_IDENTITY.mcpServerKey).at(-1));
    if (!tomlTextHolds(edited, document, withoutEmptyVibeServerArray))
        throw new VibeConfigurationEditError("Mistral Vibe CLI config.toml could not be edited in place without altering unrelated settings or comments; update the file manually instead.");
    return edited;
};

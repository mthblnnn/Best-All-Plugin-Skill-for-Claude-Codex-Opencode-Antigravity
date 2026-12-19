import { mapSchemaChildren, schemaArrays, schemaChildren, schemaMaps, setOwnSchemaProperty, } from "./jsonSchemaKeywords.js";
import { isRecord } from "../kernel/isRecord.js";
/** Keywords that change how a reference resolves inside the subschema that holds them. */
const RESOLUTION_KEYWORDS = new Set([
    "$id",
    "$anchor",
    "$dynamicAnchor",
    "$dynamicRef",
    "$recursiveAnchor",
    "$recursiveRef",
]);
const DEFINITION_KEYWORDS = ["$defs", "definitions"];
const ALTERNATIVE_KEYWORDS = new Set(["anyOf", "oneOf"]);
// Up to this serialized size an alternative stays inline: a reference and a
// definition entry add about 45 bytes, and validators compile a small
// alternative into little code. Measured on inspect_analysis_view, larger
// alternatives as definitions cut the SDK validator's compile peak from about
// 500 to 185 MiB while the schema shrank.
export const INLINE_ALTERNATIVE_BYTES = 1024;
// A definition name that is its own JSON Pointer token and URI fragment.
const PLAIN_DEFINITION_NAME = /^[A-Za-z0-9_.-]+$/u;
/**
 * Lay out a projected output schema so that clients' validators compile it
 * in bounded pieces. Validators such as Ajv compile each definition into its
 * own function, but a union with inline alternatives compiles into one
 * function that holds every alternative. For inspect_analysis_view that one
 * function covered every view result, and the MCP SDK's default validator
 * spent seconds and about 500 MiB compiling it.
 *
 * Each large union alternative becomes a definition of its own. Definitions
 * that are identical after this are merged, which also removes the copies
 * that Zod emits for equal schemas built separately.
 *
 * Moving a subschema keeps its meaning only when every reference resolves
 * against the root's definitions by a plain name and nothing re-scopes
 * resolution, so any other schema is returned unchanged.
 */
export const shareOutputDefinitions = (root) => {
    const keyword = definitionKeyword(root);
    if (keyword === undefined)
        return root;
    const definitions = root[keyword];
    if (!isRecord(definitions))
        return root;
    const prefix = `#/${keyword}/`;
    const names = new Set(Object.keys(definitions));
    if (!resolvesWithinDefinitions(root, prefix, names))
        return root;
    return mergeIdenticalDefinitions(hoistLargeAlternatives(root, keyword, definitions, prefix), keyword, prefix);
};
const definitionKeyword = (root) => {
    let found;
    for (const keyword of DEFINITION_KEYWORDS) {
        if (!Object.hasOwn(root, keyword))
            continue;
        if (found !== undefined)
            return undefined;
        found = keyword;
    }
    return found;
};
const jsonStringLength = (text) => {
    let len = 2;
    for (let i = 0; i < text.length; i++) {
        const code = text.charCodeAt(i);
        if (code === 0x22 ||
            code === 0x5c ||
            code < 0x20 ||
            (code >= 0xd800 && code <= 0xdfff))
            return JSON.stringify(text).length;
        len += 1;
    }
    return len;
};
const isOmittedJsonValue = (value) => value === undefined ||
    typeof value === "function" ||
    typeof value === "symbol";
const exceedsJsonArrayLength = (items, limit, used) => {
    used.total += 2;
    if (used.total > limit)
        return true;
    for (let i = 0; i < items.length; i++) {
        if (i > 0) {
            used.total += 1;
            if (used.total > limit)
                return true;
        }
        const item = items[i];
        if (isOmittedJsonValue(item)) {
            used.total += 4;
            if (used.total > limit)
                return true;
            continue;
        }
        if (exceedsJsonLengthStep(item, limit, used))
            return true;
    }
    return false;
};
const exceedsJsonObjectLength = (object, limit, used) => {
    if (typeof object.toJSON === "function") {
        const text = JSON.stringify(object);
        used.total += text === undefined ? 0 : text.length;
        return used.total > limit;
    }
    used.total += 2;
    if (used.total > limit)
        return true;
    let first = true;
    for (const key in object) {
        if (!Object.hasOwn(object, key))
            continue;
        const child = object[key];
        if (isOmittedJsonValue(child))
            continue;
        if (!first) {
            used.total += 1;
            if (used.total > limit)
                return true;
        }
        first = false;
        used.total += jsonStringLength(key) + 1;
        if (used.total > limit || exceedsJsonLengthStep(child, limit, used))
            return true;
    }
    return false;
};
const exceedsJsonLengthStep = (value, limit, used) => {
    if (typeof value === "string") {
        used.total += jsonStringLength(value);
        return used.total > limit;
    }
    if (value === null || typeof value !== "object") {
        const serialized = JSON.stringify(value);
        used.total += serialized === undefined ? 4 : serialized.length;
        return used.total > limit;
    }
    if (Array.isArray(value))
        return exceedsJsonArrayLength(value, limit, used);
    return exceedsJsonObjectLength(value, limit, used);
};
/** Short-circuiting check equivalent to `JSON.stringify(value).length > limit`. */
const exceedsJsonLength = (value, limit) => exceedsJsonLengthStep(value, limit, { total: 0 });
const everySchemaChild = (node, visit) => {
    for (const key in node) {
        if (!Object.hasOwn(node, key))
            continue;
        const value = node[key];
        if (schemaMaps.has(key)) {
            if (!isRecord(value))
                continue;
            for (const name in value) {
                if (Object.hasOwn(value, name) && !visit(value[name]))
                    return false;
            }
        }
        else {
            const singleton = schemaChildren.has(key);
            if (!singleton && !schemaArrays.has(key))
                continue;
            if (Array.isArray(value)) {
                for (let i = 0; i < value.length; i++) {
                    if (!visit(value[i]))
                        return false;
                }
            }
            else if (singleton && !visit(value)) {
                return false;
            }
        }
    }
    return true;
};
const resolvesWithinDefinitions = (schema, prefix, names) => {
    const visit = (schema) => {
        if (!isRecord(schema))
            return true;
        for (const keyword in schema) {
            if (!Object.hasOwn(schema, keyword))
                continue;
            if (RESOLUTION_KEYWORDS.has(keyword))
                return false;
        }
        if (Object.hasOwn(schema, "$ref")) {
            const reference = schema.$ref;
            if (typeof reference !== "string" || !reference.startsWith(prefix))
                return false;
            const name = reference.slice(prefix.length);
            if (!PLAIN_DEFINITION_NAME.test(name) || !names.has(name))
                return false;
        }
        return everySchemaChild(schema, visit);
    };
    return visit(schema);
};
const hoistLargeAlternatives = (root, keyword, definitions, prefix) => {
    const hoisted = {};
    let hasHoisted = false;
    const names = new Set(Object.keys(definitions));
    let next = 0;
    const freshName = () => {
        let name;
        do
            name = `__branch${next++}`;
        while (names.has(name));
        names.add(name);
        return name;
    };
    const visit = (schema, own) => {
        if (!isRecord(schema))
            return schema;
        return mapSchemaChildren(schema, (child, parent) => {
            const rebuilt = visit(child);
            if (!ALTERNATIVE_KEYWORDS.has(parent) ||
                !isRecord(rebuilt) ||
                Object.hasOwn(rebuilt, "$ref") ||
                !exceedsJsonLength(rebuilt, INLINE_ALTERNATIVE_BYTES))
                return rebuilt;
            const name = freshName();
            setOwnSchemaProperty(hoisted, name, rebuilt);
            hasHoisted = true;
            return { $ref: `${prefix}${name}` };
        }, own);
    };
    let rebuiltDefinitions;
    for (const name in definitions) {
        if (!Object.hasOwn(definitions, name))
            continue;
        const body = definitions[name];
        const rebuilt = visit(body);
        if (rebuilt !== body) {
            if (rebuiltDefinitions === undefined)
                rebuiltDefinitions = { ...definitions };
            setOwnSchemaProperty(rebuiltDefinitions, name, rebuilt);
        }
    }
    const rebuiltRoot = visit(root, keyword);
    if (!hasHoisted && rebuiltDefinitions === undefined && rebuiltRoot === root)
        return root;
    return {
        ...rebuiltRoot,
        [keyword]: hasHoisted
            ? { ...(rebuiltDefinitions ?? definitions), ...hoisted }
            : (rebuiltDefinitions ?? definitions),
    };
};
const addReferrer = (referrers, target, caller) => {
    let set = referrers.get(target);
    if (set === undefined) {
        set = new Set();
        referrers.set(target, set);
    }
    set.add(caller);
};
const collectDefinitionReferrers = (caller, node, prefix, referrers) => {
    const visit = (node) => {
        if (!isRecord(node))
            return true;
        if (Object.hasOwn(node, "$ref")) {
            const reference = node.$ref;
            if (typeof reference === "string" && reference.startsWith(prefix))
                addReferrer(referrers, reference.slice(prefix.length), caller);
        }
        return everySchemaChild(node, visit);
    };
    visit(node);
};
const redirectWithAliases = (node, aliases, prefix, onTarget, ownKeyword) => {
    if (!isRecord(node))
        return node;
    const rebuilt = mapSchemaChildren(node, (child) => redirectWithAliases(child, aliases, prefix, onTarget), ownKeyword);
    if (!Object.hasOwn(rebuilt, "$ref"))
        return rebuilt;
    const reference = rebuilt.$ref;
    if (typeof reference !== "string" || !reference.startsWith(prefix))
        return rebuilt;
    const target = aliases.get(reference.slice(prefix.length));
    if (target === undefined)
        return rebuilt;
    onTarget?.(target);
    return { ...rebuilt, $ref: `${prefix}${target}` };
};
const seedMergeState = (definitions, prefix) => {
    const order = new Map();
    const live = new Map();
    const bodyText = new Map();
    const firstByBody = new Map();
    const referrers = new Map();
    const finalAlias = new Map();
    let index = 0;
    for (const name in definitions) {
        if (!Object.hasOwn(definitions, name))
            continue;
        order.set(name, index++);
        const body = definitions[name];
        // Zod emits equal schemas with the same key order. A body that differs
        // only in key order stays separate, which costs bytes, not meaning.
        const text = JSON.stringify(body);
        const first = firstByBody.get(text);
        if (first === undefined) {
            firstByBody.set(text, name);
            bodyText.set(name, text);
            live.set(name, body);
        }
        else {
            finalAlias.set(name, first);
        }
    }
    if (finalAlias.size > 0) {
        for (const [name, body] of live)
            collectDefinitionReferrers(name, body, prefix, referrers);
    }
    return { order, live, bodyText, firstByBody, referrers, finalAlias };
};
const runMergeRound = (state, roundMerged, prefix) => {
    const dirtySet = new Set();
    for (const loser of roundMerged.keys()) {
        const callers = state.referrers.get(loser);
        if (callers === undefined)
            continue;
        for (const caller of callers) {
            if (state.live.has(caller))
                dirtySet.add(caller);
        }
    }
    const nextMerged = new Map();
    if (dirtySet.size === 0)
        return nextMerged;
    const dirty = [...dirtySet].sort((left, right) => state.order.get(left) - state.order.get(right));
    for (const name of dirty) {
        state.firstByBody.delete(state.bodyText.get(name));
        const nextBody = redirectWithAliases(state.live.get(name), roundMerged, prefix, (target) => addReferrer(state.referrers, target, name));
        state.live.set(name, nextBody);
    }
    for (const name of dirty) {
        const text = JSON.stringify(state.live.get(name));
        const existing = state.firstByBody.get(text);
        if (existing === undefined) {
            state.firstByBody.set(text, name);
            state.bodyText.set(name, text);
            continue;
        }
        const nameWins = state.order.get(name) < state.order.get(existing);
        const winner = nameWins ? name : existing;
        const loser = nameWins ? existing : name;
        if (nameWins) {
            state.firstByBody.set(text, winner);
            state.bodyText.set(winner, text);
        }
        state.bodyText.delete(loser);
        state.live.delete(loser);
        nextMerged.set(loser, winner);
        state.finalAlias.set(loser, winner);
    }
    return nextMerged;
};
/**
 * Merge definitions with identical bodies into the first of them, repeating
 * until no two remain identical, because a merge can make the definitions
 * that reference the merged ones identical too.
 */
const mergeIdenticalDefinitions = (root, keyword, prefix) => {
    const definitions = root[keyword];
    const state = seedMergeState(definitions, prefix);
    // Each round finishes reading its incoming aliases before recording new ones.
    let roundMerged = state.finalAlias;
    while (roundMerged.size > 0)
        roundMerged = runMergeRound(state, roundMerged, prefix);
    if (state.finalAlias.size === 0)
        return root;
    for (const [loser, initial] of state.finalAlias) {
        let target = initial;
        while (state.finalAlias.has(target))
            target = state.finalAlias.get(target);
        state.finalAlias.set(loser, target);
    }
    const mergedDefinitions = {};
    for (const [name, body] of state.live)
        setOwnSchemaProperty(mergedDefinitions, name, body);
    const redirectedRoot = redirectWithAliases(root, state.finalAlias, prefix, undefined, keyword);
    return { ...redirectedRoot, [keyword]: mergedDefinitions };
};

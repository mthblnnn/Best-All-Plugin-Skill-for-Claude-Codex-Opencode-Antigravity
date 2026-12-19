import { FAILURE_DELIVERY, OMITTED_FAILURE_DETAILS, TRUNCATED_FAILURE_FIELDS, } from "./agentResultBudget.js";
import { analysisErrorProjectionSchema } from "./analysisErrorProjectionSchema.js";
import { createEvidence } from "./evidence.js";
import { jsonValueByteLength } from "./jsonValueByteLength.js";
import { unknownTarget } from "./targetIdentity.js";
/**
 * The Evidence each adapter retains a failure in when the failure itself,
 * not a partial observation, does not fit the agent result budget or one
 * response. A failure has no analysis subject of its own.
 */
const FAILURE_EVIDENCE = {
    mcp: {
        operation: "mcp_tool_error",
        provider: { id: "rea-mcp", name: "REA MCP delivery", version: "1" },
    },
    cli: {
        operation: "cli_command_error",
        provider: { id: "rea-cli", name: "REA CLI delivery", version: "1" },
    },
};
/**
 * Retain a failure's complete facts as Evidence. `result` is what the
 * caller would have received; `rawResult`, when present, is the complete
 * wire result it came from.
 */
export const failureEvidence = (adapter, tool, result, rawResult) => {
    const { operation, provider } = FAILURE_EVIDENCE[adapter];
    return createEvidence(unknownTarget("unsupported-subject"), provider, {
        operation,
        parameters: { tool_name: tool },
        result,
        ...(rawResult === undefined ? {} : { rawResult }),
    });
};
const ELLIPSIS = "…";
/** The longest prefix of `text`, marked as shortened, whose JSON fits `bytes`. */
const shortened = (text, bytes) => {
    let low = 0;
    let high = text.length;
    while (low < high) {
        const length = Math.ceil((low + high) / 2);
        if (jsonValueByteLength(text.slice(0, length) + ELLIPSIS) <= bytes)
            low = length;
        else
            high = length - 1;
    }
    // Never split a surrogate pair.
    const end = low > 0 && /[\uD800-\uDBFF]/u.test(text.charAt(low - 1)) ? low - 1 : low;
    return text.slice(0, end) + ELLIPSIS;
};
/**
 * A failure bounded to `limitBytes` of compact JSON: its code, category,
 * retry, recovery and delivery facts whole, as many of its detail fields as
 * fit (smallest first, in their original order), the names of those left
 * out, and its message and remediation shortened only when even those do
 * not fit. The retained failure Evidence holds every fact.
 */
export const boundedFailureSummary = (failure, limitBytes, delivery) => {
    const { details = {}, ...core } = failure;
    const keys = Object.keys(details);
    const build = (head, kept, truncated) => ({
        ...head,
        details: {
            ...Object.fromEntries(keys
                .filter((key) => kept.has(key))
                .map((key) => [key, details[key]])),
            [OMITTED_FAILURE_DETAILS]: keys.filter((key) => !kept.has(key)),
            ...(truncated.length === 0
                ? {}
                : { [TRUNCATED_FAILURE_FIELDS]: truncated }),
            [FAILURE_DELIVERY]: delivery,
        },
    });
    const size = (value) => jsonValueByteLength(value, limitBytes + 1);
    let head = core;
    let truncated = [];
    const bare = build(head, new Set(), truncated);
    if (size(bare) > limitBytes) {
        // Only the producer's own text can be shortened; every other field is
        // a small fixed fact. Each text gets an equal share of what is left.
        truncated = ["message", "remediation.action"];
        const fixed = size(build({ ...core, message: ELLIPSIS, remediation: { action: ELLIPSIS } }, new Set(), truncated));
        const share = Math.max(jsonValueByteLength(ELLIPSIS), Math.floor((limitBytes - fixed) / 2) + jsonValueByteLength(ELLIPSIS));
        head = {
            ...core,
            message: shortened(core.message, share),
            remediation: { action: shortened(core.remediation.action, share) },
        };
    }
    const kept = new Set();
    const candidates = keys
        .map((key) => ({
        key,
        bytes: jsonValueByteLength(details[key], limitBytes + 1),
    }))
        .filter(({ bytes }) => bytes <= limitBytes)
        .sort((left, right) => left.bytes - right.bytes);
    for (const { key } of candidates) {
        kept.add(key);
        if (size(build(head, kept, truncated)) > limitBytes)
            kept.delete(key);
    }
    // A code's required details (such as an integrity mismatch's
    // logical_path) stay, even over the budget: a summary that fails the
    // error schema is not a recognizable failure. Restore omitted fields,
    // smallest first, until the summary conforms, then drop again any restored
    // field it does not need.
    const conforms = () => analysisErrorProjectionSchema.safeParse(build(head, kept, truncated))
        .success;
    const restored = [];
    const omitted = keys
        .filter((key) => !kept.has(key))
        .map((key) => ({
        key,
        bytes: jsonValueByteLength(details[key]),
    }))
        .sort((left, right) => left.bytes - right.bytes);
    for (const { key } of omitted) {
        if (conforms())
            break;
        kept.add(key);
        restored.push(key);
    }
    for (const key of restored.reverse()) {
        kept.delete(key);
        if (!conforms())
            kept.add(key);
    }
    return build(head, kept, truncated);
};

import { JsonSchemaReferences, } from "./jsonSchemaReferences.js";
import { z } from "zod";
import { advertisedInputExamples } from "./advertisedInputExamples.js";
import { presentInputJsonSchema } from "./inputSchemaPresentation.js";
import { fallbackPropertyDescription } from "./propertyFallbackDescriptions.js";
import { presentOutputJsonSchema } from "./outputSchemaPresentation.js";
import { schemaArrays, schemaChildren, schemaMaps, schemaLiteralValues, } from "./jsonSchemaKeywords.js";
import { digestCanonicalValue } from "../domain/canonicalDigest.js";
import { shareOutputDefinitions } from "./outputSchemaDefinitions.js";
import { getEvidenceInputContract, isDeclaredEvidenceRecord, } from "../domain/evidenceInputContract.js";
import { isRecord } from "../kernel/isRecord.js";
import { presentObjectRoot, schemaAnnotations, } from "../domain/schemaAnnotations.js";
import { agentBudgetSummaryResultOf } from "../domain/agentResultBudget.js";
import { isAgentBudgetOperation } from "../domain/agentBudgetOperations.js";
// Contracts are immutable module values. Build each advertised wrapper once so
// its memoized projection serves every server in the process, not only the
// server that registered it.
const advertisedInputSchemas = new WeakMap();
const advertisedOutputSchemas = new WeakMap();
const oncePerContract = (cache, contract, build) => {
    const cached = cache.get(contract);
    if (cached !== undefined)
        return cached;
    const built = build();
    cache.set(contract, built);
    return built;
};
/** The instruction an advertised complete observation carries after its description. */
export const COMPLETE_OBSERVATION_GUIDANCE = "Pass the complete returned normalized_result unchanged. Its fields are omitted from this declaration; the server still validates the complete canonical observation.";
/**
 * Apply typed presentation annotations while Zod projects an advertised input.
 * Running inside this projection only keeps `--schema`, output schemas and
 * every other JSON Schema conversion of the same Zod schema canonical.
 */
const presentAnnotatedInput = ({ zodSchema, jsonSchema, }) => {
    if (isDeclaredEvidenceRecord(zodSchema)) {
        const description = typeof jsonSchema.description === "string"
            ? jsonSchema.description
            : undefined;
        for (const key of Object.keys(jsonSchema))
            delete jsonSchema[key];
        Object.assign(jsonSchema, {
            ...(description === undefined ? {} : { description }),
            anyOf: [
                {
                    type: "object",
                    properties: {
                        kind: { type: "string", enum: ["retained-evidence"] },
                        evidence_id: { type: "string" },
                    },
                    required: ["kind", "evidence_id"],
                    additionalProperties: false,
                },
                { type: "object" },
            ],
        });
        return;
    }
    if (schemaAnnotations(zodSchema)?.completeObservation !== true)
        return;
    // These operands are complete producer results, not fields an agent builds,
    // so the wire declaration omits the repeated result schema.
    if (jsonSchema.type !== "object")
        throw new TypeError("A complete observation annotation requires an object schema");
    const description = [jsonSchema.description, COMPLETE_OBSERVATION_GUIDANCE]
        .filter((text) => typeof text === "string")
        .join(" ");
    for (const key of Object.keys(jsonSchema))
        delete jsonSchema[key];
    Object.assign(jsonSchema, { type: "object", description });
};
/**
 * Declare `type: "object"` on a union root whose alternatives are all objects,
 * after its combinator, where Zod places root metadata.
 */
const objectRoot = ({ $defs, ...root }) => ({
    ...root,
    type: "object",
    ...($defs === undefined ? {} : { $defs }),
});
/** Attach caller guidance to a canonical schema for the SDK wire projection. */
export const toolInputSchemaWithMetadata = (contract) => oncePerContract(advertisedInputSchemas, contract, () => withAdvertisedJsonSchema(contract.inputSchema, "input", (project) => (options) => {
    const inline = project({
        ...options,
        libraryOptions: {
            ...options.libraryOptions,
            reused: "inline",
            override: presentAnnotatedInput,
        },
    });
    const examples = advertisedInputExamples(contract);
    const presented = presentInputJsonSchema(inline, fallbackPropertyDescription, schemaAnnotations(contract.inputSchema));
    const sourceGuidance = getEvidenceInputContract(contract.inputSchema)
        .hasEvidence
        ? 'Declared Evidence fields accept complete records or {"kind":"retained-evidence","evidence_id":"ev_..."}. For a complete source, use the summary\'s parent_evidence_id.'
        : undefined;
    return {
        // Keep advertised parameters self-contained for clients that do not
        // resolve local references. The registered canonical schema remains
        // responsible for runtime validation.
        ...presented,
        ...(sourceGuidance === undefined
            ? {}
            : {
                description: [presented.description, sourceGuidance]
                    .filter((text) => typeof text === "string")
                    .join(" "),
            }),
        ...(examples.length === 0 ? {} : { examples }),
    };
}));
/**
 * Return the input JSON Schema registered on MCP. It keeps canonical patterns;
 * `advertiseToolInput` derives what a client receives from it.
 */
export const advertisedInputJsonSchema = (contract) => toolInputSchemaWithMetadata(contract)["~standard"].jsonSchema.input({
    target: "draft-2020-12",
});
/**
 * Every structured result MCP delivers for a contract: its declared output,
 * and for an operation whose omitted `detail` is budgeted, also the
 * `{summary, delivery}` result that replaces complete Evidence over the
 * agent result budget. The delivery layer owns that alternative, so no
 * contract declares it.
 */
const deliveredOutputSchema = (contract) => isAgentBudgetOperation(contract.name)
    ? presentObjectRoot(z.union([
        contract.outputSchema,
        agentBudgetSummaryResultOf(contract.outputSchema),
    ]))
    : contract.outputSchema;
/** Share output definitions and content-bound validator identities on the wire. */
export const toolOutputSchemaWithMetadata = (contract) => oncePerContract(advertisedOutputSchemas, contract, () => {
    const delivered = deliveredOutputSchema(contract);
    return withAdvertisedJsonSchema(delivered, "output", (project) => (options) => {
        const projected = project({
            ...options,
            libraryOptions: { reused: "ref", ...options.libraryOptions },
        });
        const shared = shareOutputDefinitions(presentOutputJsonSchema(schemaAnnotations(delivered)?.objectRoot === true
            ? objectRoot(projected)
            : projected));
        // An explicit ID owns the reference base. Relative external references
        // also depend on that base, so leave those projections unchanged.
        if ("$id" in shared || hasRelativeSchemaReference(shared))
            return shared;
        return {
            ...shared,
            $id: `urn:rea:tool-output:sha256:${digestCanonicalValue({ target: options.target, schema: shared }, "Tool output schema")}`,
        };
    });
});
/**
 * Return the canonical output JSON Schema registered on MCP for a target: the
 * complete projection of the contract's output, which the full output profile
 * lists. A client that validates a reply uses it whatever the selected profile
 * advertises.
 */
export const advertisedOutputJsonSchema = (contract, target = "draft-2020-12") => toolOutputSchemaWithMetadata(contract)["~standard"].jsonSchema.output({
    target,
});
/** A wire projection already proven object-rooted, or its original schema. */
const OBJECT_ROOT_OUTPUT_STUB = Object.freeze({ type: "object" });
/** Whether every valid instance of this output schema has an object root. */
export const hasGuaranteedObjectOutputRoot = (schema) => schema instanceof z.ZodObject ||
    (schema instanceof z.core.$ZodType &&
        schemaAnnotations(schema)?.objectRoot === true);
/**
 * Omit canonical JSON Schema generation on a server profile that strips
 * `outputSchema` from `tools/list`, preserving runtime `~standard.validate`
 * and object-root identity for wire codecs without running a 5 MB projection.
 */
export const omitAdvertisedOutputJsonSchema = (schema) => {
    const standard = Reflect.get(schema, "~standard");
    if (!isRecord(standard))
        return schema;
    const jsonSchema = Reflect.get(standard, "jsonSchema");
    if (!isRecord(jsonSchema))
        return schema;
    if (typeof Reflect.get(jsonSchema, "output") !== "function")
        return schema;
    return {
        ...schema,
        "~standard": {
            ...standard,
            jsonSchema: { ...jsonSchema, output: () => OBJECT_ROOT_OUTPUT_STUB },
        },
    };
};
/**
 * Apply a wire-presentation transform to one schema's advertised input
 * projection. The wrapper preserves the schema's own parser and standard
 * metadata, so both Zod registrations and plain standard schemas keep their
 * canonical validation while only the advertised JSON changes.
 */
export const transformAdvertisedInputJsonSchema = (schema, transform, resolveCached) => {
    const standard = Reflect.get(schema, "~standard");
    if (!isRecord(standard))
        return schema;
    const jsonSchema = Reflect.get(standard, "jsonSchema");
    if (!isRecord(jsonSchema))
        return schema;
    const project = Reflect.get(jsonSchema, "input");
    if (typeof project !== "function")
        return schema;
    const byTarget = new Map();
    const transformedInput = (options) => {
        const target = Reflect.get(options, "target");
        const cacheable = typeof target === "string" &&
            Reflect.get(options, "libraryOptions") === undefined;
        if (cacheable) {
            const cached = byTarget.get(target);
            if (cached !== undefined)
                return cached;
            const seeded = resolveCached?.(target);
            if (seeded !== undefined) {
                byTarget.set(target, seeded);
                return seeded;
            }
        }
        const projected = project(options);
        const transformed = isRecord(projected) ? transform(projected) : projected;
        if (cacheable && isRecord(transformed))
            byTarget.set(target, transformed);
        return transformed;
    };
    return {
        ...schema,
        "~standard": {
            ...standard,
            jsonSchema: { ...jsonSchema, input: transformedInput },
        },
    };
};
const hasRelativeSchemaReference = (schema) => {
    // Local pointers can make even annotation values executable schemas. Keep
    // their resource root and traversal role separate from ordinary instance data.
    const references = new JsonSchemaReferences(schema);
    const pending = [{ value: schema, scope: references.rootScope, position: "schema" }];
    const visited = new WeakMap();
    while (pending.length > 0) {
        const entry = pending.pop();
        const current = entry.value;
        if (current === null || typeof current !== "object")
            continue;
        const { position } = entry;
        const scope = position !== "map" && isRecord(current)
            ? references.enter(current, entry.scope)
            : entry.scope;
        if (scope === undefined)
            return true;
        let positions = visited.get(scope);
        if (positions === undefined) {
            positions = {
                schema: new WeakSet(),
                map: new WeakSet(),
                unknown: new WeakSet(),
            };
            visited.set(scope, positions);
        }
        if (positions[position].has(current))
            continue;
        positions[position].add(current);
        if (Array.isArray(current)) {
            for (const value of current)
                pending.push({ value, scope, position });
            continue;
        }
        for (const [key, value] of Object.entries(current)) {
            if (position !== "map" &&
                ["$id", "$ref", "$dynamicRef", "$recursiveRef"].includes(key) &&
                typeof value === "string") {
                if (key === "$dynamicRef" || key === "$recursiveRef")
                    return true;
                if (!value.startsWith("#") && !URL.canParse(value))
                    return true;
                if (key !== "$id" && value.startsWith("#")) {
                    const target = references.resolve(scope, value);
                    // Unknown anchors are already examined at their schema positions.
                    // Unresolvable pointers retain the existing reference base.
                    if (target.kind === "unresolved")
                        return true;
                    if (target.kind === "target")
                        pending.push({ value: target.value, scope, position: "schema" });
                }
            }
            if (position === "schema" && schemaLiteralValues.has(key))
                continue;
            const childPosition = position === "map"
                ? "schema"
                : position === "schema" && schemaMaps.has(key)
                    ? "map"
                    : position === "schema" &&
                        (schemaArrays.has(key) || schemaChildren.has(key))
                        ? "schema"
                        : "unknown";
            if (value !== null && typeof value === "object")
                pending.push({ value, scope, position: childPosition });
        }
    }
    return false;
};
const withAdvertisedJsonSchema = (canonical, io, advertise) => {
    // Zod's input projection drops root metadata when a descendant transforms.
    // Preserve the parser and let the SDK own conversion of everything else.
    const schema = canonical.meta(z.globalRegistry.get(canonical) ?? {});
    const standard = schema["~standard"];
    const project = standard.jsonSchema?.[io];
    if (project === undefined)
        throw new TypeError(`Tool ${io} schema does not expose Standard JSON Schema`);
    Object.defineProperty(schema, "~standard", {
        value: {
            ...standard,
            jsonSchema: {
                ...standard.jsonSchema,
                [io]: memoizeByTarget(advertise(project)),
            },
        },
    });
    return schema;
};
// The SDK reconverts every registered schema on each `tools/list`, although a
// registered contract cannot change. Like the SDK's own memoized output
// projection, the advertised value is shared and treated as read-only.
const memoizeByTarget = (project) => {
    const byTarget = new Map();
    return (options) => {
        if (options.libraryOptions !== undefined)
            return project(options);
        const cached = byTarget.get(options.target);
        if (cached !== undefined)
            return cached;
        const projected = project(options);
        byTarget.set(options.target, projected);
        return projected;
    };
};

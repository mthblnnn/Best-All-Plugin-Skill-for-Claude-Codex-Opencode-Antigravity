import { ADVERTISED_INPUT_SCHEMA_MAX_BYTES, hasAdvertisedInputDialectViolation, } from "./advertisedDialect.js";
import { defaultGuidance, projectToAdvertisedDialect, } from "./advertisedDialectProjection.js";
import { COMPACT_SCHEMA_MAX_DEPTH, inlineWithinBudget, isSchemaObject, pruneSchemaBeyondDepth, reduceToShallowProperties, resolveRootProperty, schemaDepth, serializedBytes, } from "./compactJsonSchema.js";
import { JsonSchemaReferences } from "./jsonSchemaReferences.js";
import { fallbackPropertyDescription } from "./propertyFallbackDescriptions.js";
/**
 * Work bound on inlining `$ref` dependencies before projection, separate from
 * the advertised budget because projection and depth pruning shrink the
 * expansion. A schema that expands beyond it is advertised in reduced form.
 */
const INPUT_EXPANSION_MAX_BYTES = 13 * 1024;
const INPUT_REDUCED_ANNOTATION = "Advertised in reduced form by the compact input schema profile; the server still validates complete canonical inputs.";
// `detail` selects between complete Evidence and a bounded summary. Without
// its guidance, callers default to complete replies that can exceed context.
const retainRootPropertyGuidance = (schema, stripped) => {
    if (!isSchemaObject(schema.properties) ||
        !isSchemaObject(stripped.properties))
        return stripped;
    const source = schema.properties.detail;
    const kept = stripped.properties.detail;
    if (!isSchemaObject(source) ||
        !isSchemaObject(kept) ||
        typeof source.description !== "string")
        return stripped;
    const properties = {
        ...stripped.properties,
        detail: { ...kept, description: source.description },
    };
    return { ...stripped, properties };
};
const INPUT_PRUNED_GUIDANCE = "Nested fields past the advertised schema depth are omitted; the server validates the complete input.";
/** The largest example a reduced or pruned schema states in guidance. */
const EXAMPLE_GUIDANCE_MAX_BYTES = 1024;
/**
 * The smallest canonical example that fits the guidance budget, for a schema
 * whose advertised structure omits fields an agent must otherwise discover by
 * failing.
 */
const exampleGuidance = (schema) => {
    if (!Array.isArray(schema.examples))
        return [];
    // Measure the JSON text itself in UTF-8; serializing it again would count
    // its escapes twice.
    const [smallest] = schema.examples
        .map((example) => JSON.stringify(example))
        .filter((text) => typeof text === "string")
        .map((text) => ({ text, bytes: Buffer.byteLength(text, "utf8") }))
        .sort((left, right) => left.bytes - right.bytes);
    return smallest !== undefined && smallest.bytes <= EXAMPLE_GUIDANCE_MAX_BYTES
        ? [`Example arguments: ${smallest.text}`]
        : [];
};
/** Whether a property's description is its own rather than a name fallback. */
const isAuthoredDescription = (name, property) => !isSchemaObject(property) ||
    property.description !== fallbackPropertyDescription(name, property);
/** Root defaults from the canonical schema, which compaction strips. */
const canonicalDefaultGuidance = (schema, references) => defaultGuidance(schema, (property) => resolveRootProperty(property, references));
const fitsInline = (schema, budgetBytes) => serializedBytes(schema) <= budgetBytes &&
    schemaDepth(schema) <= COMPACT_SCHEMA_MAX_DEPTH &&
    !hasAdvertisedInputDialectViolation(schema, {
        skipRootBounds: budgetBytes <= ADVERTISED_INPUT_SCHEMA_MAX_BYTES,
    });
/**
 * Render an advertised input schema within a per-schema byte budget for
 * providers that validate the literal serialized schema size. The complete
 * validation structure is projected into the portable dialect when it fits;
 * otherwise only root properties and their types remain.
 */
export const compactAdvertisedInputSchema = (schema, budgetBytes) => {
    const references = new JsonSchemaReferences(schema);
    const expanded = inlineWithinBudget(schema, INPUT_EXPANSION_MAX_BYTES, {
        stripAnnotations: true,
        references,
    });
    const inline = expanded === undefined
        ? undefined
        : projectToAdvertisedDialect(retainRootPropertyGuidance(schema, expanded));
    const defaults = canonicalDefaultGuidance(schema, references);
    if (inline !== undefined && fitsInline(inline.schema, budgetBytes))
        return {
            ...inline,
            guidance: [...inline.guidance, ...defaults],
            presentation: "inline",
        };
    if (inline !== undefined) {
        // Only the branches past the depth limit are elided; the rest of the
        // validation structure stays advertised instead of a whole reduction.
        const pruned = pruneSchemaBeyondDepth(inline.schema);
        if (pruned !== undefined && fitsInline(pruned, budgetBytes))
            return {
                schema: pruned,
                guidance: [
                    ...inline.guidance,
                    ...defaults,
                    INPUT_PRUNED_GUIDANCE,
                    ...exampleGuidance(schema),
                ],
                presentation: "inline",
            };
    }
    // Scalar rules are a few bytes each, but a very large enum could still
    // overflow. Generic name-derived descriptions go first, then the rules;
    // root property names, types and required fields come first of all.
    for (const [keepScalarRules, keepDescription] of [
        [true, () => true],
        [true, isAuthoredDescription],
        [false, () => true],
    ]) {
        const reduced = projectToAdvertisedDialect(reduceToShallowProperties(schema, INPUT_REDUCED_ANNOTATION, references, keepScalarRules, keepDescription));
        if (serializedBytes(reduced.schema) <= budgetBytes)
            return {
                ...reduced,
                guidance: [
                    ...reduced.guidance,
                    ...defaults,
                    ...exampleGuidance(schema),
                ],
                presentation: "reduced",
            };
    }
    // A future contract with an extreme root-property count still advertises
    // an honest, budget-fitting shape instead of an oversized one.
    return {
        ...projectToAdvertisedDialect(reduceToShallowProperties({ type: "object" }, INPUT_REDUCED_ANNOTATION)),
        presentation: "reduced",
    };
};
// Registration needs the guidance and the SDK later needs the schema; both
// read one projection of the same memoized canonical schema object.
const compacted = new WeakMap();
/** The compact advertised input with its guidance; `advertisedTool.ts` composes the tool. */
export const presentAdvertisedInput = (schema, compactPresentation) => {
    const { budgetBytes } = compactPresentation;
    let byBudget = compacted.get(schema);
    if (byBudget === undefined)
        compacted.set(schema, (byBudget = new Map()));
    let presented = byBudget.get(budgetBytes);
    if (presented === undefined)
        byBudget.set(budgetBytes, (presented = compactAdvertisedInputSchema(schema, budgetBytes)));
    return presented;
};

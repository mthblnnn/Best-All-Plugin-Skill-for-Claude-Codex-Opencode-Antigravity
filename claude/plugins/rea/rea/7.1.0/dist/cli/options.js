import { z } from "zod";
import { declaredCheckedPattern } from "../domain/schemaConstraints.js";
import { decimalTokenPattern } from "./decimalTokenPattern.js";
/** Decimal integer argv text. Leading zeros stay decimal; `0x` and exponent spellings do not. */
const DECIMAL_INTEGER_TOKEN = /^[0-9]+$/u;
const DECIMAL_INTEGER_MESSAGE = "Expected a decimal integer";
export const isNumericCore = (field) => field instanceof z.ZodNumber ||
    (field instanceof z.ZodLiteral &&
        [...field.values].every((value) => typeof value === "number" && Number.isSafeInteger(value) && value >= 0));
/** The decimal tokens of a literal set, so `--schema` admits only its members. */
const literalTokenGrammar = (domain) => {
    const members = [...domain.values];
    return {
        pattern: new RegExp(`^0*(?:${members.join("|")})$`, "u"),
        message: `Expected one of ${members.join(", ")}`,
    };
};
const tokenGrammar = (domain) => {
    if (domain instanceof z.ZodNumber)
        return declaredCheckedPattern(z.string().regex(DECIMAL_INTEGER_TOKEN, DECIMAL_INTEGER_MESSAGE), new RegExp(decimalTokenPattern(domain), "u"));
    const { pattern, message } = literalTokenGrammar(domain);
    return z.string().regex(pattern, message);
};
const decimalToken = (domain) => tokenGrammar(domain).pipe(z.coerce.number()).pipe(domain);
const unwrapSchema = (field) => field.unwrap();
/**
 * Command schemas advertise Zod's output view. Publish the input view so an argv token
 * grammar that transforms text survives `--schema` and other SDK conversions.
 */
export const publishArgvInput = (field) => {
    const { $schema: _dialect, ...inputSchema } = z.toJSONSchema(field, {
        io: "input",
    });
    return field.meta(inputSchema);
};
const numericStack = (field) => {
    const wrappers = [];
    let description;
    let current = field;
    for (;;) {
        if (description === undefined && current.description !== undefined)
            description = current.description;
        if (current instanceof z.ZodDefault || current instanceof z.ZodPrefault)
            wrappers.push({
                kind: current instanceof z.ZodDefault ? "default" : "prefault",
                value: current.parse(undefined),
            });
        else if (current instanceof z.ZodOptional)
            wrappers.push({ kind: "optional" });
        else if (current instanceof z.ZodExactOptional)
            wrappers.push({ kind: "exactOptional" });
        else if (current instanceof z.ZodNullable)
            wrappers.push({ kind: "nullable" });
        else if (current instanceof z.ZodReadonly)
            wrappers.push({ kind: "readonly" });
        else
            break;
        current = unwrapSchema(current);
    }
    return isNumericCore(current)
        ? { core: current, wrappers, description }
        : undefined;
};
const applyDecimalWrappers = (field, wrappers) => {
    let admitted = field;
    for (const wrapper of wrappers.toReversed()) {
        if (wrapper.kind === "nullable")
            admitted = admitted.nullable();
        else if (wrapper.kind === "optional")
            admitted = admitted.optional();
        else if (wrapper.kind === "exactOptional")
            admitted = admitted.exactOptional();
        else if (wrapper.kind === "readonly")
            admitted = admitted.readonly();
        else if (wrapper.kind === "prefault")
            admitted = admitted.prefault(wrapper.value);
        else if (wrapper.kind === "default")
            admitted = admitted.default(wrapper.value);
    }
    return admitted;
};
/**
 * Parse a decimal token, then let the domain field own bounds, defaults,
 * nullability and help. JSON numbers remain valid for schema consumers.
 */
export const cliDecimalField = (field) => {
    const numeric = numericStack(field);
    if (numeric === undefined)
        throw new Error(`cliDecimalField expected a numeric domain field, received ${field.constructor.name}`);
    const branches = [numeric.core, decimalToken(numeric.core)];
    // The union fails as a whole only when neither a number nor a decimal token
    // was given; a decimal outside a number domain reports the domain's own
    // issue. Both branches reject a non-member of a literal set, and incur
    // reports only the union issue, so the union names the members.
    const admitted = applyDecimalWrappers(z.union(branches, {
        error: numeric.core instanceof z.ZodLiteral
            ? literalTokenGrammar(numeric.core).message
            : DECIMAL_INTEGER_MESSAGE,
    }), numeric.wrappers);
    const described = numeric.description === undefined
        ? admitted
        : admitted.describe(numeric.description);
    return publishArgvInput(described);
};
/** Adapt each numeric property of a shared shape; other properties stay unchanged. */
export const cliDecimalShape = (shape) => Object.fromEntries(Object.entries(shape).map(([key, field]) => [
    key,
    numericStack(field) === undefined ? field : cliDecimalField(field),
]));

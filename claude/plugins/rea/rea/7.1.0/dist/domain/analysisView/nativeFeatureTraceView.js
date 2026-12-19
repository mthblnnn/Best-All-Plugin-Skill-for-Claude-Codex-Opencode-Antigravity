import { nativeViewParentContext } from "./nativeViewContext.js";
import { analysisViewPageFields } from "./analysisViewPageFields.js";
import { z } from "zod";
import { literalFeatureMatchSchema } from "../native/literalFeatureMatch.js";
import { literalFeatureReferenceSchema, literalFeatureTraceSchema, } from "../native/literalFeatureTrace.js";
import { ok } from "../result.js";
import { invalidAnalysisView } from "./analysisViewErrors.js";
import { selectViewRows } from "./selectViewRows.js";
import { createAnalysisViewResultReader, } from "./analysisViewParent.js";
import { indexedValueRowSchema, ownedView, } from "./analysisViewShape.js";
import { boundedViewLimitations, completeWithinViewCoverage, pageViewCoverage, } from "./analysisViewCoverage.js";
const page = analysisViewPageFields("native-feature-trace");
export const nativeFeatureTraceRequests = {
    matches: z.strictObject({
        ...page,
        collection: z.literal("matches"),
        address: z
            .string()
            .min(1)
            .optional()
            .describe("Select rows with this exact retained address."),
    }),
    references: z.strictObject({
        ...page,
        collection: z.literal("references"),
        source_address: z
            .string()
            .min(1)
            .optional()
            .describe("Select this exact retained source address."),
        target_address: z
            .string()
            .min(1)
            .optional()
            .describe("Select this exact retained target address."),
    }),
    unknowns: z.strictObject({ ...page, collection: z.literal("unknowns") }),
};
export const nativeFeatureTraceViewRequestSchema = z.discriminatedUnion("collection", [
    nativeFeatureTraceRequests.matches,
    nativeFeatureTraceRequests.references,
    nativeFeatureTraceRequests.unknowns,
]);
export const nativeFeatureTraceViewItems = {
    matches: z.strictObject({
        collection: z.literal("matches"),
        rows: z.array(indexedValueRowSchema(literalFeatureMatchSchema)),
    }),
    references: z.strictObject({
        collection: z.literal("references"),
        rows: z.array(indexedValueRowSchema(literalFeatureReferenceSchema)),
    }),
    unknowns: z.strictObject({
        collection: z.literal("unknowns"),
        rows: z.array(indexedValueRowSchema(z.string())),
    }),
};
export const nativeFeatureTraceSummarySchema = z.strictObject({
    query: z.string(),
    search_mode: z.literal("literal"),
    matches: z.int().nonnegative(),
    references: z.int().nonnegative(),
    unknowns: z.int().nonnegative(),
    truncated: z.boolean(),
});
const readTrace = createAnalysisViewResultReader(literalFeatureTraceSchema);
/** Page retained trace rows without collapsing independently resolvable unknowns. */
export const projectNativeFeatureTraceView = (parent, admitted) => {
    const view = ownedView(admitted, "summary", "native-feature-trace");
    if (view === undefined)
        return invalidAnalysisView("Native feature traces support summary and native-feature-trace views.");
    const parsed = readTrace(parent);
    if (!parsed.ok)
        return parsed;
    const trace = parsed.value;
    const shared = {
        ...nativeViewParentContext(parent, "trace_feature"),
        limitations: boundedViewLimitations(parent),
        unknowns: [
            "Page coverage describes retained trace rows, not completeness of provider discovery. See the retained unknowns and source Evidence for limitations.",
        ],
        summary: {
            query: trace.query,
            search_mode: trace.search_mode,
            matches: trace.matches.length,
            references: trace.references.length,
            unknowns: trace.residual_unknowns.length,
            truncated: trace.truncated,
        },
    };
    if (view.kind === "summary")
        return ok({
            ...shared,
            kind: "summary",
            view,
            coverage: completeWithinViewCoverage(trace.matches.length +
                trace.references.length +
                trace.residual_unknowns.length),
        });
    const pageResult = (request, values, matches) => {
        const collection = request.collection;
        const { rows, total } = selectViewRows(values, request, matches, (value, source_index) => ({ source_index, value }));
        return ok({
            ...shared,
            kind: "native-feature-trace",
            view: { ...request, collection },
            items: { collection, rows },
            coverage: pageViewCoverage(request.offset, rows.length, total),
        });
    };
    switch (view.collection) {
        case "matches":
            return pageResult(view, trace.matches, view.address === undefined
                ? undefined
                : (row) => row.address === view.address);
        case "references":
            return pageResult(view, trace.references, view.source_address === undefined && view.target_address === undefined
                ? undefined
                : (row) => (view.source_address === undefined ||
                    row.source_address === view.source_address) &&
                    (view.target_address === undefined ||
                        row.target_address === view.target_address));
        case "unknowns":
            return pageResult(view, trace.residual_unknowns);
    }
};

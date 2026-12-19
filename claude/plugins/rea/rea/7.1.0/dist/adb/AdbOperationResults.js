import { createAnalysisExecution } from "../ports/AnalysisProvider.js";
export const clientIdentityResult = (selection, identity) => ({
    binary_path: selection.binary,
    path_source: selection.pathSource,
    version: identity.version,
    installed_path: identity.installedPath,
});
/** Slice a parsed listing by optional caller-selected offset and limit. */
export const pageListingItems = (items, paging) => {
    const offset = paging.offset ?? 0;
    const sliced = items.slice(offset, paging.limit === undefined ? undefined : offset + paging.limit);
    const end = offset + sliced.length;
    return {
        items: sliced,
        page: {
            offset,
            limit: paging.limit ?? null,
            returned: sliced.length,
            total: items.length,
            next_offset: end < items.length ? end : null,
        },
    };
};
/**
 * Build a parsed-listing execution whose `unparsed_lines`, coverage, and
 * truncation limitation all derive from the parser's unrecognized-line facts,
 * so the limitation can never describe a field the result does not carry.
 */
export const parsedListingExecution = (result, unparsed, provider, limitations = []) => createAnalysisExecution({
    ...result,
    unparsed_lines: unparsed.sample,
    coverage: unparsed.total > 0 ? "partial" : "complete",
}, provider, {
    limitations: [
        ...limitations,
        ...(unparsed.total > unparsed.sample.length
            ? [
                `unparsed_lines reports the first ${String(unparsed.sample.length)} of ${String(unparsed.total)} unrecognized lines`,
            ]
            : []),
    ],
});

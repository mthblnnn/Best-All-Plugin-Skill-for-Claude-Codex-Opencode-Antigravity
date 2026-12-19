import { jsonValueByteLength } from "../jsonValueByteLength.js";
import { ok } from "../result.js";
import { ANALYSIS_VIEW_PAGE_BYTES as PAGE_BYTES, analysisViewPageTooLarge, } from "./analysisViewErrors.js";
import { viewPageBytesWithDigest, WIDEST_VIEW_PAGE_COVERAGE, } from "./analysisViewPageBudget.js";
import { pageViewCoverage, selectedViewPage } from "./analysisViewCoverage.js";
import { orderedViewRowIndices, selectViewRows } from "./selectViewRows.js";
/** These row pages reserve only the page status and full-width counters. */
export const PLACEHOLDER_COVERAGE = {
    ...WIDEST_VIEW_PAGE_COVERAGE,
    status: "page",
};
export const itemsPageOwner = (parentEvidenceId, facet, context) => ({
    parentEvidenceId,
    envelope: {
        ...context,
        items: [],
        coverage: PLACEHOLDER_COVERAGE,
    },
    facet,
});
export const byteBoundedItemsPageOwner = (parentEvidenceId, facet, context) => itemsPageOwner(parentEvidenceId, facet, { ...context, byte_limited: false });
/**
 * Select rows from `offset` up to `limit` that fit the analysis-view page
 * bytes beside `owner.envelope`. A row that does not fit ends the page with
 * byte_limited, so the next offset continues after the last returned row; a
 * first row that cannot fit alone is refused, naming the parent. Without
 * `matches`, only the page's rows are visited, and `project` runs only on
 * rows the page returns.
 */
export const selectByteBoundedViewRows = (rows, view, { matches, project, candidateIndices }, owner) => {
    const tooLarge = () => analysisViewPageTooLarge(owner.parentEvidenceId, `One ${owner.facet} row exceeds the analysis-view page bytes on its own. Complete parent Evidence remains retained; select complete detail or export the Evidence bundle to read it.`, { facet: owner.facet });
    let bytes = viewPageBytesWithDigest(owner.envelope);
    if (bytes > PAGE_BYTES)
        return tooLarge();
    const selected = [];
    let byteLimited = false;
    /** Admit one projected row, or end the page; false refuses the page. */
    const admit = (row) => {
        const size = jsonValueByteLength(row, PAGE_BYTES - bytes) +
            Number(selected.length > 0);
        if (bytes + size > PAGE_BYTES) {
            if (selected.length === 0)
                return false;
            byteLimited = true;
            return true;
        }
        bytes += size;
        selected.push(row);
        return true;
    };
    const candidates = candidateIndices === undefined
        ? undefined
        : orderedViewRowIndices(rows.length, candidateIndices);
    const count = candidates?.length ?? rows.length;
    if (matches === undefined) {
        const start = Math.min(view.offset, count);
        const end = Math.min(count, start + view.limit);
        for (let position = start; position < end && !byteLimited; position += 1) {
            const index = candidates?.[position] ?? position;
            if (!admit(project(rows[index], index)))
                return tooLarge();
        }
        return ok({
            rows: selected,
            total: count,
            byte_limited: byteLimited,
        });
    }
    let total = 0;
    for (let position = 0; position < count; position += 1) {
        const index = candidates?.[position] ?? position;
        const row = rows[index];
        if (!matches(row, index))
            continue;
        if (total >= view.offset && selected.length < view.limit && !byteLimited)
            if (!admit(project(row, index)))
                return tooLarge();
        total++;
    }
    return ok({ rows: selected, total, byte_limited: byteLimited });
};
/**
 * When the first row exceeds the view allowance, leave its delivery to the
 * transport. Preserve the original match total and source indices.
 */
export const selectViewPageWithSingleRowFallback = (rows, view, selection, context, facet) => {
    const page = selectByteBoundedViewRows(rows, view, selection, itemsPageOwner(context.parent_evidence_id, facet, context));
    const selected = page.ok
        ? page.value
        : selectViewRows(rows, { ...view, limit: 1 }, selection.matches, selection.project, selection.candidateIndices);
    return selectedViewPage(view.offset, selected);
};
/** Page one named facet with the enclosing result included in its byte budget. */
export const createByteBoundedFacetSelector = (view, envelope, label) => (facet, rows, project) => {
    const selected = selectByteBoundedViewRows(rows, view, { matches: undefined, project }, {
        parentEvidenceId: envelope.parent_evidence_id,
        envelope: {
            ...envelope,
            page: { facet, items: [] },
            coverage: PLACEHOLDER_COVERAGE,
        },
        facet: `${label} ${facet}`,
    });
    if (!selected.ok)
        return selected;
    const { rows: items, total } = selected.value;
    return ok({
        ...envelope,
        page: { facet, items },
        coverage: pageViewCoverage(view.offset, items.length, total),
    });
};

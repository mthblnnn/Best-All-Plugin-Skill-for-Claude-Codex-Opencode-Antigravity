import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { init_jsonValueByteLength, jsonValueByteLength } from "./cliOutput-BndVLmI3.js";
import { init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { init_analysisViewCoverage, pageViewCoverage, selectedViewPage } from "./analysisViewBase-mvKCuWB3.js";
import { ANALYSIS_VIEW_PAGE_BYTES, analysisViewPageTooLarge, init_analysisViewErrors } from "./analysisViewErrors-Du8M_LLv.js";
import { WIDEST_VIEW_PAGE_COVERAGE, init_analysisViewPageBudget, viewPageBytesWithDigest } from "./analysisViewPageBudget-BUqQp1Du.js";
import { init_selectViewRows, orderedViewRowIndices, selectViewRows } from "./selectViewRows-Bb62dpWB.js";

// dist/domain/analysisView/byteBoundedViewRows.js
var PLACEHOLDER_COVERAGE, itemsPageOwner, byteBoundedItemsPageOwner, selectByteBoundedViewRows, selectViewPageWithSingleRowFallback, createByteBoundedFacetSelector;
function init_byteBoundedViewRows() {
	return (init_byteBoundedViewRows = __esmMin((() => {
		init_jsonValueByteLength();
		init_result();
		init_analysisViewErrors();
		init_analysisViewPageBudget();
		init_analysisViewCoverage();
		init_selectViewRows();
		PLACEHOLDER_COVERAGE = {
			...WIDEST_VIEW_PAGE_COVERAGE,
			status: "page"
		};
		itemsPageOwner = (parentEvidenceId, facet, context) => ({
			parentEvidenceId,
			envelope: {
				...context,
				items: [],
				coverage: PLACEHOLDER_COVERAGE
			},
			facet
		});
		byteBoundedItemsPageOwner = (parentEvidenceId, facet, context) => itemsPageOwner(parentEvidenceId, facet, {
			...context,
			byte_limited: false
		});
		selectByteBoundedViewRows = (rows, view, { matches, project, candidateIndices }, owner) => {
			const tooLarge = () => analysisViewPageTooLarge(owner.parentEvidenceId, `One ${owner.facet} row exceeds the analysis-view page bytes on its own. Complete parent Evidence remains retained; select complete detail or export the Evidence bundle to read it.`, { facet: owner.facet });
			let bytes = viewPageBytesWithDigest(owner.envelope);
			if (bytes > 1048576) return tooLarge();
			const selected = [];
			let byteLimited = false;
			/** Admit one projected row, or end the page; false refuses the page. */
			const admit = (row) => {
				const size = jsonValueByteLength(row, ANALYSIS_VIEW_PAGE_BYTES - bytes) + Number(selected.length > 0);
				if (bytes + size > 1048576) {
					if (selected.length === 0) return false;
					byteLimited = true;
					return true;
				}
				bytes += size;
				selected.push(row);
				return true;
			};
			const candidates = candidateIndices === undefined ? undefined : orderedViewRowIndices(rows.length, candidateIndices);
			const count = candidates?.length ?? rows.length;
			if (matches === undefined) {
				const start = Math.min(view.offset, count);
				const end = Math.min(count, start + view.limit);
				for (let position = start; position < end && !byteLimited; position += 1) {
					const index = candidates?.[position] ?? position;
					if (!admit(project(rows[index], index))) return tooLarge();
				}
				return ok({
					rows: selected,
					total: count,
					byte_limited: byteLimited
				});
			}
			let total = 0;
			for (let position = 0; position < count; position += 1) {
				const index = candidates?.[position] ?? position;
				const row = rows[index];
				if (!matches(row, index)) continue;
				if (total >= view.offset && selected.length < view.limit && !byteLimited) {
					if (!admit(project(row, index))) return tooLarge();
				}
				total++;
			}
			return ok({
				rows: selected,
				total,
				byte_limited: byteLimited
			});
		};
		selectViewPageWithSingleRowFallback = (rows, view, selection, context, facet) => {
			const page = selectByteBoundedViewRows(rows, view, selection, itemsPageOwner(context.parent_evidence_id, facet, context));
			const selected = page.ok ? page.value : selectViewRows(rows, {
				...view,
				limit: 1
			}, selection.matches, selection.project, selection.candidateIndices);
			return selectedViewPage(view.offset, selected);
		};
		createByteBoundedFacetSelector = (view, envelope, label) => (facet, rows, project) => {
			const selected = selectByteBoundedViewRows(rows, view, {
				matches: undefined,
				project
			}, {
				parentEvidenceId: envelope.parent_evidence_id,
				envelope: {
					...envelope,
					page: {
						facet,
						items: []
					},
					coverage: PLACEHOLDER_COVERAGE
				},
				facet: `${label} ${facet}`
			});
			if (!selected.ok) return selected;
			const { rows: items, total } = selected.value;
			return ok({
				...envelope,
				page: {
					facet,
					items
				},
				coverage: pageViewCoverage(view.offset, items.length, total)
			});
		};
	})))();
}

export { PLACEHOLDER_COVERAGE, byteBoundedItemsPageOwner, createByteBoundedFacetSelector, init_byteBoundedViewRows, itemsPageOwner, selectByteBoundedViewRows, selectViewPageWithSingleRowFallback };
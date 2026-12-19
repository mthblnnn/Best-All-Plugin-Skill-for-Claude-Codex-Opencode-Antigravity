import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { init_jsonValueByteLength, jsonValueByteLength } from "./cliOutput-BndVLmI3.js";
import { ANALYSIS_VIEW_PAGE_BYTES, init_analysisViewErrors } from "./analysisViewErrors-Du8M_LLv.js";

// dist/domain/analysisView/analysisViewPageBudget.js
var DIGEST_BYTES, VIEW_PROJECTION_BYTES, viewPageBytesWithDigest, WIDEST_VIEW_PAGE_COVERAGE;
function init_analysisViewPageBudget() {
	return (init_analysisViewPageBudget = __esmMin((() => {
		init_jsonValueByteLength();
		init_analysisViewErrors();
		DIGEST_BYTES = jsonValueByteLength({ view_digest: "0".repeat(64) }) - 1;
		VIEW_PROJECTION_BYTES = ANALYSIS_VIEW_PAGE_BYTES - DIGEST_BYTES;
		viewPageBytesWithDigest = (envelope, maxBytes = ANALYSIS_VIEW_PAGE_BYTES) => DIGEST_BYTES + jsonValueByteLength(envelope, maxBytes - DIGEST_BYTES);
		WIDEST_VIEW_PAGE_COVERAGE = {
			status: "complete-within-view",
			examined: Number.MAX_SAFE_INTEGER,
			total: Number.MAX_SAFE_INTEGER,
			next_offset: Number.MAX_SAFE_INTEGER,
			exhausted: false
		};
	})))();
}

export { VIEW_PROJECTION_BYTES, WIDEST_VIEW_PAGE_COVERAGE, init_analysisViewPageBudget, viewPageBytesWithDigest };
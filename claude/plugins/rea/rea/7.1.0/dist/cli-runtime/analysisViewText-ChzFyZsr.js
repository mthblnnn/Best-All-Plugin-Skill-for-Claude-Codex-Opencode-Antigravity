import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { z } from "zod";
import { init_hasUnpairedSurrogate, splitsSurrogatePair } from "./cliOutput-BndVLmI3.js";
import { excerptEnd, init_excerpt } from "./zstandardFrameWire-n8duz34s.js";
import { init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { init_analysisViewCoverage, pageViewCoverage } from "./analysisViewBase-mvKCuWB3.js";
import { init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-Du8M_LLv.js";

// dist/domain/analysisView/analysisViewText.js
var createSummaryTextBound, omissionNotice, analysisTextPageItemSchema, analysisTextPage;
function init_analysisViewText() {
	return (init_analysisViewText = __esmMin((() => {
		init_analysisViewErrors();
		init_excerpt();
		init_result();
		init_hasUnpairedSurrogate();
		init_analysisViewCoverage();
		createSummaryTextBound = (maximum) => {
			let truncated = false;
			function clip(value, limit = maximum) {
				if (value === null || value.length <= limit) return value;
				truncated = true;
				return value.slice(0, excerptEnd(value, limit));
			}
			return {
				clip,
				truncationNotice(evidenceId, subject = "A name") {
					return truncated ? [`${subject} was truncated to fit the summary view; inspect parent Evidence ${evidenceId} for the complete value.`] : [];
				},
				get truncated() {
					return truncated;
				}
			};
		};
		omissionNotice = ({ items, omitted }, subject, evidenceId, verb = "lists") => {
			if (omitted <= 0) return [];
			const count = verb === "lists" ? items.length : omitted;
			return [`The summary ${verb} ${String(count)} of ${String(items.length + omitted)} ${subject}; inspect parent Evidence ${evidenceId} for the rest.`];
		};
		analysisTextPageItemSchema = z.strictObject({
			text: z.string(),
			unit: z.literal("utf16-code-units")
		});
		analysisTextPage = (body, offset, limit, label = "Pseudocode") => {
			const start = Math.min(offset, body.length);
			if (splitsSurrogatePair(body, start)) return invalidAnalysisView(`${label} offset splits a UTF-16 surrogate pair.`);
			let end = Math.min(start + limit, body.length);
			if (end > start && splitsSurrogatePair(body, end)) end--;
			if (end === start && start < body.length) return invalidAnalysisView(`Increase ${label.toLowerCase()} limit to include the next complete Unicode character.`);
			return ok({
				item: {
					text: body.slice(start, end),
					unit: "utf16-code-units"
				},
				coverage: pageViewCoverage(start, end - start, body.length)
			});
		};
	})))();
}

export { analysisTextPage, analysisTextPageItemSchema, createSummaryTextBound, init_analysisViewText, omissionNotice };
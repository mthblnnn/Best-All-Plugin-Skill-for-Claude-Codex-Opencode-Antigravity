import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { z } from "zod";
import { init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { evidenceFileTarget, init_evidence } from "./evidence-rvhIqNF9.js";
import { completeSummaryView, init_analysisViewBase, init_analysisViewCoverage, init_viewParentIdentity, pageViewCoverage, producerSummarySchema, viewParentIdentity } from "./analysisViewBase-mvKCuWB3.js";
import { init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-Du8M_LLv.js";
import { init_analysisViewShape, ownedView } from "./analysisViewShape-CjbyTAFq.js";
import { createAnalysisViewResultReader, init_analysisViewParent } from "./analysisViewParent-BIifNgpU.js";
import { flutterResultSchemas, init_flutterBuildAnalysis } from "./apktoolResourceAnalysis-BHWxO6LZ.js";

// dist/domain/analysisView/dartAotView.js
var aotSchema, dartAotSummarySchema, dartAotViewRequestSchema, dartAotViewContextSchema, readAotReport, projectDartAotView;
function init_dartAotView() {
	return (init_dartAotView = __esmMin((() => {
		init_analysisViewBase();
		init_viewParentIdentity();
		init_evidence();
		init_analysisViewErrors();
		init_flutterBuildAnalysis();
		init_result();
		init_analysisViewParent();
		init_analysisViewShape();
		init_analysisViewCoverage();
		aotSchema = flutterResultSchemas.inspect_dart_aot;
		dartAotSummarySchema = aotSchema.extend({ string_pool: aotSchema.shape.string_pool.omit({
			package_uris: true,
			dart_uris: true,
			class_like_tokens: true
		}).extend({ returned_counts: z.strictObject({
			package_uris: z.int().nonnegative(),
			dart_uris: z.int().nonnegative(),
			class_like_tokens: z.int().nonnegative()
		}) }) });
		dartAotViewRequestSchema = z.strictObject({
			kind: z.literal("dart-aot"),
			collection: z.enum([
				"package_uris",
				"dart_uris",
				"class_like_tokens"
			]),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().default(64)
		});
		dartAotViewContextSchema = z.strictObject({
			abi: aotSchema.shape.abi,
			libapp: aotSchema.shape.libapp,
			source_coverage: aotSchema.shape.coverage,
			string_pool: dartAotSummarySchema.shape.string_pool
		});
		readAotReport = createAnalysisViewResultReader(aotSchema);
		projectDartAotView = (parent, admitted) => {
			const view = ownedView(admitted, "summary", "dart-aot");
			if (view === undefined) return invalidAnalysisView("Dart AOT Evidence supports summary and string-pool pages.");
			const parsed = readAotReport(parent);
			if (!parsed.ok) return parsed;
			const report = parsed.value;
			const { package_uris, dart_uris, class_like_tokens, ...pool } = report.string_pool;
			const string_pool = {
				...pool,
				returned_counts: {
					package_uris: package_uris.length,
					dart_uris: dart_uris.length,
					class_like_tokens: class_like_tokens.length
				}
			};
			const shared = {
				...viewParentIdentity(parent, "inspect_dart_aot"),
				artifact: {
					path: report.target.path,
					sha256: report.target.sha256
				},
				limitations: [...parent.limitations],
				unknowns: [
					"String-pool entries are byte-pattern observations, not recovered typed classes or functions.",
					"Counts ending in _at_least remain lower bounds; exhausting returned strings does not establish a complete snapshot inventory.",
					...evidenceFileTarget(parent) === undefined ? ["The parent has no recorded subject; its normalized target identity cannot be cross-checked against a subject digest."] : []
				]
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, {
				...report,
				string_pool
			});
			const collection = report.string_pool[view.collection];
			const items = collection.slice(view.offset, view.offset + view.limit);
			return ok({
				kind: "dart-aot",
				view,
				...shared,
				items,
				abi: report.abi,
				libapp: report.libapp,
				source_coverage: report.coverage,
				string_pool,
				coverage: pageViewCoverage(view.offset, items.length, collection.length)
			});
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/dartAotSummarySchema.js
var dartAotSummaryViewResultSchema;
function init_dartAotSummarySchema() {
	return (init_dartAotSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_dartAotView();
		dartAotSummaryViewResultSchema = producerSummarySchema("inspect_dart_aot", dartAotSummarySchema);
	})))();
}

export { dartAotSummaryViewResultSchema, dartAotViewContextSchema, dartAotViewRequestSchema, init_dartAotSummarySchema, init_dartAotView, projectDartAotView };
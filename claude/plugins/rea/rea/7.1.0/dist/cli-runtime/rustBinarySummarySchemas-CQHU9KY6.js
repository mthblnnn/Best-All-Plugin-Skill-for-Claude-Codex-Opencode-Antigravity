import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { z } from "zod";
import { completeOrUnknownCoverageSchema, init_coverage } from "./cliOutput-BndVLmI3.js";
import { init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { artifactReportContext, boundedViewMessages, completeSummaryView, init_analysisViewBase, init_analysisViewCoverage, nullableCollectionViewCoverageSchema, summaryViewResultBase, unavailableViewCoverage, viewResultBaseFields } from "./analysisViewBase-mvKCuWB3.js";
import { ANALYSIS_VIEW_PAGE_BYTES, analysisViewPageTooLarge, init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-Du8M_LLv.js";
import { init_analysisViewPageBudget, viewPageBytesWithDigest } from "./analysisViewPageBudget-BUqQp1Du.js";
import { filterSet, init_selectViewRows, pickFields } from "./selectViewRows-Bb62dpWB.js";
import { init_byteBoundedViewRows, selectViewPageWithSingleRowFallback } from "./byteBoundedViewRows-ColLUaNE.js";
import { init_analysisViewShape, ownedView } from "./analysisViewShape-CjbyTAFq.js";
import { init_rustBinary, init_rustBinaryQuery, rustAuditableMetadataSchema, rustBinarySchema, rustBinaryViewPageSchema, rustBinaryViewRequestSchema, rustcCommitOmissionSchema, rustcCommitSchema } from "./rustBinaryQuery-DEVFI9uS.js";
import { createMetadataReportReader, init_metadataReportSubject } from "./metadataReportSubject-Dlwiu-kH.js";

// dist/domain/analysisView/rustBinaryView.js
var count, RUST_BINARY_RUNTIME_UNKNOWN, rustBinaryUnknowns, rustBinarySummarySchema, rustBinaryViewContextSchema, readRustMetadataReport, summarize, projectRustBinaryView;
function init_rustBinaryView() {
	return (init_rustBinaryView = __esmMin((() => {
		init_analysisViewBase();
		init_coverage();
		init_metadataReportSubject();
		init_rustBinary();
		init_result();
		init_analysisViewShape();
		init_rustBinaryQuery();
		init_byteBoundedViewRows();
		init_analysisViewCoverage();
		init_analysisViewErrors();
		init_analysisViewPageBudget();
		init_selectViewRows();
		count = z.number().int().nonnegative();
		RUST_BINARY_RUNTIME_UNKNOWN = "Embedded dependency records do not authenticate build provenance or establish complete runtime dependencies or target behavior.";
		rustBinaryUnknowns = (report) => {
			const metadata = report.auditable_metadata;
			return {
				required: [RUST_BINARY_RUNTIME_UNKNOWN],
				values: [RUST_BINARY_RUNTIME_UNKNOWN, ...metadata === null ? ["No cargo-auditable metadata was observed; missing metadata does not establish an empty dependency set."] : []]
			};
		};
		rustBinarySummarySchema = z.strictObject({
			bytes: count,
			format: rustBinarySchema.shape.format,
			architecture: rustBinarySchema.shape.architecture,
			bits: rustBinarySchema.shape.bits,
			byte_order: rustBinarySchema.shape.byte_order,
			selected_slice: rustBinarySchema.shape.selected_slice,
			auditable_metadata: rustAuditableMetadataSchema.omit({
				packages: true,
				dependency_edges: true,
				cyclic_dependency_indices: true
			}).extend({ counts: z.strictObject({
				packages: count,
				edges: count,
				cyclic_packages: count
			}) }).nullable(),
			rustc_commit: rustcCommitSchema.omit({ hashes: true }).extend({ hashes_count: count }).nullable(),
			rustc_commit_omission: rustcCommitOmissionSchema.exactOptional()
		});
		rustBinaryViewContextSchema = z.strictObject({ source_coverage: z.strictObject({
			auditable_metadata_available: z.boolean(),
			embedded_records: completeOrUnknownCoverageSchema,
			runtime_dependencies: z.literal("unknown")
		}) });
		readRustMetadataReport = createMetadataReportReader(rustBinarySchema, "Rust parent subject must identify the report's exact artifact.");
		summarize = (report) => {
			const { artifact, auditable_metadata: metadata, rustc_commit: compiler } = report;
			const section = metadata === null ? null : {
				section_name: metadata.section_name,
				file_offset: metadata.file_offset,
				section_bytes: metadata.section_bytes,
				compressed_bytes: metadata.compressed_bytes,
				uncompressed_bytes: metadata.uncompressed_bytes,
				format_version: metadata.format_version,
				root_package_index: metadata.root_package_index,
				counts: {
					packages: metadata.packages.length,
					edges: metadata.dependency_edges.length,
					cyclic_packages: metadata.cyclic_dependency_indices.length
				}
			};
			let compilerSummary = null;
			if (compiler !== null) {
				const { hashes, ...facts } = compiler;
				compilerSummary = {
					...facts,
					hashes_count: hashes.length
				};
			}
			return {
				format: report.format,
				architecture: report.architecture,
				bits: report.bits,
				byte_order: report.byte_order,
				...report.selected_slice === undefined ? {} : { selected_slice: report.selected_slice },
				bytes: artifact.bytes,
				auditable_metadata: section,
				rustc_commit: compilerSummary,
				...report.rustc_commit_omission === undefined ? {} : { rustc_commit_omission: report.rustc_commit_omission }
			};
		};
		projectRustBinaryView = (parent, admitted) => {
			const view = ownedView(admitted, "summary", "rust");
			if (view === undefined) return invalidAnalysisView("Rust Evidence supports summary, rust and cyclonedx views.");
			const parsed = readRustMetadataReport(parent);
			if (!parsed.ok) return parsed;
			const report = parsed.value;
			const metadata = report.auditable_metadata;
			const unknowns = rustBinaryUnknowns(report);
			const shared = {
				...artifactReportContext(parent, "inspect_rust_binary", report),
				source_coverage: {
					auditable_metadata_available: metadata !== null,
					embedded_records: metadata === null ? "unknown" : "complete",
					runtime_dependencies: "unknown"
				},
				unknowns: boundedViewMessages(unknowns.values, parent.evidenceId, "unknowns", unknowns.required)
			};
			const summary = summarize(report);
			if (view.kind === "summary") return completeSummaryView(shared, view, summary);
			const envelope = {
				kind: "rust",
				view,
				...shared,
				rust: summary,
				page: {
					collection: view.collection,
					rows: []
				}
			};
			const rustPage = (collection, { items, coverage }) => {
				if (items.length <= 1 && viewPageBytesWithDigest({
					...envelope,
					coverage
				}) > 1048576) return analysisViewPageTooLarge(parent.evidenceId, "The Rust view exceeds the page byte allowance before adding any rows.", { collection });
				return ok({
					...envelope,
					page: {
						collection,
						rows: items
					},
					coverage
				});
			};
			if (metadata === null) return rustPage(view.collection, {
				items: [],
				coverage: unavailableViewCoverage()
			});
			const indices = filterSet(view.indices);
			const fields = filterSet(view.fields);
			const projectRustPage = (collection, rows, matches, project) => {
				return rustPage(collection, selectViewPageWithSingleRowFallback(rows, view, {
					matches,
					project,
					candidateIndices: indices
				}, envelope, `Rust ${collection}`));
			};
			if (view.collection === "packages") {
				const names = filterSet(view.names);
				const versions = filterSet(view.versions);
				const matchPackage = names === undefined && versions === undefined ? undefined : (row) => (names?.has(row.name) ?? true) && (versions?.has(row.version) ?? true);
				const defaults = [
					"name",
					"version",
					"source",
					"kind",
					"root"
				];
				const columns = fields === undefined ? defaults : [
					...defaults,
					"dependencies",
					"features"
				].filter((field) => fields.has(field));
				return projectRustPage("packages", metadata.packages, matchPackage, (row, index) => ({
					index,
					...pickFields(row, columns)
				}));
			}
			const from = filterSet(view.from_indices);
			const to = filterSet(view.to_indices);
			const matchEdge = from === undefined && to === undefined ? undefined : (row) => (from?.has(row.from_index) ?? true) && (to?.has(row.to_index) ?? true);
			const columns = ["from_index", "to_index"].filter((field) => fields?.has(field) ?? true);
			return projectRustPage("edges", metadata.dependency_edges, matchEdge, (row, index) => ({
				index,
				...pickFields(row, columns)
			}));
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/rustBinarySummarySchemas.js
var rustBinarySummaryViewResultSchema, rustBinaryPageViewResultSchema;
function init_rustBinarySummarySchemas() {
	return (init_rustBinarySummarySchemas = __esmMin((() => {
		init_rustBinaryQuery();
		init_analysisViewBase();
		init_analysisViewCoverage();
		init_rustBinaryView();
		rustBinarySummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			...rustBinaryViewContextSchema.shape,
			parent_operation: z.literal("inspect_rust_binary"),
			summary: rustBinarySummarySchema
		});
		rustBinaryPageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			coverage: nullableCollectionViewCoverageSchema,
			...rustBinaryViewContextSchema.shape,
			kind: z.literal("rust"),
			parent_operation: z.literal("inspect_rust_binary"),
			view: rustBinaryViewRequestSchema,
			rust: rustBinarySummarySchema,
			page: rustBinaryViewPageSchema
		});
	})))();
}

export { init_rustBinarySummarySchemas, init_rustBinaryView, projectRustBinaryView, readRustMetadataReport, rustBinaryPageViewResultSchema, rustBinarySummaryViewResultSchema, rustBinaryUnknowns };
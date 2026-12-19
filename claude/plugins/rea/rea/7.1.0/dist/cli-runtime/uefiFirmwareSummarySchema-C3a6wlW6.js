import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { cachedImmutableJsonIndex, init_immutableJson } from "./cliOutput-BndVLmI3.js";
import { evidenceSubjectTarget, init_evidence } from "./evidence-rvhIqNF9.js";
import { boundedList, init_boundedList } from "./boundedList-NYPoP74R.js";
import { boundedViewLimitations, completeSummaryView, init_analysisViewBase, init_analysisViewCoverage, init_viewParentIdentity, producerSummarySchema, selectedReportView, summaryViewResultBase, viewParentIdentity, viewResultBaseFields } from "./analysisViewBase-mvKCuWB3.js";
import { init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-Du8M_LLv.js";
import { indexedRow, init_selectViewRows, matchingViewFields, selectViewRows } from "./selectViewRows-Bb62dpWB.js";
import { init_analysisViewShape, ownedView } from "./analysisViewShape-CjbyTAFq.js";
import { createAnalysisViewResultReader, init_analysisViewParent, parentArtifactPath, validateAnalysisViewSubject } from "./analysisViewParent-BIifNgpU.js";
import { init_analysisViewCounts, namedCountRowsSchema, namedCounts } from "./analysisViewCounts-BI2zfKuA.js";
import { ffsTypeNameSchema, guidSchema, init_uefiFirmwareAnalysis, uefiResultSchemas, uefiSectionTypeNameSchema } from "./apktoolResourceAnalysis-BHWxO6LZ.js";
import { z } from "zod";

// dist/domain/analysisView/uefiViewSelection.js
var exactNames, pageLimit, matchesName;
function init_uefiViewSelection() {
	return (init_uefiViewSelection = __esmMin((() => {
		exactNames = (schema, what) => z.array(schema).min(1).optional().describe(`Exact ${what}; any listed value matches`);
		pageLimit = (defaultRows) => z.int().positive().max(256).default(defaultRows);
		matchesName = (names, value) => names === undefined || value != null && names.includes(value);
	})))();
}

// dist/domain/analysisView/uefiExtractionView.js
var extraction, fileRecord$1, gapRecord, count$1, sourceIndex$1, offset, UEFI_EXTRACTION_PREVIEW_FILES, uefiExtractionViewRequestSchema, fileRow$1, uefiExtractionViewItemsSchema, uefiExtractionPageContextSchema, uefiExtractionSummarySchema, readReport$1, buildExtractionIndex, cachedExtractionIndex, extractionSummary, fileFilter$1, selectedRows$1, projectUefiExtractionView;
function init_uefiExtractionView() {
	return (init_uefiExtractionView = __esmMin((() => {
		init_immutableJson();
		init_analysisViewBase();
		init_viewParentIdentity();
		init_uefiViewSelection();
		init_analysisViewCounts();
		init_boundedList();
		init_evidence();
		init_uefiFirmwareAnalysis();
		init_analysisViewErrors();
		init_analysisViewCoverage();
		init_analysisViewParent();
		init_analysisViewShape();
		init_selectViewRows();
		extraction = uefiResultSchemas.extract_uefi_firmware;
		fileRecord$1 = extraction.shape.files.element;
		gapRecord = extraction.shape.extraction_gaps.element;
		count$1 = z.int().nonnegative();
		sourceIndex$1 = { source_index: count$1.describe("Index in the parent's files, derivations or gaps") };
		offset = z.int().nonnegative().default(0);
		UEFI_EXTRACTION_PREVIEW_FILES = 8;
		uefiExtractionViewRequestSchema = z.discriminatedUnion("collection", [
			z.strictObject({
				kind: z.literal("uefi-extraction"),
				collection: z.literal("files"),
				media_types: exactNames(z.string().min(1), "media types, for example application/vnd.microsoft.portable-executable"),
				sources: exactNames(fileRecord$1.shape.source, "payload sources"),
				ffs_guids: exactNames(guidSchema, "lowercase owning FFS file GUIDs"),
				ffs_ui_names: exactNames(z.string().min(1), "owning FFS user-interface names"),
				ffs_type_names: exactNames(ffsTypeNameSchema, "owning FFS file types"),
				order: z.enum(["source", "size-desc"]).default("source").describe("source keeps publication order; size-desc lists the largest files first, ties in publication order"),
				offset,
				limit: pageLimit(16)
			}),
			z.strictObject({
				kind: z.literal("uefi-extraction"),
				collection: z.literal("derivations"),
				offset,
				limit: pageLimit(32)
			}),
			z.strictObject({
				kind: z.literal("uefi-extraction"),
				collection: z.literal("gaps"),
				gap_kinds: exactNames(gapRecord.shape.kind, "gap kinds"),
				offset,
				limit: pageLimit(32)
			})
		]);
		fileRow$1 = fileRecord$1.extend(sourceIndex$1);
		uefiExtractionViewItemsSchema = z.union([
			z.array(fileRow$1),
			z.array(extraction.shape.derivations.element.extend(sourceIndex$1)),
			z.array(gapRecord.extend(sourceIndex$1))
		]);
		uefiExtractionPageContextSchema = extraction.pick({
			parser: true,
			selection: true,
			output_directory: true,
			coverage: true,
			published_bytes: true,
			diagnostics: true
		}).extend({
			file_count: count$1,
			derivation_count: count$1,
			gap_count: count$1
		});
		uefiExtractionSummarySchema = uefiExtractionPageContextSchema.extend({
			sources: namedCountRowsSchema(fileRecord$1.shape.source, count$1),
			media_types: namedCountRowsSchema(z.string().nullable(), count$1),
			gap_kinds: namedCountRowsSchema(gapRecord.shape.kind, count$1),
			files_preview: z.strictObject({
				items: z.array(fileRow$1).max(8),
				omitted: count$1
			}).describe(`The first ${String(8)} published files in publication order; page the omitted files with collection files`)
		});
		readReport$1 = createAnalysisViewResultReader(extraction);
		buildExtractionIndex = (r) => {
			return { context: {
				parser: r.parser,
				selection: r.selection,
				output_directory: r.output_directory,
				coverage: r.coverage,
				published_bytes: r.published_bytes,
				diagnostics: r.diagnostics,
				file_count: r.files.length,
				derivation_count: r.derivations.length,
				gap_count: r.extraction_gaps.length
			} };
		};
		cachedExtractionIndex = cachedImmutableJsonIndex(buildExtractionIndex);
		extractionSummary = (r, index) => {
			if (index.summary !== undefined) return index.summary;
			const preview = boundedList(r.files, 8);
			index.summary = {
				...index.context,
				sources: namedCounts(r.files.map((file) => file.source)),
				media_types: namedCounts(r.files.map((file) => file.media_type)),
				gap_kinds: namedCounts(r.extraction_gaps.map((gap) => gap.kind)),
				files_preview: {
					items: preview.items.map(indexedRow),
					omitted: preview.omitted
				}
			};
			return index.summary;
		};
		fileFilter$1 = (view) => view.media_types === undefined && view.sources === undefined && view.ffs_guids === undefined && view.ffs_ui_names === undefined && view.ffs_type_names === undefined ? undefined : (file) => {
			const owner = file.ffs_file ?? null;
			return matchesName(view.media_types, file.media_type) && matchesName(view.sources, file.source) && matchesName(view.ffs_guids, owner?.guid) && matchesName(view.ffs_ui_names, owner?.ui_string) && matchesName(view.ffs_type_names, owner?.type_name);
		};
		selectedRows$1 = (view, r, index) => {
			switch (view.collection) {
				case "files": {
					const matches = fileFilter$1(view);
					if (view.order !== "size-desc") return selectViewRows(r.files, view, matches, indexedRow);
					const order = index.bySize ??= r.files.map((_, i) => i).sort((a, b) => r.files[b].size - r.files[a].size || a - b);
					return selectViewRows(r.files, view, matches, indexedRow, order);
				}
				case "derivations": return selectViewRows(r.derivations, view, undefined, indexedRow);
				case "gaps": return selectViewRows(r.extraction_gaps, view, matchingViewFields([["kind", view.gap_kinds]]), indexedRow);
			}
		};
		projectUefiExtractionView = (parent, admitted) => {
			const view = ownedView(admitted, "summary", "uefi-extraction");
			if (view === undefined) return invalidAnalysisView("UEFI extraction Evidence supports summary and uefi-extraction views.");
			const parsed = readReport$1(parent);
			if (!parsed.ok) return parsed;
			const r = parsed.value;
			const index = cachedExtractionIndex(r) ?? buildExtractionIndex(r);
			const subject = evidenceSubjectTarget(parent.subject);
			const shared = {
				...viewParentIdentity(parent, "extract_uefi_firmware"),
				artifact: {
					path: subject?.path ?? parentArtifactPath(parent),
					sha256: subject?.sha256 ?? null
				},
				limitations: boundedViewLimitations(parent),
				unknowns: ["Page exhaustion covers published files and recorded gaps only; extraction gaps and parser limits name what was not published."]
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, extractionSummary(r, index), r.files.length);
			return selectedReportView(shared, view, { uefi_extraction: index.context }, selectedRows$1(view, r, index));
		};
	})))();
}

// dist/domain/analysisView/uefiFirmwareView.js
var inspection, volumeRecord, fileRecord, sectionRecord, count, sourceIndex, page, pagedCollection, uefiFirmwareViewRequestSchema, UEFI_FILE_ROW_SECTION_LIMIT, fileSectionSchema, fileRow, sectionRow, uefiFirmwareViewItemsSchema, uefiFirmwarePageContextSchema, uefiFirmwareSummarySchema, readReport, buildFirmwareIndex, cachedFirmwareIndex, firmwareSummary, fileFilter, sectionFilter, fileRowOf, selectedRows, projectUefiFirmwareView;
function init_uefiFirmwareView() {
	return (init_uefiFirmwareView = __esmMin((() => {
		init_immutableJson();
		init_analysisViewBase();
		init_viewParentIdentity();
		init_uefiViewSelection();
		init_analysisViewCounts();
		init_evidence();
		init_uefiFirmwareAnalysis();
		init_analysisViewErrors();
		init_selectViewRows();
		init_analysisViewCoverage();
		init_analysisViewParent();
		init_analysisViewShape();
		inspection = uefiResultSchemas.inspect_uefi_firmware;
		volumeRecord = inspection.shape.firmware_volumes.element;
		fileRecord = volumeRecord.shape.ffs_files.element;
		sectionRecord = fileRecord.shape.sections.element;
		count = z.int().nonnegative();
		sourceIndex = { source_index: count.describe("Index in the parent's flattened collection order") };
		page = {
			offset: z.int().nonnegative().default(0),
			limit: pageLimit(32)
		};
		pagedCollection = (collection) => z.strictObject({
			kind: z.literal("uefi-firmware"),
			collection: z.literal(collection),
			...page
		});
		uefiFirmwareViewRequestSchema = z.discriminatedUnion("collection", [
			pagedCollection("volumes"),
			z.strictObject({
				kind: z.literal("uefi-firmware"),
				collection: z.literal("files"),
				guids: exactNames(guidSchema, "lowercase FFS file GUIDs"),
				ui_names: exactNames(z.string().min(1), "user-interface names"),
				type_names: exactNames(ffsTypeNameSchema, "FFS file type names"),
				volume_path: z.string().min(1).optional().describe("Exact logical_path of the owning firmware volume"),
				offset: page.offset,
				limit: pageLimit(16).describe("File rows carry their section lists")
			}),
			z.strictObject({
				kind: z.literal("uefi-firmware"),
				collection: z.literal("sections"),
				file_path: z.string().min(1).optional().describe("Exact logical_path of the owning FFS file"),
				type_names: exactNames(uefiSectionTypeNameSchema, "section type names"),
				...page
			}),
			pagedCollection("unknown-regions"),
			pagedCollection("integrity"),
			pagedCollection("psp-tables"),
			pagedCollection("psp-candidates")
		]);
		UEFI_FILE_ROW_SECTION_LIMIT = 32;
		fileSectionSchema = sectionRecord.pick({
			type_name: true,
			offset: true,
			header_length: true,
			length: true,
			sha256: true,
			source_stream: true,
			truncated: true,
			malformed: true
		});
		fileRow = fileRecord.omit({ sections: true }).extend({
			volume_logical_path: z.string(),
			section_count: count,
			sections: z.array(fileSectionSchema).max(32).describe(`The file's first ${String(32)} sections in order; when section_count is larger, page the rest from the sections collection with file_path, which also carries complete records`),
			...sourceIndex
		});
		sectionRow = sectionRecord.extend({
			file_logical_path: z.string(),
			...sourceIndex
		});
		uefiFirmwareViewItemsSchema = z.union([
			z.array(volumeRecord.omit({ ffs_files: true }).extend({
				file_count: count,
				...sourceIndex
			})),
			z.array(fileRow),
			z.array(sectionRow),
			z.array(inspection.shape.unknown_regions.element.extend(sourceIndex)),
			z.array(inspection.shape.integrity.element.extend(sourceIndex)),
			z.array(inspection.shape.psp_tables.element.extend(sourceIndex)),
			z.array(inspection.shape.psp_candidates.element.extend(sourceIndex))
		]);
		uefiFirmwarePageContextSchema = inspection.pick({
			parser: true,
			input_size: true,
			flash_image: true,
			coverage: true
		}).extend({
			volume_count: count,
			top_level_volume_count: count.describe("Volumes at depth 0"),
			file_count: count,
			named_file_count: count.describe("FFS files with a ui_string"),
			section_count: count,
			unknown_region_count: count,
			integrity_count: count,
			psp_table_count: count,
			psp_candidate_count: count
		});
		uefiFirmwareSummarySchema = uefiFirmwarePageContextSchema.extend({
			file_types: namedCountRowsSchema(ffsTypeNameSchema, count),
			section_types: namedCountRowsSchema(uefiSectionTypeNameSchema, count),
			volume_depths: z.array(z.strictObject({
				depth: count,
				count
			}))
		});
		readReport = createAnalysisViewResultReader(inspection);
		buildFirmwareIndex = (r) => {
			const files = [];
			const sections = [];
			let named = 0;
			for (const volume of r.firmware_volumes) for (const file of volume.ffs_files) {
				files.push({
					volume: volume.logical_path,
					file
				});
				if (file.ui_string !== null) named += 1;
				for (const section of file.sections) sections.push({
					file: file.logical_path,
					section
				});
			}
			return {
				files,
				sections,
				context: {
					parser: r.parser,
					input_size: r.input_size,
					flash_image: r.flash_image,
					coverage: r.coverage,
					volume_count: r.firmware_volumes.length,
					top_level_volume_count: r.firmware_volumes.filter((v) => v.depth === 0).length,
					file_count: files.length,
					named_file_count: named,
					section_count: sections.length,
					unknown_region_count: r.unknown_regions.length,
					integrity_count: r.integrity.length,
					psp_table_count: r.psp_tables.length,
					psp_candidate_count: r.psp_candidates.length
				}
			};
		};
		cachedFirmwareIndex = cachedImmutableJsonIndex(buildFirmwareIndex);
		firmwareSummary = (r, index) => index.summary ??= {
			...index.context,
			file_types: namedCounts(index.files.map(({ file }) => file.type_name)),
			section_types: namedCounts(index.sections.map(({ section }) => section.type_name)),
			volume_depths: namedCounts(r.firmware_volumes.map((v) => v.depth)).sort((a, b) => a.name - b.name).map(({ name, count: n }) => ({
				depth: name,
				count: n
			}))
		};
		fileFilter = (view) => view.guids === undefined && view.ui_names === undefined && view.type_names === undefined && view.volume_path === undefined ? undefined : ({ volume, file }) => matchesName(view.guids, file.guid) && matchesName(view.ui_names, file.ui_string) && matchesName(view.type_names, file.type_name) && (view.volume_path === undefined || view.volume_path === volume);
		sectionFilter = (view) => view.file_path === undefined && view.type_names === undefined ? undefined : ({ file, section }) => (view.file_path === undefined || view.file_path === file) && matchesName(view.type_names, section.type_name);
		fileRowOf = ({ volume, file }, index) => {
			const { sections, ...rest } = file;
			return {
				...rest,
				volume_logical_path: volume,
				section_count: sections.length,
				sections: sections.slice(0, 32).map((section) => ({
					type_name: section.type_name,
					offset: section.offset,
					header_length: section.header_length,
					length: section.length,
					sha256: section.sha256,
					source_stream: section.source_stream,
					truncated: section.truncated,
					malformed: section.malformed
				})),
				source_index: index
			};
		};
		selectedRows = (view, r, index) => {
			switch (view.collection) {
				case "volumes": return selectViewRows(r.firmware_volumes, view, undefined, (v, i) => {
					const { ffs_files, ...rest } = v;
					return {
						...rest,
						file_count: ffs_files.length,
						source_index: i
					};
				});
				case "files": return selectViewRows(index.files, view, fileFilter(view), fileRowOf);
				case "sections": return selectViewRows(index.sections, view, sectionFilter(view), ({ file, section }, i) => ({
					...section,
					file_logical_path: file,
					source_index: i
				}));
				case "unknown-regions": return selectViewRows(r.unknown_regions, view, undefined, indexedRow);
				case "integrity": return selectViewRows(r.integrity, view, undefined, indexedRow);
				case "psp-tables": return selectViewRows(r.psp_tables, view, undefined, indexedRow);
				case "psp-candidates": return selectViewRows(r.psp_candidates, view, undefined, indexedRow);
			}
		};
		projectUefiFirmwareView = (parent, admitted) => {
			const view = ownedView(admitted, "summary", "uefi-firmware");
			if (view === undefined) return invalidAnalysisView("UEFI firmware Evidence supports summary and uefi-firmware views.");
			const parsed = readReport(parent);
			if (!parsed.ok) return parsed;
			const r = parsed.value;
			const bound = validateAnalysisViewSubject(parent.subject, r.flash_image.sha256);
			if (!bound.ok) return bound;
			const index = cachedFirmwareIndex(r) ?? buildFirmwareIndex(r);
			const shared = {
				...viewParentIdentity(parent, "inspect_uefi_firmware"),
				artifact: {
					path: evidenceSubjectTarget(parent.subject)?.path ?? parentArtifactPath(parent),
					sha256: r.flash_image.sha256
				},
				limitations: boundedViewLimitations(parent, r.limitations),
				unknowns: ["Page exhaustion covers retained rows only; volumes, files and sections beyond the parser's depth, volume or file limits remain unmapped."]
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, firmwareSummary(r, index), r.firmware_volumes.length);
			return selectedReportView(shared, view, { uefi_firmware: index.context }, selectedRows(view, r, index));
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/uefiExtractionSummarySchema.js
var uefiExtractionSummaryViewResultSchema, uefiExtractionPageViewResultSchema;
function init_uefiExtractionSummarySchema() {
	return (init_uefiExtractionSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_uefiExtractionView();
		uefiExtractionSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			parent_operation: z.literal("extract_uefi_firmware"),
			summary: uefiExtractionSummarySchema
		});
		uefiExtractionPageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			kind: z.literal("uefi-extraction"),
			parent_operation: z.literal("extract_uefi_firmware"),
			view: uefiExtractionViewRequestSchema,
			uefi_extraction: uefiExtractionPageContextSchema,
			items: uefiExtractionViewItemsSchema
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/uefiFirmwareSummarySchema.js
var uefiFirmwareSummaryViewResultSchema, uefiFirmwarePageViewResultSchema;
function init_uefiFirmwareSummarySchema() {
	return (init_uefiFirmwareSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_uefiFirmwareView();
		uefiFirmwareSummaryViewResultSchema = producerSummarySchema("inspect_uefi_firmware", uefiFirmwareSummarySchema);
		uefiFirmwarePageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			kind: z.literal("uefi-firmware"),
			parent_operation: z.literal("inspect_uefi_firmware"),
			view: uefiFirmwareViewRequestSchema,
			uefi_firmware: uefiFirmwarePageContextSchema,
			items: uefiFirmwareViewItemsSchema
		});
	})))();
}

export { init_uefiExtractionSummarySchema, init_uefiExtractionView, init_uefiFirmwareSummarySchema, init_uefiFirmwareView, projectUefiExtractionView, projectUefiFirmwareView, uefiExtractionPageViewResultSchema, uefiExtractionSummaryViewResultSchema, uefiExtractionViewRequestSchema, uefiFirmwarePageViewResultSchema, uefiFirmwareSummaryViewResultSchema, uefiFirmwareViewRequestSchema };
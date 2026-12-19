import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { absoluteLocalPathStringSchema, init_coverage, init_localPath, init_parameterBudget, knownCoverageStatusSchema, parameterBudgetLimit, parameterBudgetLimitFor, parameterBudgetSchema } from "./cliOutput-BndVLmI3.js";
import { completeSummaryView, init_analysisViewBase, init_viewParentIdentity, selectedReportView, summaryViewResultBase, viewParentIdentity, viewResultBaseFields } from "./analysisViewBase-mvKCuWB3.js";
import { init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-Du8M_LLv.js";
import { init_analysisViewShape, ownedView } from "./analysisViewShape-CjbyTAFq.js";
import { z } from "zod";

// dist/domain/native/byteEntropy.js
var offsetSchema, entropySchema, BYTE_ENTROPY_BLOCK_SIZE, MAX_BYTE_ENTROPY_BLOCKS, smallestAdmittingBlockSize, byteEntropyWindowLimit, inspectByteEntropyInputSchema, blockSchema, runSchema, byteEntropySchema, entropyFromCounts, wholeFileByteCounts, countByteValues, createBlockEntropyCalculator, computeBlockEntropy, mergeEntropyRuns;
function init_byteEntropy() {
	return (init_byteEntropy = __esmMin((() => {
		init_parameterBudget();
		init_localPath();
		offsetSchema = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
		entropySchema = z.number().min(0).max(8);
		BYTE_ENTROPY_BLOCK_SIZE = {
			minimum: 256,
			maximum: 65536,
			default_value: 4096,
			unit: "bytes"
		};
		MAX_BYTE_ENTROPY_BLOCKS = 32768;
		smallestAdmittingBlockSize = (length) => {
			let size = BYTE_ENTROPY_BLOCK_SIZE.minimum;
			while (Math.ceil(length / size) > MAX_BYTE_ENTROPY_BLOCKS) size *= 2;
			return size;
		};
		byteEntropyWindowLimit = (blockSize, length, omittedLength) => Math.ceil(length / BYTE_ENTROPY_BLOCK_SIZE.maximum) <= 32768 ? {
			...parameterBudgetLimit("block_size", BYTE_ENTROPY_BLOCK_SIZE, blockSize),
			required_value: smallestAdmittingBlockSize(length)
		} : parameterBudgetLimit("length", {
			minimum: 0,
			maximum: MAX_BYTE_ENTROPY_BLOCKS * blockSize,
			default_value: omittedLength,
			unit: "bytes"
		}, length);
		inspectByteEntropyInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to the file"),
			block_size: z.number().int().min(BYTE_ENTROPY_BLOCK_SIZE.minimum).max(BYTE_ENTROPY_BLOCK_SIZE.maximum).refine((value) => (value & value - 1) === 0, "Block size must be a power of two.").default(BYTE_ENTROPY_BLOCK_SIZE.default_value),
			offset: offsetSchema.default(0),
			length: offsetSchema.optional()
		});
		blockSchema = z.strictObject({
			offset: offsetSchema,
			length: offsetSchema,
			entropy: entropySchema
		});
		runSchema = z.strictObject({
			offset: offsetSchema,
			length: offsetSchema,
			classification: z.enum(["high", "low"])
		});
		byteEntropySchema = z.strictObject({
			artifact: z.strictObject({
				path: z.string(),
				bytes: offsetSchema,
				sha256: z.string().regex(/^[a-f0-9]{64}$/)
			}),
			block_size: z.number().int().min(BYTE_ENTROPY_BLOCK_SIZE.minimum).max(BYTE_ENTROPY_BLOCK_SIZE.maximum),
			window: z.strictObject({
				offset: offsetSchema,
				length: offsetSchema
			}),
			file_entropy: entropySchema,
			thresholds: z.strictObject({
				high: entropySchema,
				low: entropySchema
			}),
			blocks: z.array(blockSchema),
			runs: z.array(runSchema),
			limitations: z.array(z.string())
		});
		entropyFromCounts = (counts, length, fileCounts) => {
			if (length === 0) return 0;
			let entropy = 0;
			for (let i = 0; i < counts.length; i++) {
				const count = counts[i] ?? 0;
				if (count > 0) {
					if (fileCounts !== undefined) fileCounts[i] = fileCounts[i] + count;
					const probability = count / length;
					entropy -= probability * Math.log2(probability);
				}
			}
			return Math.round(entropy * 1e4) / 1e4;
		};
		wholeFileByteCounts = () => new Float64Array(256);
		countByteValues = (bytes, counts) => {
			const length = bytes.length;
			for (let index = 0; index < length; index += 1) {
				const key = bytes[index];
				counts[key] = counts[key] + 1;
			}
		};
		createBlockEntropyCalculator = (fileCounts) => {
			const counts = wholeFileByteCounts();
			return (bytes) => {
				counts.fill(0);
				countByteValues(bytes, counts);
				return entropyFromCounts(counts, bytes.length, fileCounts);
			};
		};
		computeBlockEntropy = (bytes) => {
			const counts = wholeFileByteCounts();
			countByteValues(bytes, counts);
			return entropyFromCounts(counts, bytes.length);
		};
		mergeEntropyRuns = (blocks, thresholds) => {
			const runs = [];
			for (const block of blocks) {
				const classification = block.entropy >= thresholds.high ? "high" : block.entropy <= thresholds.low ? "low" : null;
				if (classification === null || block.length === 0) continue;
				const previous = runs.at(-1);
				if (previous?.classification === classification && previous.offset + previous.length === block.offset) previous.length += block.length;
				else runs.push({
					offset: block.offset,
					length: block.length,
					classification
				});
			}
			return runs;
		};
	})))();
}

// dist/domain/analysisView/byteEntropyView.js
var SUMMARY_RUN_LIMIT, TOP_RUN_LIMIT, byteEntropyViewRequestSchema, byteEntropyContextSchema, byteEntropySummarySchema, byteEntropyPageContextSchema, byteEntropyViewItemsSchema, compareRuns, topRuns, projectByteEntropyView;
function init_byteEntropyView() {
	return (init_byteEntropyView = __esmMin((() => {
		init_analysisViewBase();
		init_viewParentIdentity();
		init_byteEntropy();
		init_analysisViewShape();
		init_analysisViewErrors();
		SUMMARY_RUN_LIMIT = 64;
		TOP_RUN_LIMIT = 10;
		byteEntropyViewRequestSchema = z.strictObject({
			kind: z.literal("byte-entropy"),
			collection: z.enum(["blocks", "runs"]).describe("blocks: every fixed-size block in window order. runs: adjacent high and low runs in offset order."),
			offset: z.int().nonnegative().default(0).describe("Zero-based index into the collection; continue with coverage.next_offset. A block index is (file_offset - window.offset) / block_size."),
			limit: z.int().positive().default(256)
		});
		byteEntropyContextSchema = byteEntropySchema.omit({
			blocks: true,
			runs: true,
			limitations: true
		}).extend({
			block_count: z.number().int().nonnegative(),
			run_count: z.number().int().nonnegative()
		});
		byteEntropySummarySchema = byteEntropyContextSchema.extend({
			runs: byteEntropySchema.shape.runs.describe(`The first ${String(64)} runs in offset order; when run_count is larger, page the rest with view {kind:"byte-entropy",collection:"runs",offset:${String(64)}}.`),
			top_runs: byteEntropySchema.shape.runs.describe(`The ${String(TOP_RUN_LIMIT)} longest runs, longest first, ties by offset.`)
		});
		byteEntropyPageContextSchema = byteEntropyContextSchema;
		byteEntropyViewItemsSchema = z.union([byteEntropySchema.shape.blocks, byteEntropySchema.shape.runs]);
		compareRuns = (a, b) => b.length - a.length || a.offset - b.offset;
		topRuns = (runs) => {
			const retained = [];
			for (const run of runs) {
				const last = retained[TOP_RUN_LIMIT - 1];
				if (last !== undefined && compareRuns(run, last) >= 0) continue;
				let index = retained.length;
				while (index > 0 && compareRuns(run, retained[index - 1]) < 0) index -= 1;
				retained.splice(index, 0, run);
				if (retained.length > TOP_RUN_LIMIT) retained.pop();
			}
			return retained;
		};
		projectByteEntropyView = (parent, report, admitted) => {
			const view = ownedView(admitted, "summary", "byte-entropy");
			if (view === undefined) return invalidAnalysisView("Byte entropy Evidence supports the summary view and view {kind:\"byte-entropy\",collection:\"blocks\"|\"runs\",offset,limit}.");
			const context = {
				artifact: report.artifact,
				block_size: report.block_size,
				window: report.window,
				file_entropy: report.file_entropy,
				thresholds: report.thresholds,
				block_count: report.blocks.length,
				run_count: report.runs.length
			};
			const shared = {
				...viewParentIdentity(parent, "inspect_byte_entropy"),
				artifact: {
					path: report.artifact.path,
					sha256: report.artifact.sha256
				},
				limitations: [...new Set([...parent.limitations, ...report.limitations])].sort(),
				unknowns: []
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, {
				...context,
				runs: report.runs.slice(0, 64),
				top_runs: topRuns(report.runs)
			}, report.blocks.length);
			const rows = report[view.collection];
			return selectedReportView(shared, view, { entropy: context }, {
				rows: rows.slice(view.offset, view.offset + view.limit),
				total: rows.length
			});
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/byteEntropySummarySchema.js
var byteEntropySummaryViewResultSchema, byteEntropyPageViewResultSchema;
function init_byteEntropySummarySchema() {
	return (init_byteEntropySummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_byteEntropyView();
		byteEntropySummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			summary: byteEntropySummarySchema,
			parent_operation: z.literal("inspect_byte_entropy")
		});
		byteEntropyPageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			kind: z.literal("byte-entropy"),
			view: byteEntropyViewRequestSchema,
			entropy: byteEntropyPageContextSchema,
			items: byteEntropyViewItemsSchema,
			parent_operation: z.literal("inspect_byte_entropy")
		});
	})))();
}

// dist/domain/firmware/firmwareSvdBudgets.js
var SVD_PARAMETER_BUDGETS;
function init_firmwareSvdBudgets() {
	return (init_firmwareSvdBudgets = __esmMin((() => {
		SVD_PARAMETER_BUDGETS = {
			max_svd_xml_nodes: {
				minimum: 1,
				maximum: 1e6,
				default_value: 2e5,
				unit: "count"
			},
			max_svd_expanded_chars: {
				minimum: 64,
				maximum: 8 * 1024 * 1024,
				default_value: 1 * 1024 * 1024,
				unit: "count"
			}
		};
	})))();
}

// dist/domain/firmware/firmwareMmio.js
var FIRMWARE_LITERAL_POOL_ARCHITECTURES, FIRMWARE_SPLIT_IMMEDIATE_ARCHITECTURES, firmwareMmioArchitectureSchema, isLiteralPoolArchitecture, formatHexAddress, stripSvdLeadingZeros, MAX_MMIO_FILE_BYTES, DEFAULT_MMIO_FILE_BYTES, MAX_MMIO_SCAN_BYTES, MAX_MMIO_REPRESENTATION_BYTES, DEFAULT_MMIO_REPRESENTATION_BYTES, DEFAULT_MMIO_WINDOW_INSTRUCTIONS, MAX_MMIO_WINDOW_INSTRUCTIONS, MAX_SVD_XML_CHARS, FIRMWARE_MMIO_BUDGETS, firmwareMmioBudgetLimit, inspectFirmwareMmioInputSchema, MMIO_REGION_KINDS, firmwareMmioRegionKindSchema, isMmioRegionKind, firmwareMmioAttributionBasisSchema, UNPROFILED_BASIS, mmioAttributionBasis, firmwareMmioAccessKindSchema, hexAddressSchema, literalPoolSourceSchema, splitImmediateSourceSchema, firmwareMmioAccessSchema, firmwareMmioPeripheralGroupSchema, decoderFactsSchema, firmwareMmioReportSchema, mmioAccessCountsMatch;
function init_firmwareMmio() {
	return (init_firmwareMmio = __esmMin((() => {
		init_coverage();
		init_localPath();
		init_parameterBudget();
		init_firmwareSvdBudgets();
		FIRMWARE_LITERAL_POOL_ARCHITECTURES = [
			"arm-thumb",
			"arm-a32",
			"xtensa"
		];
		FIRMWARE_SPLIT_IMMEDIATE_ARCHITECTURES = [
			"riscv32",
			"riscv64",
			"mips32le",
			"mips32be",
			"ppc32be",
			"arm64"
		];
		firmwareMmioArchitectureSchema = z.enum([...FIRMWARE_LITERAL_POOL_ARCHITECTURES, ...FIRMWARE_SPLIT_IMMEDIATE_ARCHITECTURES]);
		isLiteralPoolArchitecture = (architecture) => FIRMWARE_LITERAL_POOL_ARCHITECTURES.includes(architecture);
		formatHexAddress = (value) => `0x${(typeof value === "number" ? value >>> 0 : value).toString(16)}`;
		stripSvdLeadingZeros = (digits) => {
			let idx = 0;
			while (idx < digits.length - 1 && digits.charCodeAt(idx) === 48) {
				idx += 1;
			}
			return digits.slice(idx);
		};
		MAX_MMIO_FILE_BYTES = 64 * 1024 * 1024;
		DEFAULT_MMIO_FILE_BYTES = 32 * 1024 * 1024;
		MAX_MMIO_SCAN_BYTES = 16 * 1024 * 1024;
		MAX_MMIO_REPRESENTATION_BYTES = 64 * 1024 * 1024;
		DEFAULT_MMIO_REPRESENTATION_BYTES = 16 * 1024 * 1024;
		DEFAULT_MMIO_WINDOW_INSTRUCTIONS = 16;
		MAX_MMIO_WINDOW_INSTRUCTIONS = 64;
		MAX_SVD_XML_CHARS = 16 * 1024 * 1024;
		FIRMWARE_MMIO_BUDGETS = {
			max_scan_bytes: {
				minimum: 4,
				maximum: MAX_MMIO_SCAN_BYTES,
				default_value: MAX_MMIO_SCAN_BYTES,
				unit: "bytes"
			},
			max_window_instructions: {
				minimum: 1,
				maximum: MAX_MMIO_WINDOW_INSTRUCTIONS,
				default_value: 16,
				unit: "count"
			},
			max_representation_bytes: {
				minimum: 4096,
				maximum: MAX_MMIO_REPRESENTATION_BYTES,
				default_value: DEFAULT_MMIO_REPRESENTATION_BYTES,
				unit: "bytes"
			},
			max_file_bytes: {
				minimum: 4,
				maximum: MAX_MMIO_FILE_BYTES,
				default_value: DEFAULT_MMIO_FILE_BYTES,
				unit: "bytes"
			},
			...SVD_PARAMETER_BUDGETS
		};
		firmwareMmioBudgetLimit = parameterBudgetLimitFor(FIRMWARE_MMIO_BUDGETS);
		inspectFirmwareMmioInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Local firmware binary or flash image path to disassemble without executing it."),
			architecture: firmwareMmioArchitectureSchema.describe("Instruction set. Literal-pool loads: arm-thumb (Thumb LDR/LDR.W), arm-a32 (A32 LDR), xtensa (L32R). Split high/low immediates: riscv32/riscv64 (LUI/AUIPC), mips32le/mips32be (LUI), ppc32be (LIS), arm64 (ADRP)."),
			base_address: z.string().regex(/^0x[0-9a-fA-F]{1,16}$/u, "base_address must be a hex load address such as 0x08000000 or 0xbfc00000").describe("Hex load address of file offset 0; 32-bit except riscv64 and arm64."),
			scan_offset: z.number().int().min(0).max(MAX_MMIO_FILE_BYTES).default(0).describe("File offset where linear disassembly starts, aligned to the instruction size (2 bytes for arm-thumb and RISC-V, 4 bytes for arm-a32, MIPS, PowerPC and arm64)."),
			max_scan_bytes: parameterBudgetSchema(FIRMWARE_MMIO_BUDGETS.max_scan_bytes).describe("Maximum instruction bytes scanned from scan_offset."),
			max_window_instructions: parameterBudgetSchema(FIRMWARE_MMIO_BUDGETS.max_window_instructions).describe("Split-immediate architectures: forward instructions tracked after a high-immediate producer."),
			mmio_only: z.boolean().default(true).describe("When true (default), return only accesses classified as MMIO or matched by svd_xml; false also returns RAM, flash and unclassified addresses."),
			svd_xml: z.string().min(1).max(MAX_SVD_XML_CHARS).optional().describe("Optional CMSIS-SVD XML text that names peripherals and registers at accessed addresses."),
			max_svd_xml_nodes: parameterBudgetSchema(FIRMWARE_MMIO_BUDGETS.max_svd_xml_nodes).describe("Maximum XML nodes, and expanded register items for literal-pool architectures, admitted from svd_xml."),
			max_svd_expanded_chars: parameterBudgetSchema(FIRMWARE_MMIO_BUDGETS.max_svd_expanded_chars).describe("Split-immediate architectures: maximum peripheral and register name characters expanded from svd_xml."),
			max_representation_bytes: parameterBudgetSchema(FIRMWARE_MMIO_BUDGETS.max_representation_bytes).describe("Maximum UTF-8 report bytes admitted before Evidence is built."),
			max_file_bytes: parameterBudgetSchema(FIRMWARE_MMIO_BUDGETS.max_file_bytes).describe("Maximum input file size admitted for reading.")
		});
		MMIO_REGION_KINDS = [
			"svd_peripheral",
			"cortex_m_ppb_scs",
			"cortex_m_peripheral",
			"esp_peripheral",
			"mips_kseg1_mmio",
			"architectural_mmio"
		];
		firmwareMmioRegionKindSchema = z.enum([
			...MMIO_REGION_KINDS,
			"cortex_m_sram",
			"esp_sram_rtc",
			"mapped_image",
			"other"
		]);
		isMmioRegionKind = (kind) => MMIO_REGION_KINDS.includes(kind);
		firmwareMmioAttributionBasisSchema = z.enum([
			"explicit_profile",
			"architecture_manual",
			"address_map_convention",
			"observed_bounds",
			"unclassified"
		]);
		UNPROFILED_BASIS = {
			svd_peripheral: "explicit_profile",
			cortex_m_ppb_scs: "architecture_manual",
			mips_kseg1_mmio: "architecture_manual",
			cortex_m_peripheral: "address_map_convention",
			esp_peripheral: "address_map_convention",
			architectural_mmio: "address_map_convention",
			cortex_m_sram: "address_map_convention",
			esp_sram_rtc: "address_map_convention",
			mapped_image: "observed_bounds",
			other: "unclassified"
		};
		mmioAttributionBasis = (regionKind, svdMatched) => svdMatched ? "explicit_profile" : UNPROFILED_BASIS[regionKind];
		firmwareMmioAccessKindSchema = z.enum([
			"load",
			"store",
			"address_materialization"
		]);
		hexAddressSchema = z.string().regex(/^0x[0-9a-f]+$/u);
		literalPoolSourceSchema = z.strictObject({
			disassembly: z.string().min(1),
			pool_offset: z.number().int().min(0),
			pool_address: hexAddressSchema
		});
		splitImmediateSourceSchema = z.strictObject({
			pattern: z.string().min(1),
			high_offset: z.number().int().min(0),
			high_address: hexAddressSchema,
			high_mnemonic: z.string().min(1)
		});
		firmwareMmioAccessSchema = z.strictObject({
			instruction_offset: z.number().int().min(0),
			instruction_address: hexAddressSchema,
			mnemonic: z.string().min(1),
			address_register: z.string().min(1),
			access_kind: firmwareMmioAccessKindSchema,
			access_width_bytes: z.number().int().min(1).max(8).nullable(),
			address: hexAddressSchema,
			physical_address: hexAddressSchema.nullable(),
			region_kind: firmwareMmioRegionKindSchema,
			architectural_block: z.string().nullable(),
			peripheral_name: z.string().nullable(),
			peripheral_base: hexAddressSchema.nullable(),
			register_offset: hexAddressSchema.nullable(),
			register_name: z.string().nullable(),
			source: z.union([literalPoolSourceSchema, splitImmediateSourceSchema]).describe("Decoder facts; decoder.kind names which shape applies.")
		});
		firmwareMmioPeripheralGroupSchema = z.strictObject({
			base_address: hexAddressSchema,
			region_kind: firmwareMmioRegionKindSchema,
			basis: firmwareMmioAttributionBasisSchema,
			peripheral_name: z.string().nullable(),
			architectural_block: z.string().nullable(),
			access_count: z.number().int().min(1),
			load_count: z.number().int().min(0),
			store_count: z.number().int().min(0),
			materialization_count: z.number().int().min(0),
			distinct_address_count: z.number().int().min(1),
			distinct_addresses: z.array(hexAddressSchema),
			register_names: z.array(z.string()),
			sample_instruction_addresses: z.array(hexAddressSchema)
		});
		decoderFactsSchema = z.discriminatedUnion("kind", [z.strictObject({
			kind: z.literal("literal_pool"),
			resolved_pool_loads: z.number().int().min(0),
			distinct_pool_slots: z.number().int().min(0),
			out_of_image_pool_targets: z.number().int().min(0),
			suppressed_pool_slot_overlaps: z.number().int().min(0)
		}), z.strictObject({
			kind: z.literal("split_immediate"),
			decoded_instructions: z.number().int().min(0),
			max_window_instructions: z.number().int().min(1)
		})]);
		firmwareMmioReportSchema = z.strictObject({
			artifact: z.strictObject({
				path: z.string().min(1),
				sha256: z.string().regex(/^[0-9a-f]{64}$/u),
				bytes: z.number().int().min(0)
			}),
			architecture: firmwareMmioArchitectureSchema,
			base_address: hexAddressSchema,
			mmio_only: z.boolean(),
			scan_range: z.strictObject({
				start: z.number().int().min(0),
				end: z.number().int().min(0)
			}),
			coverage: z.strictObject({
				status: knownCoverageStatusSchema,
				available_from_offset_bytes: z.number().int().min(0)
			}),
			decoder: decoderFactsSchema,
			counts: z.strictObject({
				candidate_accesses: z.number().int().min(0),
				mmio_accesses: z.number().int().min(0),
				loads: z.number().int().min(0),
				stores: z.number().int().min(0),
				address_materializations: z.number().int().min(0)
			}),
			svd_profile: z.strictObject({
				supplied: z.boolean(),
				peripheral_count: z.number().int().min(0),
				matched_access_count: z.number().int().min(0),
				exact_register_match_count: z.number().int().min(0)
			}),
			accesses: z.array(firmwareMmioAccessSchema),
			peripheral_groups: z.array(firmwareMmioPeripheralGroupSchema),
			anomalies: z.array(z.string()),
			limitations: z.array(z.string())
		});
		mmioAccessCountsMatch = (report) => {
			let loads = 0;
			let stores = 0;
			let materializations = 0;
			for (const access of report.accesses) {
				if (access.access_kind === "load") loads += 1;
				else if (access.access_kind === "store") stores += 1;
				else materializations += 1;
			}
			return loads === report.counts.loads && stores === report.counts.stores && materializations === report.counts.address_materializations && report.accesses.length <= report.counts.candidate_accesses;
		};
	})))();
}

export { DEFAULT_MMIO_REPRESENTATION_BYTES, FIRMWARE_MMIO_BUDGETS, MAX_BYTE_ENTROPY_BLOCKS, SVD_PARAMETER_BUDGETS, byteEntropyPageViewResultSchema, byteEntropySchema, byteEntropySummaryViewResultSchema, byteEntropyViewRequestSchema, byteEntropyWindowLimit, computeBlockEntropy, countByteValues, createBlockEntropyCalculator, entropyFromCounts, firmwareMmioAccessKindSchema, firmwareMmioAttributionBasisSchema, firmwareMmioBudgetLimit, firmwareMmioRegionKindSchema, firmwareMmioReportSchema, formatHexAddress, init_byteEntropy, init_byteEntropySummarySchema, init_byteEntropyView, init_firmwareMmio, init_firmwareSvdBudgets, inspectByteEntropyInputSchema, inspectFirmwareMmioInputSchema, isLiteralPoolArchitecture, isMmioRegionKind, mergeEntropyRuns, mmioAccessCountsMatch, mmioAttributionBasis, projectByteEntropyView, stripSvdLeadingZeros, wholeFileByteCounts };
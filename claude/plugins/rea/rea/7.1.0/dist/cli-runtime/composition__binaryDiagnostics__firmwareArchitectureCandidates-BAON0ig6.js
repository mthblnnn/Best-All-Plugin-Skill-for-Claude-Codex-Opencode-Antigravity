import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { decodeLimit, init_parseFailure } from "./cliOutput-BndVLmI3.js";
import { init_binaryContainer, readUint16At, readUint32At } from "./zstandardFrameWire-n8duz34s.js";
import { err, init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { init_parseFailureAnalysisError, parseLimitConstraint } from "./budget-Bg4JEgzH.js";
import { ArtifactResourceScope, artifactFilePrimaryFacts, assertArtifactReadActive, closeArtifactResources, init_ArtifactFileOperation, init_ArtifactResourceScope, init_StableArtifactFailure, init_readStableArtifact, init_resources, projectStableArtifactFailure, withStableArtifactHandle } from "./resources-CmWz46OY.js";
import { EF_MIPS_ABI, EF_MIPS_ABI_O32, EF_MIPS_ARCH, EF_MIPS_ARCH_32, EF_MIPS_ARCH_32R2, init_mipsElfFlags } from "./binaryTargetTypes-DNLG6Rga.js";
import { espImageHeaderChipId, init_espImageStructures, u32 } from "./espImageStructures-6gDn5eRO.js";
import { createEvidence, init_evidence } from "./evidence-rvhIqNF9.js";
import { init_coverageAccumulator, knownCoverage } from "./coverageAccumulator-C3HZsbjN.js";
import { BoundedListCollector, boundedList, describeBoundedList, init_boundedList } from "./boundedList-NYPoP74R.js";
import { elfFixedHeaderWidth, init_elfFixedHeader, readElfFixedHeader } from "./elfFixedHeader-Cnwe2j0g.js";
import { classifyProviderFailure, init_classifyProviderFailure } from "./classifyProviderFailure-pgAj0KlB.js";
import { FIRMWARE_ARCHITECTURE_CANDIDATES_PROVIDER, init_investigationProviders } from "./investigationProviders-BhSgOp9O.js";
import { ESP_CHIP_TABLE_SOURCE, ESP_ROM_BOOTLOADER_OFFSETS, espChipForId, init_espChips, init_espImage, init_uimageFormat, parseUImageHeaderFields, recognizeEspImage } from "./uimageFormat-B9-sXQ0L.js";
import { callerAnalysisParameters, init_AnalysisInput } from "./AnalysisInput-DMhhSLy-.js";
import { FIRMWARE_DETECTOR_IDS, buildRawBinarySuggestion, elfCpuDecoderWordSize, firmwareArchBudgetLimit, firmwareArchitectureCandidatesSchema, init_firmwareArchitectureCandidates as init_firmwareArchitectureCandidates$1, inspectFirmwareArchitectureCandidatesInputSchema } from "./binaryDiagnosticsToolContracts-BmQeBA0s.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution, reportAtPath } from "./ArtifactInspectionExecution-DpoOLOJ6.js";
import { fileOffsetRangeLocation, init_artifactRange } from "./artifactRange-Iu5KsJIm.js";
import { init_offlineArtifactFailure, offlineArtifactFailureDialect } from "./offlineArtifactFailure-BZEFrx8B.js";

// dist/application/binaryDiagnostics/FirmwareArchitectureCandidatesService.js
var OPERATION$1, reportLocations, validReport, FirmwareArchitectureCandidatesService;
function init_FirmwareArchitectureCandidatesService() {
	return (init_FirmwareArchitectureCandidatesService = __esmMin((() => {
		init_evidence();
		init_firmwareArchitectureCandidates$1();
		init_AnalysisInput();
		init_ArtifactInspectionExecution();
		init_artifactRange();
		OPERATION$1 = "inspect_firmware_architecture_candidates";
		reportLocations = (report) => {
			const seen = new Set();
			const ranges = [];
			for (const candidate of report.candidates) {
				for (const loc of candidate.locations) {
					const key = `${loc.start}:${loc.end}`;
					if (seen.has(key)) continue;
					seen.add(key);
					ranges.push(fileOffsetRangeLocation(loc.start, loc.end));
				}
			}
			return [{
				kind: "artifact-path",
				path: report.artifact.path
			}, ...ranges];
		};
		validReport = (report, input) => {
			if (report.artifact.bytes > input.max_file_bytes) return false;
			if (report.coverage.total_bytes !== report.artifact.bytes) return false;
			if (report.coverage.examined_bytes > report.artifact.bytes) return false;
			if (report.coverage.examined_bytes > input.max_scan_bytes) return false;
			if (report.status === "candidates_found" !== report.candidates.length > 0) {
				return false;
			}
			if (report.candidates.some((candidate, index) => candidate.rank !== index + 1)) {
				return false;
			}
			if (report.elf_census.tallies.length + report.elf_census.omitted_tallies !== report.elf_census.distinct_buckets) {
				return false;
			}
			return true;
		};
		FirmwareArchitectureCandidatesService = class {
			provider;
			constructor(provider) {
				this.provider = provider;
			}
			close() {
				return this.provider.close?.() ?? Promise.resolve();
			}
			inspect(rawInput, options) {
				const selectedParameters = callerAnalysisParameters(rawInput);
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectFirmwareArchitectureCandidatesInputSchema,
					outputSchema: firmwareArchitectureCandidatesSchema,
					provider: this.provider,
					retainCompletedReport: true,
					invalidOutputMessage: "Firmware architecture candidate provider returned malformed output or changed artifact identity.",
					validateReport: reportAtPath(validReport),
					buildEvidence: (value, identity, parameters) => createEvidence({
						path: value.artifact.path,
						format: "file",
						sha256: value.artifact.sha256
					}, identity, {
						operation: OPERATION$1,
						parameters: selectedParameters(parameters),
						result: value,
						confidence: value.candidates[0]?.confidence ?? "observed",
						limitations: value.limitations,
						locations: reportLocations(value)
					})
				}, rawInput, options);
			}
		};
	})))();
}

// dist/domain/firmware/firmwareArchitectureHeaderDetectors.js
var UIMAGE_MAGIC_BYTES, ELF_MAGIC_BYTES, HEADER_SCAN_WINDOW_BYTES, MAX_RETAINED_UIMAGE_HEADERS, MAX_RETAINED_ELF_TALLIES, MAX_RETAINED_VECTOR_TABLES, MAX_SAMPLE_LOCATIONS, MAX_VECTOR_SCAN_OFFSET, hex32, UIMAGE_IGNORED_ARCH, UIMAGE_ARCH_MAP, mapUImageArch, ELF_ARCH_BY_NAME, ELF_ARCH_BY_MACHINE, mapElfCpuFamily, scanMagicOffsets, scanUImageHeaders, EF_MIPS_ARCH_2, EF_MIPS_ARCH_3, EF_MIPS_ARCH_4, EF_MIPS_ARCH_5, EF_MIPS_ARCH_64, EF_MIPS_ARCH_64R2, EF_MIPS_ARCH_32R6, EF_MIPS_ARCH_64R6, EF_MIPS_ABI_O64, EF_MIPS_ABI_EABI32, EF_MIPS_ABI_EABI64, EF_MIPS_ARCH_ASE, EF_MIPS_ARCH_ASE_MICROMIPS, EF_MIPS_ARCH_ASE_M16, MIPS_WIDTH_FLAGS_MASK, parseMipsElfDeclarations, scanEmbeddedElfHeaders, isCortexMSramPointer, deriveCortexMBase, probeVectorTableAt, scanCortexMVectorTableCandidates, ESP_IMAGE_PROBE_OFFSETS, ESP_IMAGE_PROBE_END, scanEspImageHeaders;
function init_firmwareArchitectureHeaderDetectors() {
	return (init_firmwareArchitectureHeaderDetectors = __esmMin((() => {
		init_binaryContainer();
		init_boundedList();
		init_elfFixedHeader();
		init_mipsElfFlags();
		init_uimageFormat();
		init_espChips();
		init_espImage();
		init_espImageStructures();
		UIMAGE_MAGIC_BYTES = Buffer.from([
			39,
			5,
			25,
			86
		]);
		ELF_MAGIC_BYTES = Buffer.from([
			127,
			69,
			76,
			70
		]);
		HEADER_SCAN_WINDOW_BYTES = 1024 * 1024;
		MAX_RETAINED_UIMAGE_HEADERS = 64;
		MAX_RETAINED_ELF_TALLIES = 32;
		MAX_RETAINED_VECTOR_TABLES = 8;
		MAX_SAMPLE_LOCATIONS = 16;
		MAX_VECTOR_SCAN_OFFSET = 65536;
		hex32 = (value) => `0x${(value >>> 0).toString(16)}`;
		UIMAGE_IGNORED_ARCH = new Set([
			"invalid",
			"sandbox",
			"unknown"
		]);
		UIMAGE_ARCH_MAP = {
			arm: {
				cpuFamily: "arm",
				wordSize: 32,
				byteOrder: "unknown"
			},
			arm64: {
				cpuFamily: "arm64",
				wordSize: 64,
				byteOrder: "little"
			},
			x86: {
				cpuFamily: "x86",
				wordSize: 32,
				byteOrder: "little"
			},
			x86_64: {
				cpuFamily: "x86_64",
				wordSize: 64,
				byteOrder: "little"
			},
			mips: {
				cpuFamily: "mips",
				wordSize: 32,
				byteOrder: "unknown"
			},
			mips64: {
				cpuFamily: "mips64",
				wordSize: 64,
				byteOrder: "unknown"
			},
			ppc: {
				cpuFamily: "powerpc",
				wordSize: "unknown",
				byteOrder: "big"
			},
			riscv: {
				cpuFamily: "riscv",
				wordSize: "unknown",
				byteOrder: "little"
			},
			xtensa: {
				cpuFamily: "xtensa",
				wordSize: 32,
				byteOrder: "unknown"
			},
			m68k: {
				cpuFamily: "m68k",
				wordSize: 32,
				byteOrder: "big"
			},
			sh: {
				cpuFamily: "sh",
				wordSize: 32,
				byteOrder: "unknown"
			},
			sparc: {
				cpuFamily: "sparc",
				wordSize: 32,
				byteOrder: "big"
			},
			sparc64: {
				cpuFamily: "sparc64",
				wordSize: 64,
				byteOrder: "big"
			},
			microblaze: {
				cpuFamily: "microblaze",
				wordSize: 32,
				byteOrder: "unknown"
			},
			nios2: {
				cpuFamily: "nios2",
				wordSize: 32,
				byteOrder: "little"
			},
			arc: {
				cpuFamily: "arc",
				wordSize: 32,
				byteOrder: "unknown"
			},
			avr32: {
				cpuFamily: "avr32",
				wordSize: 32,
				byteOrder: "big"
			}
		};
		mapUImageArch = (archName) => {
			if (UIMAGE_IGNORED_ARCH.has(archName)) return null;
			return UIMAGE_ARCH_MAP[archName] ?? {
				cpuFamily: "other",
				wordSize: "unknown",
				byteOrder: "unknown"
			};
		};
		ELF_ARCH_BY_NAME = {
			x86: "x86",
			x86_64: "x86_64",
			arm: "arm",
			arm64: "arm64",
			mips: "mips",
			powerpc: "powerpc",
			riscv: "riscv",
			xtensa: "xtensa",
			hexagon: "hexagon"
		};
		ELF_ARCH_BY_MACHINE = {
			2: "sparc",
			4: "m68k",
			18: "sparc",
			42: "sh",
			43: "sparc64",
			113: "nios2",
			185: "avr32",
			189: "microblaze",
			195: "arc"
		};
		mapElfCpuFamily = (machine, architecture) => {
			if (architecture !== null && ELF_ARCH_BY_NAME[architecture] !== undefined) {
				return ELF_ARCH_BY_NAME[architecture];
			}
			return ELF_ARCH_BY_MACHINE[machine] ?? "other";
		};
		scanMagicOffsets = async (options) => {
			const { bytes, limit, magic, minRemaining, onOffset, checkActive } = options;
			const maxStart = limit - minRemaining;
			if (maxStart < 0) return;
			for (let winStart = 0; winStart <= maxStart; winStart += HEADER_SCAN_WINDOW_BYTES) {
				if (winStart > 0) {
					checkActive?.();
					await new Promise((resolve) => setImmediate(resolve));
					checkActive?.();
				}
				const lastStart = Math.min(maxStart, winStart + HEADER_SCAN_WINDOW_BYTES - 1);
				const winSliceEnd = Math.min(limit, lastStart + magic.length);
				const windowView = bytes.subarray(winStart, winSliceEnd);
				let relIdx = windowView.indexOf(magic, 0);
				while (relIdx !== -1) {
					const absIdx = winStart + relIdx;
					if (absIdx <= lastStart) onOffset(absIdx);
					relIdx = windowView.indexOf(magic, relIdx + 1);
				}
			}
		};
		scanUImageHeaders = async (bytes, limit, checkActive) => {
			const collector = new BoundedListCollector(64);
			const archMap = new Map();
			let total = 0;
			await scanMagicOffsets({
				bytes,
				limit,
				magic: UIMAGE_MAGIC_BYTES,
				minRemaining: 64,
				checkActive,
				onOffset: (offset) => {
					const parsed = parseUImageHeaderFields(bytes.subarray(offset, offset + 64));
					if (!parsed.ok) return;
					const h = parsed.value;
					total += 1;
					const observation = {
						file_offset: offset,
						header_end: offset + 64,
						raw_ih_arch: h.arch,
						ih_arch_name: `${h.archName}`,
						raw_ih_comp: h.compression,
						ih_comp_name: `${h.compressionName}`,
						ih_type_name: `${h.typeName}`,
						load_address: hex32(h.loadAddress),
						entry_point: hex32(h.entryPoint),
						payload_size: h.payloadSize,
						image_name: h.name === null ? null : `${h.name}`,
						payload_mapping_note: `load_address and entry_point describe the payload after the 64-byte uImage header (compression: ${h.compressionName}), not a file-offset-0 mapping of the input.`
					};
					collector.push(observation);
					const mapped = mapUImageArch(observation.ih_arch_name);
					if (mapped !== null) {
						let acc = archMap.get(observation.ih_arch_name);
						if (acc === undefined) {
							acc = {
								ih_arch_name: observation.ih_arch_name,
								mapped,
								first: observation,
								count: 0,
								locations: new BoundedListCollector(16)
							};
							archMap.set(observation.ih_arch_name, acc);
						}
						acc.count += 1;
						acc.locations.push({
							start: observation.file_offset,
							end: observation.header_end
						});
					}
				}
			});
			const bounded = collector.toList();
			const archGroups = [...archMap.values()].map((acc) => {
				const locs = acc.locations.toList();
				return {
					ih_arch_name: acc.ih_arch_name,
					mapped: acc.mapped,
					first: acc.first,
					count: acc.count,
					sample_locations: [...locs.items],
					omitted_locations: locs.omitted
				};
			});
			return {
				report: {
					total,
					omitted: bounded.omitted,
					items: [...bounded.items]
				},
				archGroups
			};
		};
		EF_MIPS_ARCH_2 = 268435456;
		EF_MIPS_ARCH_3 = 536870912;
		EF_MIPS_ARCH_4 = 805306368;
		EF_MIPS_ARCH_5 = 0x40000000;
		EF_MIPS_ARCH_64 = 0x60000000;
		EF_MIPS_ARCH_64R2 = 0x80000000;
		EF_MIPS_ARCH_32R6 = 0x90000000;
		EF_MIPS_ARCH_64R6 = 0xa0000000;
		EF_MIPS_ABI_O64 = 8192;
		EF_MIPS_ABI_EABI32 = 12288;
		EF_MIPS_ABI_EABI64 = 16384;
		EF_MIPS_ARCH_ASE = 0xf000000;
		EF_MIPS_ARCH_ASE_MICROMIPS = 33554432;
		EF_MIPS_ARCH_ASE_M16 = 67108864;
		MIPS_WIDTH_FLAGS_MASK = (EF_MIPS_ARCH | EF_MIPS_ARCH_ASE | EF_MIPS_ABI | 256 | 64 | 32) >>> 0;
		parseMipsElfDeclarations = (flags) => {
			const uFlags = flags >>> 0;
			const archField = (uFlags & EF_MIPS_ARCH) >>> 0;
			let archBits = "unknown";
			if (archField === 0 || archField === EF_MIPS_ARCH_2 || archField === 0x50000000 || archField === 0x70000000 || archField === EF_MIPS_ARCH_32R6) {
				archBits = 32;
			} else if (archField === EF_MIPS_ARCH_3 || archField === EF_MIPS_ARCH_4 || archField === EF_MIPS_ARCH_5 || archField === EF_MIPS_ARCH_64 || archField === EF_MIPS_ARCH_64R2 || archField === EF_MIPS_ARCH_64R6) {
				archBits = 64;
			}
			const abiField = (uFlags & EF_MIPS_ABI) >>> 0;
			const hasAbi2 = (uFlags & 32) !== 0;
			const hasOn32 = (uFlags & 64) !== 0;
			let abi = "unknown";
			if (hasAbi2 && !hasOn32 && abiField === 0) {
				abi = "n32";
			} else if (!hasAbi2 && !hasOn32) {
				if (abiField === 0) abi = "unspecified";
				else if (abiField === 4096) abi = "o32";
				else if (abiField === EF_MIPS_ABI_O64) abi = "o64";
				else if (abiField === EF_MIPS_ABI_EABI32) abi = "eabi32";
				else if (abiField === EF_MIPS_ABI_EABI64) abi = "eabi64";
			}
			const aseField = (uFlags & EF_MIPS_ARCH_ASE) >>> 0;
			const isaEncoding = aseField === 0 ? "standard" : aseField === EF_MIPS_ARCH_ASE_M16 ? "mips16" : aseField === EF_MIPS_ARCH_ASE_MICROMIPS ? "micromips" : "unknown";
			return {
				arch_bits: archBits,
				abi,
				isa_encoding: isaEncoding,
				mode_32bit: (uFlags & 256) !== 0,
				raw_arch_abi_flags: hex32((uFlags & MIPS_WIDTH_FLAGS_MASK) >>> 0)
			};
		};
		scanEmbeddedElfHeaders = async (bytes, limit, totalArtifactBytes, checkActive) => {
			const buckets = new Map();
			let totalValid = 0;
			await scanMagicOffsets({
				bytes,
				limit,
				magic: ELF_MAGIC_BYTES,
				minRemaining: 52,
				checkActive,
				onOffset: (offset) => {
					const slice = bytes.subarray(offset, Math.min(limit, offset + 64));
					const parsed = readElfFixedHeader(slice, totalArtifactBytes - offset);
					if (!parsed.ok || parsed.value.machine === 0) return;
					const h = parsed.value;
					if (h.type === 0 || h.type > 4) return;
					totalValid += 1;
					const cpuFamily = mapElfCpuFamily(h.machine, h.architecture);
					const mipsDeclarations = cpuFamily === "mips" ? parseMipsElfDeclarations(h.flags) : null;
					const key = mipsDeclarations === null ? `${h.machine}:${h.elfClass}:${h.byteOrder}` : `${h.machine}:${h.elfClass}:${h.byteOrder}:${mipsDeclarations.raw_arch_abi_flags}`;
					let bucket = buckets.get(key);
					if (bucket === undefined) {
						bucket = {
							machine: h.machine,
							cpuFamily,
							elfClass: h.elfClass,
							byteOrder: h.byteOrder,
							mipsDeclarations,
							count: 0,
							locations: new BoundedListCollector(16)
						};
						buckets.set(key, bucket);
					}
					bucket.count += 1;
					bucket.locations.push({
						start: offset,
						end: offset + elfFixedHeaderWidth(h.elfClass)
					});
				}
			});
			const sortedBuckets = [...buckets.values()].sort((a, b) => {
				if (b.count !== a.count) return b.count - a.count;
				if (a.machine !== b.machine) return a.machine - b.machine;
				if (a.elfClass !== b.elfClass) return a.elfClass - b.elfClass;
				if (a.byteOrder !== b.byteOrder) {
					return a.byteOrder === "little" ? -1 : 1;
				}
				const aMips = a.mipsDeclarations?.raw_arch_abi_flags ?? "";
				const bMips = b.mipsDeclarations?.raw_arch_abi_flags ?? "";
				return aMips < bMips ? -1 : aMips > bMips ? 1 : 0;
			});
			let consensus = "absent";
			if (sortedBuckets.length === 1) consensus = "unanimous";
			else if (sortedBuckets.length > 1) {
				const top = sortedBuckets[0];
				const second = sortedBuckets[1];
				consensus = top.count * 2 > totalValid && top.count > second.count ? "majority" : "mixed";
			}
			const boundedBuckets = boundedList(sortedBuckets, 32);
			const tallies = boundedBuckets.items.map((b) => {
				const locs = b.locations.toList();
				return {
					machine: b.machine,
					cpu_family: b.cpuFamily,
					elf_class: b.elfClass,
					byte_order: b.byteOrder,
					mips_declarations: b.mipsDeclarations,
					count: b.count,
					sample_locations: [...locs.items],
					omitted_locations: locs.omitted
				};
			});
			return {
				total_valid_headers: totalValid,
				distinct_buckets: sortedBuckets.length,
				omitted_tallies: boundedBuckets.omitted,
				consensus,
				tallies
			};
		};
		isCortexMSramPointer = (sp) => (sp & 3) === 0 && (sp >= 536871168 && sp <= 0x40000000 || sp >= 268435712 && sp <= 268697600);
		deriveCortexMBase = (minHandlerCode, resetCode, tableOffset, totalBytes) => {
			for (const win of [
				0x8000000,
				268435456,
				0
			]) {
				if (minHandlerCode >= win + tableOffset + 8 && resetCode >= win + tableOffset + 8 && resetCode - win < totalBytes) {
					return {
						base: win,
						basis: "standard-flash-window"
					};
				}
			}
			const pageAligned = minHandlerCode - tableOffset & ~65535;
			if (pageAligned >= 0 && resetCode >= pageAligned + tableOffset + 8 && resetCode - pageAligned < totalBytes) {
				return {
					base: pageAligned >>> 0,
					basis: "page-aligned-minimum-handler"
				};
			}
			return null;
		};
		probeVectorTableAt = (bytes, offset, totalBytes) => {
			const sp = readUint32At(bytes, offset, true);
			const reset = readUint32At(bytes, offset + 4, true);
			if (!isCortexMSramPointer(sp)) return null;
			if ((reset & 1) !== 1 || reset === 0xffffffff) return null;
			const resetCode = (reset & ~1) >>> 0;
			if (resetCode >= 0x40000000) return null;
			const resetRegion = resetCode >>> 24 & 255;
			for (const reservedIdx of [
				8,
				9,
				10
			]) {
				const word = readUint32At(bytes, offset + reservedIdx * 4, true);
				if (word !== 0 && ((word & 1) !== 1 || word === 0xffffffff || (word >>> 24 & 255) !== resetRegion)) return null;
			}
			let validVectors = 1;
			let minHandler = resetCode;
			for (const idx of [
				2,
				3,
				11,
				14,
				15
			]) {
				const word = readUint32At(bytes, offset + idx * 4, true);
				if (word === 0) continue;
				if ((word & 1) !== 1 || word === 0xffffffff) return null;
				const codeAddr = (word & ~1) >>> 0;
				if ((codeAddr >>> 24 & 255) !== resetRegion) return null;
				validVectors += 1;
				if (codeAddr < minHandler) minHandler = codeAddr;
			}
			if (validVectors < 2) return null;
			const derived = deriveCortexMBase(minHandler, resetCode, offset, totalBytes);
			if (derived === null) return null;
			return {
				table_file_offset: offset,
				base_address: hex32(derived.base),
				vector_table_address: hex32(derived.base + offset >>> 0),
				initial_sp: hex32(sp),
				reset_vector: hex32(reset),
				reset_code_address: hex32(resetCode),
				valid_exception_vectors: validVectors,
				basis: derived.basis
			};
		};
		scanCortexMVectorTableCandidates = (bytes, limit, totalBytes) => {
			const cap = Math.min(limit, MAX_VECTOR_SCAN_OFFSET);
			const collector = new BoundedListCollector(8);
			let total = 0;
			for (let offset = 0; offset + 64 <= cap; offset += 128) {
				const hit = probeVectorTableAt(bytes, offset, totalBytes);
				if (hit !== null) {
					total += 1;
					collector.push(hit);
				}
			}
			const bounded = collector.toList();
			return {
				examined_bytes: cap,
				total,
				omitted: bounded.omitted,
				items: [...bounded.items]
			};
		};
		ESP_IMAGE_PROBE_OFFSETS = [...new Set([0, ...ESP_ROM_BOOTLOADER_OFFSETS])];
		ESP_IMAGE_PROBE_END = Math.max(...ESP_IMAGE_PROBE_OFFSETS) + 24;
		scanEspImageHeaders = (bytes, totalBytes) => {
			const matches = [];
			for (const offset of ESP_IMAGE_PROBE_OFFSETS) {
				if (offset + 24 > bytes.length) continue;
				const header = bytes.subarray(offset);
				if (recognizeEspImage(header, totalBytes - offset) !== "esp-image") continue;
				const chipId = espImageHeaderChipId(header);
				const chip = espChipForId(chipId);
				if (chip === undefined) continue;
				matches.push({
					file_offset: offset,
					chip_id: chipId,
					target: chip.target,
					isa: chip.isa,
					entry_point: hex32(u32(header, 4))
				});
			}
			return matches;
		};
	})))();
}

// dist/domain/firmware/firmwareArchitectureInstructionCensus.js
var YIELD_BYTES, WORD32_SPACE, HALFWORD_SPACE, PROFILE_SPECS, createProfiles, scoreWord32Le, scoreWord32Be, scoreHalfwordAligned, scoreByteAlignedX86, meetsCensusThreshold, projectCensusProfiles, runInstructionSignatureCensus;
function init_firmwareArchitectureInstructionCensus() {
	return (init_firmwareArchitectureInstructionCensus = __esmMin((() => {
		init_binaryContainer();
		YIELD_BYTES = 1024 * 1024;
		WORD32_SPACE = 4294967296;
		HALFWORD_SPACE = 65536;
		PROFILE_SPECS = [
			{
				key: "arm64",
				profileId: "arm64-le",
				cpuFamily: "arm64",
				isaMode: "standard",
				wordSize: 64,
				byteOrder: "little",
				alignment: 4,
				randomProbPerSite: 131 / WORD32_SPACE,
				signatures: [
					{
						id: "arm64_ret",
						mnemonic: "ret",
						alignment: 4
					},
					{
						id: "arm64_stp_fp_lr",
						mnemonic: "stp x29, x30, [sp, #-imm]!",
						alignment: 4
					},
					{
						id: "arm64_paciasp",
						mnemonic: "paciasp / autiasp",
						alignment: 4
					}
				]
			},
			{
				key: "armA32",
				profileId: "arm-a32-le",
				cpuFamily: "arm",
				isaMode: "arm",
				wordSize: 32,
				byteOrder: "little",
				alignment: 4,
				randomProbPerSite: 65535 / WORD32_SPACE,
				signatures: [
					{
						id: "arm_bx_lr",
						mnemonic: "bx lr",
						alignment: 4
					},
					{
						id: "arm_push_lr",
						mnemonic: "push {..., lr}",
						alignment: 4
					},
					{
						id: "arm_pop_pc",
						mnemonic: "pop {..., pc}",
						alignment: 4
					}
				]
			},
			{
				key: "armThumb",
				profileId: "arm-thumb-le",
				cpuFamily: "arm",
				isaMode: "thumb",
				wordSize: 32,
				byteOrder: "little",
				alignment: 2,
				randomProbPerSite: 63 / HALFWORD_SPACE,
				signatures: [
					{
						id: "thumb_bx_lr",
						mnemonic: "bx lr",
						alignment: 2
					},
					{
						id: "thumb_push_lr",
						mnemonic: "push {..., lr}",
						alignment: 2
					},
					{
						id: "thumb_pop_pc",
						mnemonic: "pop {..., pc}",
						alignment: 2
					}
				]
			},
			{
				key: "mipsLe",
				profileId: "mips-le",
				cpuFamily: "mips",
				isaMode: "standard",
				wordSize: "unknown",
				byteOrder: "little",
				alignment: 4,
				randomProbPerSite: 16384 / WORD32_SPACE,
				signatures: [
					{
						id: "mips_le_jr_ra",
						mnemonic: "jr $ra",
						alignment: 4
					},
					{
						id: "mips_le_addiu_sp",
						mnemonic: "addiu $sp, $sp, -imm",
						alignment: 4
					},
					{
						id: "mips_le_sw_ra",
						mnemonic: "sw $ra, off($sp)",
						alignment: 4
					}
				]
			},
			{
				key: "mipsBe",
				profileId: "mips-be",
				cpuFamily: "mips",
				isaMode: "standard",
				wordSize: "unknown",
				byteOrder: "big",
				alignment: 4,
				randomProbPerSite: 16384 / WORD32_SPACE,
				signatures: [
					{
						id: "mips_be_jr_ra",
						mnemonic: "jr $ra",
						alignment: 4
					},
					{
						id: "mips_be_addiu_sp",
						mnemonic: "addiu $sp, $sp, -imm",
						alignment: 4
					},
					{
						id: "mips_be_sw_ra",
						mnemonic: "sw $ra, off($sp)",
						alignment: 4
					}
				]
			},
			{
				key: "ppcBe",
				profileId: "powerpc-be",
				cpuFamily: "powerpc",
				isaMode: "standard",
				wordSize: "unknown",
				byteOrder: "big",
				alignment: 4,
				randomProbPerSite: 12289 / WORD32_SPACE,
				signatures: [
					{
						id: "ppc_blr",
						mnemonic: "blr",
						alignment: 4
					},
					{
						id: "ppc_mflr_r0",
						mnemonic: "mflr r0",
						alignment: 4
					},
					{
						id: "ppc_stwu_r1",
						mnemonic: "stwu/stdu r1, -imm(r1)",
						alignment: 4
					}
				]
			},
			{
				key: "riscvLe",
				profileId: "riscv-le",
				cpuFamily: "riscv",
				isaMode: "standard",
				wordSize: "unknown",
				byteOrder: "little",
				alignment: 2,
				randomProbPerSite: 98 / HALFWORD_SPACE,
				signatures: [
					{
						id: "riscv_ret",
						mnemonic: "ret / c.jr ra",
						alignment: 2
					},
					{
						id: "riscv_addi_sp",
						mnemonic: "addi sp, sp, -imm / c.addi16sp",
						alignment: 2
					},
					{
						id: "riscv_sw_ra",
						mnemonic: "sw/sd ra, off(sp) / c.swsp ra",
						alignment: 2
					}
				]
			},
			{
				key: "x86_64",
				profileId: "x86_64-le",
				cpuFamily: "x86_64",
				isaMode: "standard",
				wordSize: 64,
				byteOrder: "little",
				alignment: 1,
				randomProbPerSite: 2.0001 / HALFWORD_SPACE,
				signatures: [
					{
						id: "x64_prologue",
						mnemonic: "push rbp; mov rbp, rsp",
						alignment: 1
					},
					{
						id: "x64_endbr64",
						mnemonic: "endbr64",
						alignment: 1
					},
					{
						id: "x64_epilogue",
						mnemonic: "pop rbp; ret / leave; ret",
						alignment: 1
					}
				]
			},
			{
				key: "x86",
				profileId: "x86-le",
				cpuFamily: "x86",
				isaMode: "standard",
				wordSize: 32,
				byteOrder: "little",
				alignment: 1,
				randomProbPerSite: 2.004 / HALFWORD_SPACE,
				signatures: [
					{
						id: "x86_prologue",
						mnemonic: "push ebp; mov ebp, esp",
						alignment: 1
					},
					{
						id: "x86_endbr32",
						mnemonic: "endbr32",
						alignment: 1
					},
					{
						id: "x86_epilogue",
						mnemonic: "pop ebp; ret / leave; ret",
						alignment: 1
					}
				]
			}
		];
		createProfiles = () => {
			const out = {};
			for (const spec of PROFILE_SPECS) {
				out[spec.key] = {
					profileId: spec.profileId,
					cpuFamily: spec.cpuFamily,
					isaMode: spec.isaMode,
					wordSize: spec.wordSize,
					byteOrder: spec.byteOrder,
					alignment: spec.alignment,
					randomProbPerSite: spec.randomProbPerSite,
					signatures: spec.signatures.map((s) => ({
						...s,
						hits: 0
					}))
				};
			}
			return out;
		};
		scoreWord32Le = (le, p) => {
			if (le === 0xd65f03c0) p.arm64.signatures[0].hits += 1;
			else if ((le & 0xffc07fff) >>> 0 === 0xa9807bfd) p.arm64.signatures[1].hits += 1;
			else if (le === 0xd503233f || le === 0xd50323bf) p.arm64.signatures[2].hits += 1;
			if (le === 0xe12fff1e) p.armA32.signatures[0].hits += 1;
			else if ((le & 0xffff4000) >>> 0 === 0xe92d4000 && (le & 16383) !== 0) p.armA32.signatures[1].hits += 1;
			else if ((le & 0xffff8000) >>> 0 === 0xe8bd8000 && (le & 32767) !== 0) p.armA32.signatures[2].hits += 1;
			if (le === 65011720) p.mipsLe.signatures[0].hits += 1;
			else if ((le & 0xffff8003) >>> 0 === 666730496 && (le & 32764) !== 0) p.mipsLe.signatures[1].hits += 1;
			else if ((le & 0xffff8003) >>> 0 === 0xafbf0000) p.mipsLe.signatures[2].hits += 1;
		};
		scoreWord32Be = (be, p) => {
			if (be === 65011720) p.mipsBe.signatures[0].hits += 1;
			else if ((be & 0xffff8003) >>> 0 === 666730496 && (be & 32764) !== 0) p.mipsBe.signatures[1].hits += 1;
			else if ((be & 0xffff8003) >>> 0 === 0xafbf0000) p.mipsBe.signatures[2].hits += 1;
			if (be === 0x4e800020) p.ppcBe.signatures[0].hits += 1;
			else if (be === 0x7c0802a6) p.ppcBe.signatures[1].hits += 1;
			else if ((be & 0xffff8003) >>> 0 === 0x94218000 && (be & 32764) !== 0 || (be & 0xffff8003) >>> 0 === 0xf8218001 && (be & 32764) !== 0) p.ppcBe.signatures[2].hits += 1;
		};
		scoreHalfwordAligned = (bytes, offset, limit, p) => {
			const hw = readUint16At(bytes, offset, true);
			if (hw === 18288) p.armThumb.signatures[0].hits += 1;
			else if ((hw & 65287) === 46336 && (hw & 248) !== 0) p.armThumb.signatures[1].hits += 1;
			else if ((hw & 65287) === 48384 && (hw & 248) !== 0) p.armThumb.signatures[2].hits += 1;
			else if (hw === 59693 && offset + 4 <= limit) {
				const hw2 = readUint16At(bytes, offset + 2, true);
				if ((hw2 & 16384) !== 0 && (hw2 & 8191) !== 0) p.armThumb.signatures[1].hits += 1;
			}
			if (hw === 32898) p.riscvLe.signatures[0].hits += 1;
			else if ((hw & 65411) === 28929) p.riscvLe.signatures[1].hits += 1;
			else if ((hw & 57471) === 49158) p.riscvLe.signatures[2].hits += 1;
			else if (offset + 4 <= limit && (hw & 3) === 3) {
				const insn = readUint32At(bytes, offset, true);
				if (insn === 32871) p.riscvLe.signatures[0].hits += 1;
				else if ((insn & 0xf00fffff) >>> 0 === 0xf0010113 && (insn >>> 20 & 15) === 0) p.riscvLe.signatures[1].hits += 1;
				else if ((insn & 33550463) >>> 0 === 1122339 || (insn & 33550463) >>> 0 === 1126435) p.riscvLe.signatures[2].hits += 1;
			}
		};
		scoreByteAlignedX86 = (bytes, offset, limit, p) => {
			const b0 = bytes[offset];
			if (b0 === 85 && offset + 3 <= limit) {
				const b1 = bytes[offset + 1];
				const b2 = bytes[offset + 2];
				if (b1 === 137 && b2 === 229) p.x86.signatures[0].hits += 1;
				else if (b1 === 72 && b2 === 137 && offset + 4 <= limit && bytes[offset + 3] === 229) p.x86_64.signatures[0].hits += 1;
			} else if ((b0 === 201 || b0 === 93) && offset + 2 <= limit && bytes[offset + 1] === 195) {
				p.x86.signatures[2].hits += 1;
				p.x86_64.signatures[2].hits += 1;
			} else if (b0 === 243 && offset + 4 <= limit && bytes[offset + 1] === 15 && bytes[offset + 2] === 30) {
				if (bytes[offset + 3] === 250) p.x86_64.signatures[1].hits += 1;
				else if (bytes[offset + 3] === 251) p.x86.signatures[1].hits += 1;
			}
		};
		meetsCensusThreshold = (acc, totalHits, distinctMatched, examinedBytes) => {
			if (distinctMatched < 2) return false;
			const sites = Math.floor(examinedBytes / acc.alignment);
			const expectedUniformHits = sites * acc.randomProbPerSite;
			const minHits = Math.max(4, Math.ceil(expectedUniformHits + 6 * Math.sqrt(expectedUniformHits) + 3));
			return totalHits >= minHits;
		};
		projectCensusProfiles = (accumulators, limit) => {
			const kib = Math.max(limit / 1024, 1 / 1024);
			return Object.values(accumulators).map((acc) => {
				const totalHits = acc.signatures.reduce((sum, s) => sum + s.hits, 0);
				const distinctMatched = acc.signatures.filter((s) => s.hits > 0).length;
				const density = limit === 0 ? 0 : Math.round(totalHits / kib * 1e3) / 1e3;
				return {
					profile_id: acc.profileId,
					cpu_family: acc.cpuFamily,
					isa_mode: acc.isaMode,
					word_size: acc.wordSize,
					byte_order: acc.byteOrder,
					alignment: acc.alignment,
					total_hits: totalHits,
					distinct_signatures_matched: distinctMatched,
					density_per_kib: density,
					meets_threshold: meetsCensusThreshold(acc, totalHits, distinctMatched, limit),
					signatures: acc.signatures.map((s) => ({ ...s }))
				};
			}).sort((a, b) => {
				if (a.meets_threshold !== b.meets_threshold) {
					return a.meets_threshold ? -1 : 1;
				}
				if (b.total_hits !== a.total_hits) return b.total_hits - a.total_hits;
				return a.profile_id < b.profile_id ? -1 : 1;
			});
		};
		runInstructionSignatureCensus = async (bytes, limit, checkActive) => {
			const accumulators = createProfiles();
			let nextYield = YIELD_BYTES;
			for (let offset = 0; offset < limit; offset += 1) {
				if (offset >= nextYield) {
					checkActive?.();
					await new Promise((resolve) => setImmediate(resolve));
					checkActive?.();
					nextYield += YIELD_BYTES;
				}
				scoreByteAlignedX86(bytes, offset, limit, accumulators);
				if ((offset & 1) === 0 && offset + 2 <= limit) {
					scoreHalfwordAligned(bytes, offset, limit, accumulators);
				}
				if ((offset & 3) === 0 && offset + 4 <= limit) {
					scoreWord32Le(readUint32At(bytes, offset, true), accumulators);
					scoreWord32Be(readUint32At(bytes, offset, false), accumulators);
				}
			}
			const profiles = projectCensusProfiles(accumulators, limit);
			const qualified = profiles.filter((p) => p.meets_threshold);
			const leader = qualified[0] ?? null;
			const runnerUp = leader === null ? null : qualified[1] ?? null;
			const marginHits = leader === null ? null : leader.total_hits - (runnerUp?.total_hits ?? 0);
			return {
				examined_bytes: limit,
				leader,
				runner_up: runnerUp,
				margin_hits: marginHits,
				profiles
			};
		};
	})))();
}

// dist/domain/firmware/firmwareArchitectureScanner.js
var emptyCandidateReport, appendElfAndUImageCandidates, appendEspImageCandidates, appendInferredCodeCandidates, CANCELLED_DETECTOR_DETAIL, summarizeDetectors, EMPTY_ELF_CENSUS, EMPTY_VECTOR_SCAN, EMPTY_INSTRUCTION_CENSUS, buildCandidateSnapshot, scanFirmwareArchitectureCandidates;
function init_firmwareArchitectureScanner() {
	return (init_firmwareArchitectureScanner = __esmMin((() => {
		init_boundedList();
		init_coverageAccumulator();
		init_firmwareArchitectureCandidates$1();
		init_firmwareArchitectureHeaderDetectors();
		init_espChips();
		init_espImage();
		init_firmwareArchitectureInstructionCensus();
		emptyCandidateReport = (artifact) => ({
			artifact,
			status: "unknown",
			coverage: {
				status: "unknown",
				examined_bytes: 0,
				total_bytes: 0
			},
			detectors: FIRMWARE_DETECTOR_IDS.map((detector) => ({
				detector,
				examined_bytes: 0,
				status: "skipped_empty",
				detail: "Artifact is 0 bytes; no headers or opcodes could be examined."
			})),
			candidates: [],
			uimage_headers: {
				total: 0,
				omitted: 0,
				items: []
			},
			elf_census: {
				total_valid_headers: 0,
				distinct_buckets: 0,
				omitted_tallies: 0,
				consensus: "absent",
				tallies: []
			},
			instruction_census: {
				examined_bytes: 0,
				leader_profile_id: null,
				runner_up_profile_id: null,
				margin_hits: null,
				profiles: []
			},
			limitations: ["File size is 0 bytes; CPU architecture and endianness are unknown."]
		});
		appendElfAndUImageCandidates = (unranked, elf, uimage, limitations) => {
			if ((elf.consensus === "unanimous" || elf.consensus === "majority") && elf.tallies[0] !== undefined) {
				const top = elf.tallies[0];
				const decoderWordSize = elfCpuDecoderWordSize(top.cpu_family, top.elf_class, top.mips_declarations);
				const ratio = elf.consensus === "unanimous" ? "All" : `${String(top.count)} of ${String(elf.total_valid_headers)}`;
				const mipsNote = top.mips_declarations === null ? "" : `, MIPS abi=${top.mips_declarations.abi}, arch_bits=${String(top.mips_declarations.arch_bits)}, isa_encoding=${top.mips_declarations.isa_encoding}, flags=${top.mips_declarations.raw_arch_abi_flags}`;
				const headerIsaMode = top.cpu_family === "arm" || top.mips_declarations !== null && top.mips_declarations.isa_encoding !== "standard" ? "unknown" : "standard";
				unranked.push({
					cpu_family: top.cpu_family,
					isa_mode: headerIsaMode,
					word_size: decoderWordSize,
					byte_order: top.byte_order,
					detector: "embedded-elf-census",
					confidence: "observed",
					rationale: `${ratio} validated ELF headers declare e_machine ${String(top.machine)} (${top.cpu_family}, ELFCLASS${String(top.elf_class)}, ${top.byte_order}-endian${mipsNote}).`,
					locations: top.sample_locations,
					omitted_locations: top.omitted_locations,
					raw_binary_support: buildRawBinarySuggestion({
						cpuFamily: top.cpu_family,
						byteOrder: top.byte_order,
						wordSize: decoderWordSize,
						isaMode: headerIsaMode
					})
				});
			} else if (elf.consensus === "mixed") {
				const labels = elf.tallies.map((t) => t.mips_declarations === null ? `${t.cpu_family}/e_machine=${String(t.machine)}/${t.byte_order} (${String(t.count)})` : `${t.cpu_family}/e_machine=${String(t.machine)}/${t.byte_order}/abi=${t.mips_declarations.abi}/flags=${t.mips_declarations.raw_arch_abi_flags} (${String(t.count)})`);
				const preview = describeBoundedList(boundedList(labels, 8, elf.omitted_tallies), ", ");
				limitations.push(`Embedded ELF census found ${String(elf.total_valid_headers)} valid ELF headers with no strict majority across ${String(elf.distinct_buckets)} bucket(s): ${preview}.`);
			}
			for (const group of uimage.archGroups) {
				const { first, mapped } = group;
				const headerSummary = group.count === 1 ? `CRC-verified U-Boot uImage header declares ih_arch ${String(first.raw_ih_arch)} (${first.ih_arch_name}), load ${first.load_address}, entry ${first.entry_point}, compression ${first.ih_comp_name}.` : `${String(group.count)} CRC-verified U-Boot uImage headers declare ih_arch ${String(first.raw_ih_arch)} (${first.ih_arch_name}); first header declares load ${first.load_address}, entry ${first.entry_point}, compression ${first.ih_comp_name}.`;
				const uimageIsaMode = mapped.cpuFamily === "arm" ? "unknown" : undefined;
				unranked.push({
					cpu_family: mapped.cpuFamily,
					...uimageIsaMode === undefined ? {} : { isa_mode: uimageIsaMode },
					word_size: mapped.wordSize,
					byte_order: mapped.byteOrder,
					detector: "uimage-header",
					confidence: "derived",
					rationale: headerSummary,
					locations: [...group.sample_locations],
					omitted_locations: group.omitted_locations,
					raw_binary_support: buildRawBinarySuggestion({
						cpuFamily: mapped.cpuFamily,
						byteOrder: mapped.byteOrder,
						wordSize: mapped.wordSize,
						...uimageIsaMode === undefined ? {} : { isaMode: uimageIsaMode }
					})
				});
			}
		};
		appendEspImageCandidates = (unranked, esp) => {
			const first = esp[0];
			if (first === undefined) return;
			unranked.push({
				cpu_family: first.isa,
				isa_mode: "standard",
				word_size: 32,
				byte_order: "little",
				detector: "esp-image-header",
				confidence: "derived",
				rationale: `ESP-IDF image header at file offset 0x${first.file_offset.toString(16)} declares chip_id 0x${first.chip_id.toString(16).padStart(4, "0")} (${first.target}, ${first.isa} in the ${ESP_CHIP_TABLE_SOURCE} chip table) and entry ${first.entry_point}. Segment load addresses, not one base, place the image; inspect_artifact reports them.`,
				locations: esp.map((match) => ({
					start: match.file_offset,
					end: match.file_offset + 24
				})),
				omitted_locations: 0,
				raw_binary_support: buildRawBinarySuggestion({
					cpuFamily: first.isa,
					byteOrder: "little",
					wordSize: 32,
					isaMode: "standard"
				})
			});
		};
		appendInferredCodeCandidates = (unranked, vectorScan, census, examined) => {
			const firstVt = vectorScan.items[0];
			if (firstVt !== undefined) {
				const tableCountNote = vectorScan.total === 1 ? "" : ` (${String(vectorScan.total)} matching aligned tables in prefix)`;
				unranked.push({
					cpu_family: "arm",
					isa_mode: "thumb",
					word_size: 32,
					byte_order: "little",
					detector: "cortex-m-vector-table",
					confidence: "inferred",
					rationale: `128-byte aligned M-profile vector table at file offset 0x${firstVt.table_file_offset.toString(16)} with initial SP ${firstVt.initial_sp}, odd Thumb Reset ${firstVt.reset_vector}, and ${String(firstVt.valid_exception_vectors)} consistent exception vectors; candidate base ${firstVt.base_address}${tableCountNote}.`,
					locations: vectorScan.items.map((v) => ({
						start: v.table_file_offset,
						end: v.table_file_offset + 64
					})),
					omitted_locations: vectorScan.omitted,
					load_base_candidates: [...vectorScan.items],
					raw_binary_support: buildRawBinarySuggestion({
						cpuFamily: "arm",
						byteOrder: "little",
						wordSize: 32,
						isaMode: "thumb",
						topBaseCandidate: firstVt
					})
				});
			}
			if (census.leader !== null) {
				const leader = census.leader;
				const runnerText = census.runner_up === null ? "no other qualifying profile" : `runner-up ${census.runner_up.profile_id} (${String(census.runner_up.total_hits)} hits, margin +${String(census.margin_hits ?? 0)})`;
				unranked.push({
					cpu_family: leader.cpu_family,
					isa_mode: leader.isa_mode,
					word_size: leader.word_size,
					byte_order: leader.byte_order,
					detector: "instruction-signature-census",
					confidence: "inferred",
					rationale: `Instruction prologue/return census matched ${String(leader.total_hits)} hits across ${String(leader.distinct_signatures_matched)} signature families (${String(leader.density_per_kib)} hits/KiB; ${runnerText}).`,
					locations: [{
						start: 0,
						end: examined
					}],
					omitted_locations: 0,
					raw_binary_support: buildRawBinarySuggestion({
						cpuFamily: leader.cpu_family,
						byteOrder: leader.byte_order,
						wordSize: leader.word_size,
						isaMode: leader.isa_mode
					})
				});
			}
		};
		CANCELLED_DETECTOR_DETAIL = "Cancelled before detector completed; no observation recorded for this detector.";
		summarizeDetectors = (options) => {
			const { examined, uimageTotal, esp, elf, vectorScan, census } = options;
			return [
				{
					detector: "uimage-header",
					examined_bytes: examined,
					status: uimageTotal > 0 ? "matched" : "no_match",
					detail: uimageTotal > 0 ? `Found ${String(uimageTotal)} CRC-verified U-Boot uImage header(s).` : "No CRC-verified U-Boot uImage magic (0x27051956) found."
				},
				{
					detector: "esp-image-header",
					examined_bytes: Math.min(examined, ESP_IMAGE_PROBE_END),
					status: esp.length > 0 ? "matched" : "no_match",
					detail: esp.length > 0 ? `ESP-IDF image header declares ${esp.map((match) => `${match.target} at 0x${match.file_offset.toString(16)}`).join(", ")}.` : "No ESP-IDF image header with a known chip_id at offset 0 or a ROM bootloader offset."
				},
				elf === undefined ? {
					detector: "embedded-elf-census",
					examined_bytes: 0,
					status: "cancelled",
					detail: CANCELLED_DETECTOR_DETAIL
				} : {
					detector: "embedded-elf-census",
					examined_bytes: examined,
					status: elf.consensus === "absent" ? "no_match" : elf.consensus === "mixed" ? "mixed" : "matched",
					detail: elf.total_valid_headers === 0 ? "No valid ELF32/ELF64 headers found." : `Validated ${String(elf.total_valid_headers)} ELF header(s) across ${String(elf.distinct_buckets)} bucket(s)${elf.omitted_tallies > 0 ? ` (${String(elf.tallies.length)} retained, ${String(elf.omitted_tallies)} omitted)` : ""}; consensus: ${elf.consensus}.`
				},
				vectorScan === undefined ? {
					detector: "cortex-m-vector-table",
					examined_bytes: 0,
					status: "cancelled",
					detail: CANCELLED_DETECTOR_DETAIL
				} : {
					detector: "cortex-m-vector-table",
					examined_bytes: vectorScan.examined_bytes,
					status: vectorScan.total > 0 ? "matched" : "no_match",
					detail: vectorScan.total > 0 ? `Found ${String(vectorScan.total)} candidate ARM M-profile vector table(s)${vectorScan.omitted > 0 ? ` (${String(vectorScan.items.length)} retained, ${String(vectorScan.omitted)} omitted)` : ""}.` : "No qualifying 128-byte aligned Cortex-M vector table found."
				},
				census === undefined ? {
					detector: "instruction-signature-census",
					examined_bytes: 0,
					status: "cancelled",
					detail: CANCELLED_DETECTOR_DETAIL
				} : {
					detector: "instruction-signature-census",
					examined_bytes: examined,
					status: census.leader !== null ? "matched" : "no_match",
					detail: census.leader !== null ? `Top profile ${census.leader.profile_id} (${String(census.leader.total_hits)} hits).` : "No instruction profile met the multi-signature prologue/return threshold."
				}
			];
		};
		EMPTY_ELF_CENSUS = {
			total_valid_headers: 0,
			distinct_buckets: 0,
			omitted_tallies: 0,
			consensus: "absent",
			tallies: []
		};
		EMPTY_VECTOR_SCAN = {
			examined_bytes: 0,
			total: 0,
			omitted: 0,
			items: []
		};
		EMPTY_INSTRUCTION_CENSUS = {
			examined_bytes: 0,
			leader: null,
			runner_up: null,
			margin_hits: null,
			profiles: []
		};
		buildCandidateSnapshot = (options) => {
			const { artifact, examined, baseLimitations, uimage, esp, elf, vectorScan, census } = options;
			const limitations = [...baseLimitations];
			const unranked = [];
			appendElfAndUImageCandidates(unranked, elf ?? EMPTY_ELF_CENSUS, uimage, limitations);
			appendEspImageCandidates(unranked, esp);
			appendInferredCodeCandidates(unranked, vectorScan ?? EMPTY_VECTOR_SCAN, census ?? EMPTY_INSTRUCTION_CENSUS, examined);
			const candidates = unranked.map((item, idx) => ({
				rank: idx + 1,
				...item
			}));
			const allDetectorsCompleted = elf !== undefined && vectorScan !== undefined && census !== undefined;
			const detectors = summarizeDetectors({
				examined,
				uimageTotal: uimage.report.total,
				esp,
				elf,
				vectorScan,
				census
			});
			if (!allDetectorsCompleted) {
				const cancelledNames = detectors.filter((d) => d.status === "cancelled").map((d) => d.detector);
				limitations.push(`Scan cancelled before ${cancelledNames.join(", ")} completed; retained results reflect completed detectors only.`);
			} else if (candidates.length === 0) {
				limitations.push("No verified uImage header, ESP-IDF image header, majority ELF header, Cortex-M vector table, or qualifying instruction-signature cluster matched in the examined byte range; architecture remains unknown.");
			}
			return {
				artifact,
				status: candidates.length > 0 ? "candidates_found" : "unknown",
				coverage: {
					status: knownCoverage(allDetectorsCompleted && examined === artifact.bytes, allDetectorsCompleted ? "unscanned trailing bytes" : "cancelled detector stages"),
					examined_bytes: examined,
					total_bytes: artifact.bytes
				},
				detectors,
				candidates,
				uimage_headers: uimage.report,
				elf_census: elf ?? EMPTY_ELF_CENSUS,
				instruction_census: census === undefined ? {
					examined_bytes: 0,
					leader_profile_id: null,
					runner_up_profile_id: null,
					margin_hits: null,
					profiles: []
				} : {
					examined_bytes: census.examined_bytes,
					leader_profile_id: census.leader?.profile_id ?? null,
					runner_up_profile_id: census.runner_up?.profile_id ?? null,
					margin_hits: census.margin_hits,
					profiles: [...census.profiles]
				},
				limitations
			};
		};
		scanFirmwareArchitectureCandidates = async (options) => {
			const { artifact, prefixBytes, checkActive, onPartialReport } = options;
			if (artifact.bytes === 0) return emptyCandidateReport(artifact);
			const examined = prefixBytes.length;
			const baseLimitations = [];
			if (examined < artifact.bytes) {
				baseLimitations.push(`Examined the leading ${String(examined)} of ${String(artifact.bytes)} bytes (max_scan_bytes); headers or code past that offset were not scanned.`);
			}
			const uimage = await scanUImageHeaders(prefixBytes, examined, checkActive);
			const esp = scanEspImageHeaders(prefixBytes, artifact.bytes);
			onPartialReport?.(buildCandidateSnapshot({
				artifact,
				examined,
				baseLimitations,
				uimage,
				esp
			}));
			const elf = await scanEmbeddedElfHeaders(prefixBytes, examined, artifact.bytes, checkActive);
			onPartialReport?.(buildCandidateSnapshot({
				artifact,
				examined,
				baseLimitations,
				uimage,
				esp,
				elf
			}));
			checkActive?.();
			const vectorScan = scanCortexMVectorTableCandidates(prefixBytes, examined, artifact.bytes);
			onPartialReport?.(buildCandidateSnapshot({
				artifact,
				examined,
				baseLimitations,
				uimage,
				esp,
				elf,
				vectorScan
			}));
			const census = await runInstructionSignatureCensus(prefixBytes, examined, checkActive);
			return buildCandidateSnapshot({
				artifact,
				examined,
				baseLimitations,
				uimage,
				esp,
				elf,
				vectorScan,
				census
			});
		};
	})))();
}

// dist/firmware/architectureCandidates/FirmwareArchitectureCandidatesProvider.js
var OPERATION, FirmwareArchitectureCandidatesProvider, observedSafeBytes, candidateScanFailure;
function init_FirmwareArchitectureCandidatesProvider() {
	return (init_FirmwareArchitectureCandidatesProvider = __esmMin((() => {
		init_parseFailure();
		init_parseFailureAnalysisError();
		init_resources();
		init_firmwareArchitectureCandidates$1();
		init_firmwareArchitectureScanner();
		init_investigationProviders();
		init_result();
		init_classifyProviderFailure();
		init_offlineArtifactFailure();
		OPERATION = "inspect_firmware_architecture_candidates";
		FirmwareArchitectureCandidatesProvider = class {
			identity = FIRMWARE_ARCHITECTURE_CANDIDATES_PROVIDER;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactResources(() => this.#resources.close(), FIRMWARE_ARCHITECTURE_CANDIDATES_PROVIDER, OPERATION);
			}
			async inspect(input, options) {
				let stageCompleted;
				let verifiedCompleted;
				let identity;
				try {
					return await this.#resources.run(async () => {
						const report = await withStableArtifactHandle(input.path, input.max_file_bytes, {
							signal: options?.signal,
							resourceScope: this.#resources,
							retainBytes: (size) => Math.min(size, input.max_scan_bytes),
							onIdentity: (observed) => {
								identity = observed;
							},
							onVerifiedResult: (verified) => {
								verifiedCompleted = verified;
							}
						}, async (handle) => {
							assertArtifactReadActive(options?.signal);
							const scanned = await scanFirmwareArchitectureCandidates({
								artifact: {
									path: input.path,
									sha256: handle.sha256,
									bytes: handle.size
								},
								prefixBytes: handle.prefix,
								checkActive: () => assertArtifactReadActive(options?.signal),
								onPartialReport: (partial) => {
									stageCompleted = partial;
								}
							});
							assertArtifactReadActive(options?.signal);
							return scanned;
						});
						return ok(report);
					});
				} catch (cause) {
					return err(candidateScanFailure(cause, input, identity, stageCompleted, verifiedCompleted));
				}
			}
		};
		observedSafeBytes = (observed) => observed !== undefined && observed <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(observed) : undefined;
		candidateScanFailure = (cause, input, identity, stageCompleted, verifiedCompleted) => {
			const facts = artifactFilePrimaryFacts(cause);
			const primary = classifyProviderFailure(facts.cause, offlineArtifactFailureDialect(facts, {
				providerId: FIRMWARE_ARCHITECTURE_CANDIDATES_PROVIDER.id,
				operation: OPERATION,
				path: input.path,
				description: "firmware blob",
				fallbackMessage: "Firmware architecture candidate inspection failed.",
				fileSize: (failure) => parseLimitConstraint(OPERATION, "file-size", decodeLimit("firmware-architecture-candidates", failure.message, {
					name: "max_file_bytes",
					maximum: input.max_file_bytes,
					...failure.observedBytes === undefined ? {} : { required: failure.observedBytes }
				}, { cause: failure }), {
					retryable: false,
					limit: firmwareArchBudgetLimit("max_file_bytes", input.max_file_bytes, observedSafeBytes(failure.observedBytes))
				})
			}));
			const retained = verifiedCompleted ?? (primary._tag === "AnalysisArtifactChangedError" ? undefined : stageCompleted);
			if (retained !== undefined) primary.retainPartialObservation(retained);
			return projectStableArtifactFailure(cause, primary, input.path, FIRMWARE_ARCHITECTURE_CANDIDATES_PROVIDER.id, OPERATION, identity);
		};
	})))();
}

// dist/composition/binaryDiagnostics/firmwareArchitectureCandidates.js
var createFirmwareArchitectureCandidatesService;
function init_firmwareArchitectureCandidates() {
	return (init_firmwareArchitectureCandidates = __esmMin((() => {
		init_FirmwareArchitectureCandidatesService();
		init_FirmwareArchitectureCandidatesProvider();
		createFirmwareArchitectureCandidatesService = () => new FirmwareArchitectureCandidatesService(new FirmwareArchitectureCandidatesProvider());
	})))();
}

init_firmwareArchitectureCandidates();
export { createFirmwareArchitectureCandidatesService };
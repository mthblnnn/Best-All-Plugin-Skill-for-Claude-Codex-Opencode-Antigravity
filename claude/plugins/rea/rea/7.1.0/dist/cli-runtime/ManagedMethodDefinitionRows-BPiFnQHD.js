import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { init_parseFailure, init_sha256Hex, malformedInput, parseFailureFromCause, sha256Hex, unsupportedInput } from "./cliOutput-BndVLmI3.js";
import { BinaryReader, init_binaryContainer } from "./zstandardFrameWire-n8duz34s.js";
import { err, init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { hasDosMzMagic, init_dosMz, init_peCoffHeader, init_peOptionalHeader, init_peSectionHeader, observeMzWindowsHeader, observePeHeaderExtent, readPeCoffHeader, readPeOptionalHeaderDirectory, readPeOptionalHeaderFixedFields, readPeSectionHeader } from "./peSectionHeader-Cf9u4dVI.js";
import { decodePeMachine, init_peMachine } from "./peMachine-tT4VM6Mt.js";
import { ManagedHeapAmbiguityFailure, ManagedReaderFailure, appendManagedParseIssues, init_managedReaderFailure, managedFailure } from "./managedReaderFailure-BrSUhDw1.js";
import { init_managedUnresolvedDefinitions, readDefinitionField } from "./managedUnresolvedDefinitions-C64U7-Qm.js";
import { MANAGED_CODED_INDEXES, admitManagedProjection, decodeMetadataCodedIndex, init_managedByteRange, init_managedCliHeaderPrefix, init_managedDecodeBudget, init_managedMemberPointers, init_managedMetadataHeaps, init_managedMetadataLayout, init_managedTypeDefinitionRows, init_managedTypeNesting, managedDecodeBudget, memberListTable, metadataBlobOffset, metadataCodedIndexCoordinate, metadataRowCursor, metadataToken, metadataTokenFact, rangeFits, readManagedCliHeaderPrefix, readManagedCompressedUnsigned, readManagedTypeNesting, readMetadataBlob, readMetadataString, readRequiredMetadataName, readTypeDefinitionRowFacts, validatedMemberListStart } from "./managedMemberOwnership-DnL3fvMG.js";
import { createHash } from "node:crypto";

// dist/domain/pe/peSectionRvaIndex.js
var indexPeSectionRvas;
function init_peSectionRvaIndex() {
	return (init_peSectionRvaIndex = __esmMin((() => {
		indexPeSectionRvas = (ranges) => {
			const sorted = ranges.filter(({ start, end }) => start < end).sort((a, b) => a.start - b.start);
			const prefixes = [];
			let farthest;
			let secondEnd = 0;
			for (const range of sorted) {
				if (farthest === undefined || range.end > farthest.end) {
					secondEnd = farthest?.end ?? 0;
					farthest = range;
				} else {
					secondEnd = Math.max(secondEnd, range.end);
				}
				prefixes.push({
					farthest,
					secondEnd
				});
			}
			return (rva) => {
				let low = 0;
				let high = sorted.length;
				while (low < high) {
					const middle = low + high >>> 1;
					if (sorted[middle].start <= rva) low = middle + 1;
					else high = middle;
				}
				const prefix = prefixes[low - 1];
				return {
					section: prefix !== undefined && prefix.farthest.end > rva ? prefix.farthest : undefined,
					overlaps: prefix !== undefined && prefix.secondEnd > rva,
					nextStart: sorted[low]?.start ?? Infinity
				};
			};
		};
	})))();
}

// dist/domain/managed/managedPeReader.js
var managedCli32BitRequirement, managedCliIsMixedClrNative, requireRange, add, architectureFor, resolveRva, mapRva, readDirectory, readCliHeader, readCoffHeader, readOptionalHeader, readSections, readCliDirectory, readManagedPeLayout;
function init_managedPeReader() {
	return (init_managedPeReader = __esmMin((() => {
		init_managedByteRange();
		init_peSectionRvaIndex();
		init_dosMz();
		init_binaryContainer();
		init_peOptionalHeader();
		init_peSectionHeader();
		init_peCoffHeader();
		init_peMachine();
		init_managedCliHeaderPrefix();
		init_managedReaderFailure();
		managedCli32BitRequirement = (flags) => {
			const pair = flags & 131074;
			if (pair === 2) return "required";
			return pair === 131074 ? "preferred" : "none";
		};
		managedCliIsMixedClrNative = (cli) => (cli.flags & 1) === 0 && !cli.readyToRunSignature;
		requireRange = (bytes, offset, length, scope) => {
			if (!rangeFits(bytes, offset, length)) throw managedFailure("invalid-directory", scope, `${scope} leaves the artifact byte range`, Number.isSafeInteger(offset) && offset >= 0 ? offset : null);
		};
		add = (left, right, scope) => {
			const result = left + right;
			if (!Number.isSafeInteger(result) || result < left) throw managedFailure("invalid-directory", scope, `${scope} offset arithmetic overflowed`, left);
			return result;
		};
		architectureFor = (machine, managed) => {
			const decoded = decodePeMachine(machine);
			if (decoded === undefined || decoded.nativeOsOverride && !managed) throw managedFailure("invalid-directory", "pe.machine", `Unsupported PE machine 0x${machine.toString(16).padStart(4, "0")}`);
			return decoded.architecture;
		};
		resolveRva = (mapping) => {
			const { bytes, lookup, rva, size, scope } = mapping;
			if (!Number.isSafeInteger(rva) || !Number.isSafeInteger(size) || rva < 0 || size < 0 || rva > 0xffffffff || size > 0 && size > 4294967296 - rva) throw managedFailure("invalid-directory", scope, `${scope} has an invalid RVA range`);
			const { section: owned, overlaps, nextStart } = lookup(rva);
			if (owned === undefined || rva + size > owned.end) throw managedFailure("invalid-directory", scope, `${scope} RVA is not covered by one PE section`);
			if (overlaps || nextStart < rva + size) throw managedFailure("invalid-directory", scope, `${scope} RVA range has ambiguous overlapping PE section mappings`);
			const selected = owned.section;
			const within = rva - selected.virtualAddress;
			if (within > selected.rawSize || size > selected.rawSize - within) throw managedFailure("invalid-directory", scope, `${scope} occupies virtual bytes without file-backed data`);
			const offset = add(selected.rawOffset, within, scope);
			requireRange(bytes, offset, size, scope);
			const available = Math.min(selected.virtualSize - within, selected.rawSize - within, bytes.length - offset, 4294967296 - rva, nextStart - rva);
			return {
				offset,
				available
			};
		};
		mapRva = (mapping) => mapping.rva === 0 && mapping.size === 0 ? 0 : resolveRva(mapping).offset;
		readDirectory = (reader, offset) => {
			requireRange(reader.bytes, offset, 8, "pe.data-directory");
			return {
				rva: reader.u32(offset),
				size: reader.u32(offset + 4)
			};
		};
		readCliHeader = (bytes, lookup, directory) => {
			if (directory.size < 72) throw managedFailure("invalid-cli-header", "cli.header", "CLI header is shorter than the required 72 bytes");
			const offset = mapRva({
				bytes,
				lookup,
				rva: directory.rva,
				size: 16,
				scope: "cli.header"
			});
			const prefix = readManagedCliHeaderPrefix(bytes.subarray(offset, offset + 16));
			if (!prefix.ok) throw managedFailure("invalid-cli-header", "cli.header", prefix.error.message, offset);
			const { headerSize, runtimeMajor, runtimeMinor, metadata } = prefix.value;
			if (headerSize < 72 || headerSize > directory.size) throw managedFailure("invalid-cli-header", "cli.header", "CLI header size is outside its PE data directory", offset);
			mapRva({
				bytes,
				lookup,
				rva: directory.rva,
				size: headerSize,
				scope: "cli.header"
			});
			if (metadata.rva === 0 || metadata.size === 0) throw managedFailure("invalid-cli-header", "cli.metadata", "CLI metadata directory is absent", offset + 8);
			const reader = new BinaryReader(bytes, true, "managed-pe");
			const flags = reader.u32(offset + 16);
			const managedNativeHeader = readDirectory(reader, offset + 64);
			let readyToRunSignature = false;
			if (managedNativeHeader.rva !== 0 && managedNativeHeader.size >= 4) {
				const nativeOffset = mapRva({
					bytes,
					lookup,
					rva: managedNativeHeader.rva,
					size: 4,
					scope: "cli.managed-native-header"
				});
				readyToRunSignature = reader.u32(nativeOffset) === 5395538;
			}
			return {
				headerOffset: offset,
				headerSize,
				runtimeMajor,
				runtimeMinor,
				metadata,
				flags,
				entryPoint: reader.u32(offset + 20),
				resources: readDirectory(reader, offset + 24),
				strongName: readDirectory(reader, offset + 32),
				managedNativeHeader,
				readyToRunSignature
			};
		};
		readCoffHeader = (bytes) => {
			const observed = observeMzWindowsHeader(bytes);
			if (observed.state === "candidate" || observed.state === "signature-needed") requireRange(bytes, observed.offset, 24, "pe.coff-header");
			if (observed.state !== "declared" || observed.signature !== "PE") throw managedFailure("invalid-directory", "pe.signature", "MZ header does not declare a PE image", 60);
			const peOffset = observed.offset;
			requireRange(bytes, peOffset, 24, "pe.coff-header");
			const coff = peOffset + 4;
			const parsed = readPeCoffHeader(bytes.subarray(coff, coff + 20));
			if (!parsed.ok) throw managedFailure("invalid-directory", "pe.coff-header", parsed.error.message, peOffset);
			const { machine, sectionCount, optionalHeaderSize: optionalSize, characteristics } = parsed.value;
			if (sectionCount === 0) throw managedFailure("invalid-directory", "pe.sections", "PE section count must be positive", coff + 2);
			return {
				coff,
				machine,
				sectionCount,
				optionalSize,
				characteristics
			};
		};
		readOptionalHeader = (bytes, coff) => {
			const optionalOffset = coff.coff + 20;
			requireRange(bytes, optionalOffset, coff.optionalSize, "pe.optional-header");
			if (coff.optionalSize < 96) throw managedFailure("invalid-directory", "pe.optional-header", "PE optional header is too short", optionalOffset);
			const parsed = readPeOptionalHeaderFixedFields(bytes.subarray(optionalOffset, optionalOffset + coff.optionalSize));
			if (!parsed.ok) throw managedFailure("invalid-directory", "pe.optional-header", "PE optional header magic is unsupported", optionalOffset);
			return {
				optionalOffset,
				optionalHeader: parsed.value.format,
				fixed: parsed.value
			};
		};
		readSections = (bytes, sectionTableOffset, sectionCount) => {
			const sections = [];
			for (let index = 0; index < sectionCount; index += 1) {
				const offset = sectionTableOffset + index * 40;
				const parsed = readPeSectionHeader(bytes.subarray(offset, offset + 40));
				if (!parsed.ok) throw managedFailure("invalid-directory", "pe.sections", parsed.error.message, offset);
				const section = {
					virtualSize: parsed.value.virtual_size,
					virtualAddress: parsed.value.virtual_address,
					rawSize: parsed.value.raw_size,
					rawOffset: parsed.value.offset
				};
				if (section.rawSize > 0) requireRange(bytes, section.rawOffset, section.rawSize, "pe.section-data");
				sections.push(section);
			}
			return sections;
		};
		readCliDirectory = (bytes, coff, optional) => {
			const observed = readPeOptionalHeaderDirectory(bytes.subarray(optional.optionalOffset, optional.optionalOffset + coff.optionalSize), optional.fixed, 14);
			const countOffset = optional.optionalOffset + optional.fixed.directoryCountOffset;
			if (observed.state === "count-unavailable") return {
				kind: "unreadable",
				issue: {
					code: "invalid-directory",
					scope: "pe.optional-header",
					detail: "PE optional header does not contain its directory count",
					offset: countOffset
				}
			};
			if (observed.state === "absent") return { kind: "absent" };
			if (observed.state === "truncated") return {
				kind: "unreadable",
				issue: {
					code: "invalid-directory",
					scope: "pe.data-directories",
					detail: "PE data-directory count exceeds the optional-header extent",
					offset: countOffset
				}
			};
			const directory = {
				rva: observed.directory.address,
				size: observed.directory.size
			};
			return directory.rva !== 0 || directory.size !== 0 ? {
				kind: "present",
				directory
			} : { kind: "absent" };
		};
		readManagedPeLayout = (bytes) => {
			requireRange(bytes, 0, 64, "pe.dos-header");
			if (!hasDosMzMagic(bytes)) throw managedFailure("invalid-directory", "pe.dos-header", "Artifact does not start with an MZ header", 0);
			const coff = readCoffHeader(bytes);
			const optional = readOptionalHeader(bytes, coff);
			const { sectionTableOffset, sectionTableBytes, sizeOfHeadersState } = observePeHeaderExtent({
				optionalHeaderOffset: optional.optionalOffset,
				optionalHeaderSize: coff.optionalSize,
				sectionCount: coff.sectionCount,
				sizeOfHeaders: optional.fixed.sizeOfHeaders,
				fileSize: bytes.length
			});
			requireRange(bytes, sectionTableOffset, sectionTableBytes, "pe.sections");
			const extentIssue = sizeOfHeadersState === "valid" ? null : {
				code: "invalid-directory",
				scope: "pe.optional-header",
				detail: sizeOfHeadersState === "before-section-table-end" ? "PE SizeOfHeaders ends before the section table ends" : "PE SizeOfHeaders extends past the end of the file",
				offset: optional.optionalOffset + 60
			};
			const sections = extentIssue === null ? readSections(bytes, sectionTableOffset, coff.sectionCount) : [];
			const lookup = indexPeSectionRvas(sections.map((section) => ({
				start: section.virtualAddress,
				end: section.virtualAddress + section.virtualSize,
				section
			})));
			const cliDirectoryRead = readCliDirectory(bytes, coff, optional);
			const cliDirectoryState = extentIssue !== null && cliDirectoryRead.kind === "absent" ? "unreadable" : cliDirectoryRead.kind;
			let cli = null;
			let cliIssue = extentIssue ?? (cliDirectoryRead.kind === "unreadable" ? cliDirectoryRead.issue : null);
			if (cliIssue === null && cliDirectoryRead.kind === "present") {
				try {
					cli = readCliHeader(bytes, lookup, cliDirectoryRead.directory);
				} catch (cause) {
					if (!(cause instanceof ManagedReaderFailure)) throw cause;
					cliIssue = cause.issue;
				}
			}
			return {
				machine: coff.machine,
				architecture: architectureFor(coff.machine, cliDirectoryState !== "absent"),
				optionalHeader: optional.optionalHeader,
				sectionCount: coff.sectionCount,
				characteristics: coff.characteristics,
				sections,
				cli,
				cliDirectoryState,
				cliIssue,
				rvaToOffset: (rva, size, scope) => mapRva({
					bytes,
					lookup,
					rva,
					size,
					scope
				}),
				rvaFileRange: (rva, scope) => resolveRva({
					bytes,
					lookup,
					rva,
					size: 1,
					scope
				})
			};
		};
	})))();
}

// dist/domain/managed/managedTypeMemberLists.js
var memberListCoordinates, readTypeMemberListFacts;
function init_managedTypeMemberLists() {
	return (init_managedTypeMemberLists = __esmMin((() => {
		init_managedDecodeBudget();
		init_managedMetadataHeaps();
		init_managedMemberPointers();
		init_managedTypeDefinitionRows();
		memberListCoordinates = [[
			"field",
			"FieldList",
			"fieldListRaw",
			"fieldListOffset"
		], [
			"method",
			"MethodList",
			"methodListRaw",
			"methodListOffset"
		]];
		readTypeMemberListFacts = (bytes, layout) => {
			const tables = {
				field: memberListTable(layout, 4),
				method: memberListTable(layout, 6)
			};
			const rows = [];
			const issues = [];
			const types = layout.table(2);
			const typeCount = types?.rowCount ?? 0;
			managedDecodeBudget(layout).reserve(typeCount * 640 + 256, types?.offset ?? null);
			for (let row = 1; row <= typeCount; row += 1) {
				const source = readTypeDefinitionRowFacts(bytes, layout, row);
				const entry = {
					source,
					field: validatedMemberListStart(source.fieldListRaw, tables.field),
					method: validatedMemberListStart(source.methodListRaw, tables.method)
				};
				rows.push(entry);
				for (const [member, name, rawKey, offsetKey] of memberListCoordinates) {
					if (entry[member] !== null) continue;
					const offset = source[offsetKey];
					managedDecodeBudget(layout).reserve(512, offset);
					issues.push({
						code: "invalid-row",
						scope: `metadata.TypeDef:${metadataToken(2, row)}`,
						offset,
						detail: `TypeDef ${name} start ${String(source[rawKey])} is outside the one-based list range 1..${String((tables[member]?.rowCount ?? 0) + 1)}`
					});
				}
			}
			const nonmonotonic = {
				field: new Set(),
				method: new Set()
			};
			const previousKnown = {
				field: -1,
				method: -1
			};
			for (const [index, entry] of rows.entries()) {
				for (const [member, name, , offsetKey] of memberListCoordinates) {
					const after = entry[member];
					if (after === null) continue;
					const preceding = previousKnown[member];
					const before = rows[preceding]?.[member] ?? null;
					previousKnown[member] = index;
					if (before === null || after >= before) continue;
					const offset = entry.source[offsetKey];
					managedDecodeBudget(layout).reserve(512, offset);
					const affected = nonmonotonic[member];
					affected.add(preceding);
					affected.add(index);
					issues.push({
						code: "invalid-row",
						scope: `metadata.TypeDef:${metadataToken(2, index + 1)}`,
						offset,
						detail: `TypeDef ${name} start ${String(after)} decreases from preceding start ${String(before)}; affected member ranges are unknown`
					});
				}
			}
			const range = (member, index) => {
				const next = rows[index + 1];
				const affected = nonmonotonic[member];
				const invalidated = affected.has(index);
				return {
					start: invalidated ? null : rows[index][member],
					end: next === undefined ? (tables[member]?.rowCount ?? 0) + 1 : invalidated || affected.has(index + 1) ? null : next[member]
				};
			};
			const entries = rows.map(({ source }, index) => ({
				source,
				field: range("field", index),
				method: range("method", index)
			}));
			return {
				entries,
				issues
			};
		};
	})))();
}

// dist/dotnet/ManagedMemberInstructionDecoder.js
var PREFIX_OPCODES, OPCODES, tokenKind, floatingPointOperand, fixed, FIXED_OPERAND_READERS, TOKEN_OPERAND_KINDS, TOKEN_OPERAND_WIDTH, SWITCH_WORD_BYTES, readOperand, decodeInstructions, parseExceptionRegions, malformedExceptionRegions, readExceptionClauses;
function init_ManagedMemberInstructionDecoder() {
	return (init_ManagedMemberInstructionDecoder = __esmMin((() => {
		init_binaryContainer();
		init_managedMetadataHeaps();
		init_managedReaderFailure();
		PREFIX_OPCODES = new Set([
			"unaligned.",
			"volatile.",
			"tail.",
			"constrained.",
			"readonly.",
			"no."
		]);
		OPCODES = new Map([
			[0, {
				name: "nop",
				operand: "none"
			}],
			[1, {
				name: "break",
				operand: "none"
			}],
			[2, {
				name: "ldarg.0",
				operand: "none"
			}],
			[3, {
				name: "ldarg.1",
				operand: "none"
			}],
			[4, {
				name: "ldarg.2",
				operand: "none"
			}],
			[5, {
				name: "ldarg.3",
				operand: "none"
			}],
			[6, {
				name: "ldloc.0",
				operand: "none"
			}],
			[7, {
				name: "ldloc.1",
				operand: "none"
			}],
			[8, {
				name: "ldloc.2",
				operand: "none"
			}],
			[9, {
				name: "ldloc.3",
				operand: "none"
			}],
			[10, {
				name: "stloc.0",
				operand: "none"
			}],
			[11, {
				name: "stloc.1",
				operand: "none"
			}],
			[12, {
				name: "stloc.2",
				operand: "none"
			}],
			[13, {
				name: "stloc.3",
				operand: "none"
			}],
			[14, {
				name: "ldarg.s",
				operand: "short-var"
			}],
			[15, {
				name: "ldarga.s",
				operand: "short-var"
			}],
			[16, {
				name: "starg.s",
				operand: "short-var"
			}],
			[17, {
				name: "ldloc.s",
				operand: "short-var"
			}],
			[18, {
				name: "ldloca.s",
				operand: "short-var"
			}],
			[19, {
				name: "stloc.s",
				operand: "short-var"
			}],
			[20, {
				name: "ldnull",
				operand: "none"
			}],
			[21, {
				name: "ldc.i4.m1",
				operand: "none"
			}],
			[22, {
				name: "ldc.i4.0",
				operand: "none"
			}],
			[23, {
				name: "ldc.i4.1",
				operand: "none"
			}],
			[24, {
				name: "ldc.i4.2",
				operand: "none"
			}],
			[25, {
				name: "ldc.i4.3",
				operand: "none"
			}],
			[26, {
				name: "ldc.i4.4",
				operand: "none"
			}],
			[27, {
				name: "ldc.i4.5",
				operand: "none"
			}],
			[28, {
				name: "ldc.i4.6",
				operand: "none"
			}],
			[29, {
				name: "ldc.i4.7",
				operand: "none"
			}],
			[30, {
				name: "ldc.i4.8",
				operand: "none"
			}],
			[31, {
				name: "ldc.i4.s",
				operand: "short-i"
			}],
			[32, {
				name: "ldc.i4",
				operand: "i"
			}],
			[33, {
				name: "ldc.i8",
				operand: "i8"
			}],
			[34, {
				name: "ldc.r4",
				operand: "r4"
			}],
			[35, {
				name: "ldc.r8",
				operand: "r8"
			}],
			[37, {
				name: "dup",
				operand: "none"
			}],
			[38, {
				name: "pop",
				operand: "none"
			}],
			[39, {
				name: "jmp",
				operand: "method"
			}],
			[40, {
				name: "call",
				operand: "method"
			}],
			[41, {
				name: "calli",
				operand: "signature"
			}],
			[42, {
				name: "ret",
				operand: "none"
			}],
			[43, {
				name: "br.s",
				operand: "short-branch"
			}],
			[44, {
				name: "brfalse.s",
				operand: "short-branch"
			}],
			[45, {
				name: "brtrue.s",
				operand: "short-branch"
			}],
			[46, {
				name: "beq.s",
				operand: "short-branch"
			}],
			[47, {
				name: "bge.s",
				operand: "short-branch"
			}],
			[48, {
				name: "bgt.s",
				operand: "short-branch"
			}],
			[49, {
				name: "ble.s",
				operand: "short-branch"
			}],
			[50, {
				name: "blt.s",
				operand: "short-branch"
			}],
			[51, {
				name: "bne.un.s",
				operand: "short-branch"
			}],
			[52, {
				name: "bge.un.s",
				operand: "short-branch"
			}],
			[53, {
				name: "bgt.un.s",
				operand: "short-branch"
			}],
			[54, {
				name: "ble.un.s",
				operand: "short-branch"
			}],
			[55, {
				name: "blt.un.s",
				operand: "short-branch"
			}],
			[56, {
				name: "br",
				operand: "branch"
			}],
			[57, {
				name: "brfalse",
				operand: "branch"
			}],
			[58, {
				name: "brtrue",
				operand: "branch"
			}],
			[59, {
				name: "beq",
				operand: "branch"
			}],
			[60, {
				name: "bge",
				operand: "branch"
			}],
			[61, {
				name: "bgt",
				operand: "branch"
			}],
			[62, {
				name: "ble",
				operand: "branch"
			}],
			[63, {
				name: "blt",
				operand: "branch"
			}],
			[64, {
				name: "bne.un",
				operand: "branch"
			}],
			[65, {
				name: "bge.un",
				operand: "branch"
			}],
			[66, {
				name: "bgt.un",
				operand: "branch"
			}],
			[67, {
				name: "ble.un",
				operand: "branch"
			}],
			[68, {
				name: "blt.un",
				operand: "branch"
			}],
			[69, {
				name: "switch",
				operand: "switch"
			}],
			[70, {
				name: "ldind.i1",
				operand: "none"
			}],
			[71, {
				name: "ldind.u1",
				operand: "none"
			}],
			[72, {
				name: "ldind.i2",
				operand: "none"
			}],
			[73, {
				name: "ldind.u2",
				operand: "none"
			}],
			[74, {
				name: "ldind.i4",
				operand: "none"
			}],
			[75, {
				name: "ldind.u4",
				operand: "none"
			}],
			[76, {
				name: "ldind.i8",
				operand: "none"
			}],
			[77, {
				name: "ldind.i",
				operand: "none"
			}],
			[78, {
				name: "ldind.r4",
				operand: "none"
			}],
			[79, {
				name: "ldind.r8",
				operand: "none"
			}],
			[80, {
				name: "ldind.ref",
				operand: "none"
			}],
			[81, {
				name: "stind.ref",
				operand: "none"
			}],
			[82, {
				name: "stind.i1",
				operand: "none"
			}],
			[83, {
				name: "stind.i2",
				operand: "none"
			}],
			[84, {
				name: "stind.i4",
				operand: "none"
			}],
			[85, {
				name: "stind.i8",
				operand: "none"
			}],
			[86, {
				name: "stind.r4",
				operand: "none"
			}],
			[87, {
				name: "stind.r8",
				operand: "none"
			}],
			[88, {
				name: "add",
				operand: "none"
			}],
			[89, {
				name: "sub",
				operand: "none"
			}],
			[90, {
				name: "mul",
				operand: "none"
			}],
			[91, {
				name: "div",
				operand: "none"
			}],
			[92, {
				name: "div.un",
				operand: "none"
			}],
			[93, {
				name: "rem",
				operand: "none"
			}],
			[94, {
				name: "rem.un",
				operand: "none"
			}],
			[95, {
				name: "and",
				operand: "none"
			}],
			[96, {
				name: "or",
				operand: "none"
			}],
			[97, {
				name: "xor",
				operand: "none"
			}],
			[98, {
				name: "shl",
				operand: "none"
			}],
			[99, {
				name: "shr",
				operand: "none"
			}],
			[100, {
				name: "shr.un",
				operand: "none"
			}],
			[101, {
				name: "neg",
				operand: "none"
			}],
			[102, {
				name: "not",
				operand: "none"
			}],
			[103, {
				name: "conv.i1",
				operand: "none"
			}],
			[104, {
				name: "conv.i2",
				operand: "none"
			}],
			[105, {
				name: "conv.i4",
				operand: "none"
			}],
			[106, {
				name: "conv.i8",
				operand: "none"
			}],
			[107, {
				name: "conv.r4",
				operand: "none"
			}],
			[108, {
				name: "conv.r8",
				operand: "none"
			}],
			[109, {
				name: "conv.u4",
				operand: "none"
			}],
			[110, {
				name: "conv.u8",
				operand: "none"
			}],
			[111, {
				name: "callvirt",
				operand: "method"
			}],
			[112, {
				name: "cpobj",
				operand: "type"
			}],
			[113, {
				name: "ldobj",
				operand: "type"
			}],
			[114, {
				name: "ldstr",
				operand: "string"
			}],
			[115, {
				name: "newobj",
				operand: "method"
			}],
			[116, {
				name: "castclass",
				operand: "type"
			}],
			[117, {
				name: "isinst",
				operand: "type"
			}],
			[118, {
				name: "conv.r.un",
				operand: "none"
			}],
			[121, {
				name: "unbox",
				operand: "type"
			}],
			[122, {
				name: "throw",
				operand: "none"
			}],
			[123, {
				name: "ldfld",
				operand: "field"
			}],
			[124, {
				name: "ldflda",
				operand: "field"
			}],
			[125, {
				name: "stfld",
				operand: "field"
			}],
			[126, {
				name: "ldsfld",
				operand: "field"
			}],
			[127, {
				name: "ldsflda",
				operand: "field"
			}],
			[128, {
				name: "stsfld",
				operand: "field"
			}],
			[129, {
				name: "stobj",
				operand: "type"
			}],
			[130, {
				name: "conv.ovf.i1.un",
				operand: "none"
			}],
			[131, {
				name: "conv.ovf.i2.un",
				operand: "none"
			}],
			[132, {
				name: "conv.ovf.i4.un",
				operand: "none"
			}],
			[133, {
				name: "conv.ovf.i8.un",
				operand: "none"
			}],
			[134, {
				name: "conv.ovf.u1.un",
				operand: "none"
			}],
			[135, {
				name: "conv.ovf.u2.un",
				operand: "none"
			}],
			[136, {
				name: "conv.ovf.u4.un",
				operand: "none"
			}],
			[137, {
				name: "conv.ovf.u8.un",
				operand: "none"
			}],
			[138, {
				name: "conv.ovf.i.un",
				operand: "none"
			}],
			[139, {
				name: "conv.ovf.u.un",
				operand: "none"
			}],
			[140, {
				name: "box",
				operand: "type"
			}],
			[141, {
				name: "newarr",
				operand: "type"
			}],
			[142, {
				name: "ldlen",
				operand: "none"
			}],
			[143, {
				name: "ldelema",
				operand: "type"
			}],
			[144, {
				name: "ldelem.i1",
				operand: "none"
			}],
			[145, {
				name: "ldelem.u1",
				operand: "none"
			}],
			[146, {
				name: "ldelem.i2",
				operand: "none"
			}],
			[147, {
				name: "ldelem.u2",
				operand: "none"
			}],
			[148, {
				name: "ldelem.i4",
				operand: "none"
			}],
			[149, {
				name: "ldelem.u4",
				operand: "none"
			}],
			[150, {
				name: "ldelem.i8",
				operand: "none"
			}],
			[151, {
				name: "ldelem.i",
				operand: "none"
			}],
			[152, {
				name: "ldelem.r4",
				operand: "none"
			}],
			[153, {
				name: "ldelem.r8",
				operand: "none"
			}],
			[154, {
				name: "ldelem.ref",
				operand: "none"
			}],
			[155, {
				name: "stelem.i",
				operand: "none"
			}],
			[156, {
				name: "stelem.i1",
				operand: "none"
			}],
			[157, {
				name: "stelem.i2",
				operand: "none"
			}],
			[158, {
				name: "stelem.i4",
				operand: "none"
			}],
			[159, {
				name: "stelem.i8",
				operand: "none"
			}],
			[160, {
				name: "stelem.r4",
				operand: "none"
			}],
			[161, {
				name: "stelem.r8",
				operand: "none"
			}],
			[162, {
				name: "stelem.ref",
				operand: "none"
			}],
			[163, {
				name: "ldelem",
				operand: "type"
			}],
			[164, {
				name: "stelem",
				operand: "type"
			}],
			[165, {
				name: "unbox.any",
				operand: "type"
			}],
			[179, {
				name: "conv.ovf.i1",
				operand: "none"
			}],
			[180, {
				name: "conv.ovf.u1",
				operand: "none"
			}],
			[181, {
				name: "conv.ovf.i2",
				operand: "none"
			}],
			[182, {
				name: "conv.ovf.u2",
				operand: "none"
			}],
			[183, {
				name: "conv.ovf.i4",
				operand: "none"
			}],
			[184, {
				name: "conv.ovf.u4",
				operand: "none"
			}],
			[185, {
				name: "conv.ovf.i8",
				operand: "none"
			}],
			[186, {
				name: "conv.ovf.u8",
				operand: "none"
			}],
			[194, {
				name: "refanyval",
				operand: "type"
			}],
			[195, {
				name: "ckfinite",
				operand: "none"
			}],
			[198, {
				name: "mkrefany",
				operand: "type"
			}],
			[208, {
				name: "ldtoken",
				operand: "token"
			}],
			[209, {
				name: "conv.u2",
				operand: "none"
			}],
			[210, {
				name: "conv.u1",
				operand: "none"
			}],
			[211, {
				name: "conv.i",
				operand: "none"
			}],
			[212, {
				name: "conv.ovf.i",
				operand: "none"
			}],
			[213, {
				name: "conv.ovf.u",
				operand: "none"
			}],
			[214, {
				name: "add.ovf",
				operand: "none"
			}],
			[215, {
				name: "add.ovf.un",
				operand: "none"
			}],
			[216, {
				name: "mul.ovf",
				operand: "none"
			}],
			[217, {
				name: "mul.ovf.un",
				operand: "none"
			}],
			[218, {
				name: "sub.ovf",
				operand: "none"
			}],
			[219, {
				name: "sub.ovf.un",
				operand: "none"
			}],
			[220, {
				name: "endfinally",
				operand: "none"
			}],
			[221, {
				name: "leave",
				operand: "branch"
			}],
			[222, {
				name: "leave.s",
				operand: "short-branch"
			}],
			[223, {
				name: "stind.i",
				operand: "none"
			}],
			[224, {
				name: "conv.u",
				operand: "none"
			}],
			[65024, {
				name: "arglist",
				operand: "none"
			}],
			[65025, {
				name: "ceq",
				operand: "none"
			}],
			[65026, {
				name: "cgt",
				operand: "none"
			}],
			[65027, {
				name: "cgt.un",
				operand: "none"
			}],
			[65028, {
				name: "clt",
				operand: "none"
			}],
			[65029, {
				name: "clt.un",
				operand: "none"
			}],
			[65030, {
				name: "ldftn",
				operand: "method"
			}],
			[65031, {
				name: "ldvirtftn",
				operand: "method"
			}],
			[65033, {
				name: "ldarg",
				operand: "var"
			}],
			[65034, {
				name: "ldarga",
				operand: "var"
			}],
			[65035, {
				name: "starg",
				operand: "var"
			}],
			[65036, {
				name: "ldloc",
				operand: "var"
			}],
			[65037, {
				name: "ldloca",
				operand: "var"
			}],
			[65038, {
				name: "stloc",
				operand: "var"
			}],
			[65039, {
				name: "localloc",
				operand: "none"
			}],
			[65041, {
				name: "endfilter",
				operand: "none"
			}],
			[65042, {
				name: "unaligned.",
				operand: "short-i"
			}],
			[65043, {
				name: "volatile.",
				operand: "none"
			}],
			[65044, {
				name: "tail.",
				operand: "none"
			}],
			[65045, {
				name: "initobj",
				operand: "type"
			}],
			[65046, {
				name: "constrained.",
				operand: "type"
			}],
			[65047, {
				name: "cpblk",
				operand: "none"
			}],
			[65048, {
				name: "initblk",
				operand: "none"
			}],
			[65049, {
				name: "no.",
				operand: "short-i"
			}],
			[65050, {
				name: "rethrow",
				operand: "none"
			}],
			[65052, {
				name: "sizeof",
				operand: "type"
			}],
			[65053, {
				name: "refanytype",
				operand: "none"
			}],
			[65054, {
				name: "readonly.",
				operand: "none"
			}]
		]);
		tokenKind = (table) => {
			if (table === 6 || table === 43) return "method";
			if (table === 4) return "field";
			if (table === 112) return "string";
			if (table === 17) return "signature";
			if (table === 10) return "token";
			if (table === 1 || table === 2 || table === 27) return "type";
			return "token";
		};
		floatingPointOperand = (value) => Object.is(value, -0) ? "-0" : String(value);
		fixed = (width, read) => ({
			width,
			read
		});
		FIXED_OPERAND_READERS = new Map([
			["none", fixed(0, () => ({
				anchorKind: "none",
				value: null
			}))],
			["short-var", fixed(1, (reader, offset) => ({
				anchorKind: "variable",
				value: String(reader.u8(offset))
			}))],
			["var", fixed(2, (reader, offset) => ({
				anchorKind: "variable",
				value: String(reader.u16(offset))
			}))],
			["short-i", fixed(1, (reader, offset) => ({
				anchorKind: "constant",
				value: String(reader.i8(offset))
			}))],
			["i", fixed(4, (reader, offset) => ({
				anchorKind: "constant",
				value: String(reader.i32(offset))
			}))],
			["i8", fixed(8, (reader, offset) => ({
				anchorKind: "constant",
				value: reader.i64(offset).toString()
			}))],
			["r4", fixed(4, (reader, offset) => ({
				anchorKind: "constant",
				value: floatingPointOperand(reader.f32(offset))
			}))],
			["r8", fixed(8, (reader, offset) => ({
				anchorKind: "constant",
				value: floatingPointOperand(reader.f64(offset))
			}))],
			["short-branch", fixed(1, (reader, offset) => ({
				anchorKind: "branch",
				value: String(offset + 1 + reader.i8(offset))
			}))],
			["branch", fixed(4, (reader, offset) => ({
				anchorKind: "branch",
				value: String(offset + 4 + reader.i32(offset))
			}))]
		]);
		TOKEN_OPERAND_KINDS = new Map([
			["method", "method"],
			["field", "field"],
			["type", "type"],
			["string", "string"],
			["signature", "signature"]
		]);
		TOKEN_OPERAND_WIDTH = 4;
		SWITCH_WORD_BYTES = 4;
		readOperand = (reader, offset, kind, fixedOperand, hasReference, switchCount, memberRefKind) => {
			if (fixedOperand !== undefined) return fixedOperand.read(reader, offset);
			if (switchCount !== undefined) return {
				anchorKind: "switch",
				value: String(switchCount)
			};
			if (!hasReference) return {
				anchorKind: "unknown",
				value: null
			};
			const reference = metadataTokenFact(reader.u32(offset));
			const { token } = reference;
			return {
				anchorKind: TOKEN_OPERAND_KINDS.get(kind) ?? (kind === "token" ? memberRefKind?.(token) : undefined) ?? tokenKind(reference.table),
				value: token,
				reference
			};
		};
		decodeInstructions = (il, admitInstruction, memberRefKind) => {
			const reader = new BinaryReader(il, true, "cil");
			const parsed = [];
			const instructionStarts = [];
			let offset = 0;
			let prefixStart = null;
			let issue = null;
			try {
				while (offset < il.length) {
					const start = offset;
					const first = reader.u8(offset);
					offset += 1;
					if (first === 254 && offset >= il.length) {
						issue = `Two-byte CIL opcode at IL offset ${String(start)} leaves method body`;
						break;
					}
					const code = first === 254 ? 65024 + reader.u8(offset++) : first;
					const descriptor = OPCODES.get(code);
					if (descriptor === undefined) {
						issue = `Unsupported CIL opcode 0x${code.toString(16)} at IL offset ${String(start)}`;
						break;
					}
					const { operand: kind } = descriptor;
					const fixedOperand = FIXED_OPERAND_READERS.get(kind);
					const hasReference = TOKEN_OPERAND_KINDS.has(kind) || kind === "token";
					const switchCount = kind === "switch" && offset <= il.length - SWITCH_WORD_BYTES ? reader.u32(offset) : undefined;
					const extent = kind === "switch" ? switchCount === undefined ? undefined : SWITCH_WORD_BYTES * (1 + switchCount) : fixedOperand?.width ?? (hasReference ? TOKEN_OPERAND_WIDTH : 0);
					if (extent === undefined || extent > il.length - offset) {
						issue = `Instruction ${descriptor.name} at IL offset ${String(start)} leaves method body`;
						break;
					}
					admitInstruction?.(start, hasReference);
					const operand = readOperand(reader, offset, kind, fixedOperand, hasReference, switchCount, memberRefKind);
					offset += extent;
					if (PREFIX_OPCODES.has(descriptor.name)) {
						prefixStart ??= start;
					} else {
						instructionStarts.push(prefixStart ?? start);
						prefixStart = null;
					}
					parsed.push({
						offset: start,
						opcode: descriptor.name,
						operandKind: operand.anchorKind,
						operand: operand.value,
						reference: operand.reference ?? null
					});
				}
			} catch (cause) {
				if (cause instanceof ManagedReaderFailure) throw cause;
				issue = cause instanceof Error ? cause.message : "Instruction decode failed";
			}
			if (issue === null && prefixStart !== null) issue = `CIL prefix chain at IL offset ${String(prefixStart)} has no following instruction`;
			const truncated = offset < il.length && issue === null ? 1 : 0;
			return {
				parsed,
				instructionStarts,
				count: parsed.length,
				truncated,
				issue
			};
		};
		parseExceptionRegions = (bytes, offset, methodEnd, budget) => {
			const reader = new BinaryReader(bytes, true, "cil");
			const regions = [];
			const catchTokens = new Map();
			let sectionOffset = offset;
			let hasMoreSections = true;
			while (hasMoreSections) {
				if (!Number.isSafeInteger(sectionOffset) || sectionOffset < 0 || sectionOffset > methodEnd - 4 || sectionOffset > bytes.length - 4) return malformedExceptionRegions("Exception section header leaves artifact", regions, catchTokens);
				const header = reader.u32(sectionOffset);
				const kind = header & 255;
				if ((kind & 63) !== 1) return malformedExceptionRegions(`Unsupported method data section kind ${String(kind & 63)}`, regions, catchTokens);
				const fat = (kind & 64) !== 0;
				const size = fat ? header >>> 8 : header >>> 8 & 255;
				const clauseSize = fat ? 24 : 12;
				if (size < 4 || sectionOffset > methodEnd - size || sectionOffset > bytes.length - size) return malformedExceptionRegions("Exception section size leaves artifact", regions, catchTokens);
				let count;
				let sectionSize = size;
				if (fat) {
					if ((size - 4) % clauseSize !== 0) return malformedExceptionRegions("Exception section size does not contain whole clauses", regions, catchTokens);
					count = (size - 4) / clauseSize;
				} else if ((size - 4) % clauseSize === 0) {
					count = (size - 4) / clauseSize;
				} else if (size >= clauseSize && size % clauseSize === 0) {
					count = size / clauseSize;
					sectionSize = 4 + count * clauseSize;
				} else {
					return malformedExceptionRegions("Exception section size does not contain whole clauses", regions, catchTokens);
				}
				if (sectionOffset > methodEnd - sectionSize || sectionOffset > bytes.length - sectionSize) return malformedExceptionRegions("Exception section size leaves artifact", regions, catchTokens);
				if (!fat && header >>> 16 !== 0) return malformedExceptionRegions("Small exception section reserved bytes are nonzero", regions, catchTokens);
				budget?.admitTransient(count * 256, sectionOffset);
				for (const region of readExceptionClauses(reader, {
					start: sectionOffset + 4,
					count,
					fat,
					budget
				}, catchTokens, regions.length)) regions.push(region);
				hasMoreSections = (kind & 128) !== 0;
				sectionOffset += sectionSize;
			}
			return {
				status: "complete",
				regions,
				catchTokens
			};
		};
		malformedExceptionRegions = (issue, regions, catchTokens) => ({
			status: "malformed",
			regions,
			catchTokens,
			issue
		});
		readExceptionClauses = (reader, { start, count, fat, budget }, catchTokens, firstOrdinal) => {
			const regions = [];
			const clauseSize = fat ? 24 : 12;
			for (let index = 0; index < count; index += 1) {
				const clause = start + index * clauseSize;
				const flags = fat ? reader.u32(clause) : reader.u16(clause);
				const extra = reader.u32(clause + (fat ? 20 : 8));
				if (flags === 0) budget?.admitTransient(256, clause);
				const reference = flags === 0 ? metadataTokenFact(extra) : null;
				if (reference !== null) catchTokens.set(firstOrdinal + index, reference);
				regions.push({
					flags,
					try_offset: fat ? reader.u32(clause + 4) : reader.u16(clause + 2),
					try_length: fat ? reader.u32(clause + 8) : reader.u8(clause + 4),
					handler_offset: fat ? reader.u32(clause + 12) : reader.u16(clause + 5),
					handler_length: fat ? reader.u32(clause + 16) : reader.u8(clause + 7),
					class_token: reference?.token ?? null,
					class_type: null,
					class_type_name_sha256: null,
					class_type_identity_resolved: null,
					filter_offset: flags === 1 ? extra : null
				});
			}
			return regions;
		};
	})))();
}

// dist/dotnet/ManagedExceptionRegionValidation.js
var clauseFlagsIssue, methodExtentIssue, instructionBoundaryIssue, filterOrderingIssue, clauseIssue, validateExceptionRegionRanges;
function init_ManagedExceptionRegionValidation() {
	return (init_ManagedExceptionRegionValidation = __esmMin((() => {
		clauseFlagsIssue = (region) => [
			0,
			1,
			2,
			4
		].includes(region.flags) ? null : `Exception clause has unsupported flags 0x${region.flags.toString(16)}`;
		methodExtentIssue = (start, length, ilSize, name) => start <= ilSize && length <= ilSize - start ? null : `Exception clause ${name} range leaves the method IL body`;
		instructionBoundaryIssue = (start, length, boundaries, name) => {
			const end = start + length;
			return boundaries.has(start) && boundaries.has(end) ? null : `Exception clause ${name} range does not align with CIL instruction boundaries`;
		};
		filterOrderingIssue = (region, ilSize) => {
			if (region.flags !== 1) return null;
			const offset = region.filter_offset;
			return offset !== null && offset < ilSize && offset < region.handler_offset ? null : "Exception clause filter must start before its handler within the method IL body";
		};
		clauseIssue = (region, ilSize, boundaries) => clauseFlagsIssue(region) ?? methodExtentIssue(region.try_offset, region.try_length, ilSize, "try") ?? instructionBoundaryIssue(region.try_offset, region.try_length, boundaries, "try") ?? methodExtentIssue(region.handler_offset, region.handler_length, ilSize, "handler") ?? instructionBoundaryIssue(region.handler_offset, region.handler_length, boundaries, "handler") ?? (region.flags === 1 && region.filter_offset !== null ? instructionBoundaryIssue(region.filter_offset, 0, boundaries, "filter") : null) ?? filterOrderingIssue(region, ilSize);
		validateExceptionRegionRanges = (parsed, ilSize, instructionOffsets) => {
			if (parsed.status === "malformed") return parsed;
			const boundaries = new Set([...instructionOffsets, ilSize]);
			for (const region of parsed.regions) {
				const issue = clauseIssue(region, ilSize, boundaries);
				if (issue !== null) return {
					...parsed,
					status: "malformed",
					issue
				};
			}
			return parsed;
		};
	})))();
}

// dist/domain/managed/managedMemberInspectorCore.js
var memberTargetIdentity, isParsedTokenInstruction, rowRange, fullName, readTypeDefinition, readTypeDefinitions, parseTypes, readCompressed, ELEMENT_TYPES, readSignedCompressed, malformedSignature, MEMBER_METHOD_HEADERS, FUNCTION_POINTER_CONVENTIONS, readMethodSignatureHeader, MAX_ARRAY_RANK, arrayShape, currentPosition, POSITION_ELEMENTS, GENERIC_TYPE_DEFINITION_TABLES, readTypeOperand, readTypeSignature, signatureDecodeIssue, artifactSignatureIssue, readLocalSignatureFacts, CALLING_CONVENTION_NAMES, callingConvention, specSignatureFacts, decodeSignature, methodValueTypeParameters, methodGenericArity, signatureGenericArity, OPERAND_MARKER, resolvedSha256, projectSignature, metadataSignature;
function init_managedMemberInspectorCore() {
	return (init_managedMemberInspectorCore = __esmMin((() => {
		init_result();
		init_managedReaderFailure();
		init_managedDecodeBudget();
		init_managedTypeNesting();
		init_managedMetadataLayout();
		init_managedMetadataHeaps();
		init_managedMemberPointers();
		init_managedUnresolvedDefinitions();
		init_sha256Hex();
		memberTargetIdentity = (name, declaringType, signature, typeName) => {
			if (declaringType === null || signature.resolved_sha256 === null || signature.parse_status !== "decoded") return null;
			const { table, row } = declaringType;
			if (table !== 1 && table !== 2) return null;
			const owner = typeName(table, row);
			return owner === null ? null : createHash("sha256").update("managed-member-nominal-v1\0").update(owner).update(Buffer.from(signature.resolved_sha256, "hex")).update(name).digest("hex");
		};
		isParsedTokenInstruction = (instruction) => instruction.reference !== null;
		rowRange = (table, start, end) => {
			const total = table?.rowCount ?? 0;
			if (start === null || end === null) return {
				first: null,
				last: null,
				count: 0
			};
			const lastExclusive = Math.min(end, total + 1);
			if (start >= lastExclusive) return {
				first: null,
				last: null,
				count: 0
			};
			return {
				first: start,
				last: lastExclusive - 1,
				count: lastExclusive - start
			};
		};
		fullName = (namespace, name) => namespace.length === 0 ? name : `${namespace}.${name}`;
		readTypeDefinition = (bytes, layout, row, issues, current) => {
			const { source } = current;
			const token = metadataToken(2, row);
			const namespaceField = readDefinitionField(() => readMetadataString(bytes, layout, source.namespaceIndex), issues, "Namespace", source.namespaceOffset, source.namespaceIndex);
			const nameField = readDefinitionField(() => readRequiredMetadataName(bytes, layout, "TypeDef", token, source), issues, "Name", source.nameOffset, source.nameIndex);
			const name = typeof nameField === "string" ? nameField : undefined;
			const namespace = typeof namespaceField === "string" ? namespaceField : undefined;
			const unresolved = name === undefined || namespace === undefined ? admitManagedProjection({
				kind: "TypeDef",
				token,
				row_offset: source.rowOffset,
				failed_fields: [nameField, namespaceField].filter((field) => typeof field !== "string")
			}, managedDecodeBudget(layout)) : null;
			return {
				source,
				row,
				name,
				namespace,
				unresolved,
				token,
				fullName: namespace === undefined || name === undefined ? null : fullName(namespace, name),
				fieldStart: current.field.start,
				fieldEnd: current.field.end,
				methodStart: current.method.start,
				methodEnd: current.method.end
			};
		};
		readTypeDefinitions = (bytes, layout, issues, memberLists) => {
			appendManagedParseIssues(issues, memberLists.issues);
			const definitions = [];
			for (const [index, entry] of memberLists.entries.entries()) definitions.push(readTypeDefinition(bytes, layout, index + 1, issues, entry));
			return definitions;
		};
		parseTypes = (bytes, layout, definitions) => {
			const fields = memberListTable(layout, 4);
			const methods = memberListTable(layout, 6);
			const items = [];
			const issues = [];
			const unresolvedDefinitions = [];
			const nesting = readManagedTypeNesting(bytes, layout, issues);
			for (const definition of definitions) {
				const { row, name, namespace, token } = definition;
				if (name === undefined || namespace === undefined || definition.fullName === null) {
					if (definition.unresolved !== null) unresolvedDefinitions.push(definition.unresolved);
					continue;
				}
				const { flags, extendsRaw, extendsOffset, rowOffset } = definition.source;
				const fieldRange = rowRange(fields, definition.fieldStart, definition.fieldEnd);
				const methodRange = rowRange(methods, definition.methodStart, definition.methodEnd);
				const extendsIndex = decodeMetadataCodedIndex(extendsRaw, MANAGED_CODED_INDEXES.TypeDefOrRef.bits, MANAGED_CODED_INDEXES.TypeDefOrRef.tables, layout.rowCounts);
				if (extendsIndex.kind === "invalid") issues.push({
					code: "invalid-row",
					scope: `metadata.TypeDef:${token}`,
					offset: extendsOffset,
					detail: `TypeDef Extends coded index 0x${extendsRaw.toString(16)} is invalid: ${extendsIndex.reason}`
				});
				const enclosingRow = nesting.enclosing.get(row);
				managedDecodeBudget(layout).reserve(128, rowOffset);
				items.push({
					row,
					type: {
						token,
						row_offset: rowOffset,
						namespace,
						name,
						full_name: definition.fullName,
						flags,
						extends_token: extendsIndex.kind === "valid" ? extendsIndex.token : null,
						enclosing_type_token: enclosingRow === undefined ? null : metadataToken(2, enclosingRow),
						name_sha256: null,
						field_list: {
							first_row: fieldRange.first,
							last_row: fieldRange.last,
							count: fieldRange.count
						},
						method_list: {
							first_row: methodRange.first,
							last_row: methodRange.last,
							count: methodRange.count
						}
					}
				});
			}
			return {
				types: items,
				issues,
				nesting,
				unresolvedDefinitions
			};
		};
		readCompressed = (bytes, offset) => {
			const decoded = readManagedCompressedUnsigned(bytes, offset);
			if (!decoded.ok) throw managedFailure("invalid-blob", "signature", decoded.error.kind === "truncated" ? "truncated compressed integer" : "reserved compressed integer", offset);
			return {
				value: decoded.value.value,
				next: offset + decoded.value.width
			};
		};
		ELEMENT_TYPES = new Map([
			[1, "void"],
			[2, "bool"],
			[3, "char"],
			[4, "i1"],
			[5, "u1"],
			[6, "i2"],
			[7, "u2"],
			[8, "i4"],
			[9, "u4"],
			[10, "i8"],
			[11, "u8"],
			[12, "r4"],
			[13, "r8"],
			[14, "string"],
			[24, "native-int"],
			[25, "native-uint"],
			[28, "object"]
		]);
		readSignedCompressed = (bytes, offset) => {
			const encoded = readCompressed(bytes, offset);
			const width = encoded.next - offset === 1 ? 7 : encoded.next - offset === 2 ? 14 : 29;
			const magnitude = Math.floor(encoded.value / 2);
			return {
				value: encoded.value % 2 === 0 ? magnitude : magnitude - 2 ** (width - 1),
				next: encoded.next
			};
		};
		malformedSignature = (detail, offset) => {
			throw managedFailure("invalid-blob", "signature", detail, offset);
		};
		MEMBER_METHOD_HEADERS = new Set([
			0,
			5,
			16
		]);
		FUNCTION_POINTER_CONVENTIONS = new Set([
			0,
			1,
			2,
			3,
			4,
			5,
			9
		]);
		readMethodSignatureHeader = (blob, offset, context) => {
			const first = blob[offset];
			if (first === undefined) return malformedSignature("truncated method signature", offset);
			const allowed = context === "member" ? MEMBER_METHOD_HEADERS.has(first & 159) : (first & 128) === 0 && FUNCTION_POINTER_CONVENTIONS.has(first & 15);
			if (!allowed || (first & 64) !== 0 && (first & 32) === 0) return malformedSignature(`calling convention 0x${first.toString(16)} does not head a ${context} method signature`, offset);
			let next = offset + 1;
			let genericParameterCount = null;
			if ((first & 16) !== 0) {
				const generic = readCompressed(blob, next);
				genericParameterCount = generic.value;
				next = generic.next;
			}
			const parameterCount = readCompressed(blob, next);
			return {
				first,
				genericParameterCount,
				parameterCount: parameterCount.value,
				next: parameterCount.next
			};
		};
		MAX_ARRAY_RANK = 32;
		arrayShape = (blob, offset) => {
			const rank = readCompressed(blob, offset);
			if (rank.value === 0) return malformedSignature("array rank is zero", offset);
			if (rank.value > MAX_ARRAY_RANK) throw managedFailure("unsupported-signature", "signature", `array rank ${String(rank.value)} exceeds the ${String(MAX_ARRAY_RANK)} dimensions the CLR supports`, offset);
			const sizeCount = readCompressed(blob, rank.next);
			if (sizeCount.value > rank.value) return malformedSignature("array has more sizes than dimensions", offset);
			const sizes = [];
			let next = sizeCount.next;
			for (let index = 0; index < sizeCount.value; index += 1) {
				const size = readCompressed(blob, next);
				sizes.push(size.value);
				next = size.next;
			}
			const boundCount = readCompressed(blob, next);
			if (boundCount.value > rank.value) return malformedSignature("array has more lower bounds than dimensions", offset);
			const lowerBounds = [];
			next = boundCount.next;
			for (let index = 0; index < boundCount.value; index += 1) {
				const bound = readSignedCompressed(blob, next);
				lowerBounds.push(bound.value);
				next = bound.next;
			}
			const dimensions = Array.from({ length: rank.value }, (_, index) => {
				const size = sizes[index];
				const lower = lowerBounds[index];
				if (lower !== undefined) return size === undefined ? `${String(lower)}...` : `${String(lower)}...${String(lower + size - 1)}`;
				if (size !== undefined) return String(size);
				return rank.value === 1 ? "..." : "";
			});
			return {
				value: `[${dimensions.join(",")}]`,
				next
			};
		};
		currentPosition = (stack, base) => {
			const frame = stack.findLast(({ kind }) => kind !== "modifiers");
			if (frame === undefined) return base;
			if (frame.kind === "suffix") return frame.suffix === "*" ? "pointee" : "type";
			if (frame.kind === "list" && frame.signatureItems) return frame.items.length === 0 ? "return" : "parameter";
			return "type";
		};
		POSITION_ELEMENTS = new Map([
			[1, ["return", "pointee"]],
			[22, [
				"return",
				"parameter",
				"local"
			]],
			[16, [
				"return",
				"parameter",
				"local",
				"field"
			]]
		]);
		GENERIC_TYPE_DEFINITION_TABLES = MANAGED_CODED_INDEXES.TypeDefOrRef.tables.slice(0, 2);
		readTypeOperand = (blob, offset, layout, tables = MANAGED_CODED_INDEXES.TypeDefOrRef.tables) => {
			const token = readCompressed(blob, offset);
			if (layout !== undefined) {
				const decoded = decodeMetadataCodedIndex(token.value, MANAGED_CODED_INDEXES.TypeDefOrRef.bits, tables, layout.rowCounts);
				if (decoded.kind !== "valid") throw managedFailure("invalid-row", "signature", `TypeDefOrRefOrSpec operand 0x${token.value.toString(16)} is invalid: ${decoded.kind === "null" ? "type operand is null" : decoded.reason}`, offset);
				return {
					...token,
					coordinate: {
						table: decoded.table,
						row: decoded.row
					}
				};
			}
			const { table, row } = metadataCodedIndexCoordinate(token.value, MANAGED_CODED_INDEXES.TypeDefOrRef.bits, tables);
			return {
				...token,
				coordinate: {
					table,
					row
				}
			};
		};
		readTypeSignature = (blob, offset, base, { layout, operands, onElement, displayTypeName } = {}) => {
			const stack = [];
			const namedOperand = (kind, operand) => {
				const name = displayTypeName?.(operand, (stack.length + 1) * 2);
				const raw = `${kind}:${String(operand.value)}`;
				return name === undefined || name === null ? raw : `${raw} (${name})`;
			};
			let cursor = offset;
			let nominalGenericType = null;
			let pinned = false;
			for (;;) {
				let value;
				const kind = blob[cursor];
				if (kind === undefined) return malformedSignature("truncated type signature", cursor);
				onElement?.(kind);
				if (kind === 65) {
					const signature = stack.at(-1);
					if (signature?.kind !== "list" || !signature.signatureItems) throw managedFailure("unsupported-signature", "signature", "unsupported element type 0x41", cursor);
					if (!signature.vararg) throw managedFailure("unsupported-signature", "signature", "unsupported element type 0x41", cursor);
					if (signature.sentinelSeen || signature.remaining === 0) return malformedSignature("VARARG function pointer has an invalid sentinel position", cursor);
					signature.sentinelSeen = true;
					cursor += 1;
					if (blob[cursor] === undefined || blob[cursor] === 65) return malformedSignature("VARARG function pointer has adjacent sentinels", cursor);
					continue;
				}
				const positions = POSITION_ELEMENTS.get(kind);
				if (positions !== undefined && !positions.includes(currentPosition(stack, base))) return malformedSignature(`element type 0x${kind.toString(16)} is not valid in a ${currentPosition(stack, base)} position`, cursor);
				if (kind === 69) {
					if (base !== "local") throw managedFailure("unsupported-signature", "signature", "unsupported element type 0x45", cursor);
					if (pinned || stack.some(({ kind: frameKind }) => frameKind !== "modifiers")) return malformedSignature("PINNED is not valid in this type position", cursor);
					pinned = true;
					cursor += 1;
					continue;
				}
				const named = ELEMENT_TYPES.get(kind);
				if (named !== undefined) {
					value = named;
					cursor += 1;
				} else if (kind === 15 || kind === 16 || kind === 29) {
					const suffix = kind === 15 ? "*" : kind === 16 ? "&" : "[]";
					stack.push({
						kind: "suffix",
						suffix
					});
					cursor += 1;
				} else if (kind === 31 || kind === 32) {
					if (pinned && currentPosition(stack, base) === "local") return malformedSignature("custom modifier follows the LocalVarSig PINNED constraint", cursor);
					const token = readTypeOperand(blob, cursor + 1, layout);
					operands?.push({
						offset: cursor + 1,
						...token
					});
					const modifier = namedOperand(kind === 31 ? "modreq" : "modopt", token);
					const top = stack.at(-1);
					if (top?.kind === "modifiers") top.modifiers.push(modifier);
					else stack.push({
						kind: "modifiers",
						modifiers: [modifier]
					});
					cursor = token.next;
				} else if (kind === 17 || kind === 18) {
					const token = readTypeOperand(blob, cursor + 1, layout);
					operands?.push({
						offset: cursor + 1,
						...token
					});
					value = namedOperand(kind === 17 ? "valuetype" : "class", token);
					cursor = token.next;
				} else if (kind === 30 || kind === 19) {
					const variable = readCompressed(blob, cursor + 1);
					value = `${kind === 30 ? "mvar" : "var"}:${String(variable.value)}`;
					cursor = variable.next;
				} else if (kind === 22) {
					if (pinned && currentPosition(stack, base) === "local") return malformedSignature("TYPEDBYREF cannot have a LocalVarSig PINNED constraint", cursor);
					value = "typedbyref";
					cursor += 1;
				} else if (kind === 20) {
					stack.push({ kind: "array" });
					cursor += 1;
				} else if (kind === 21) {
					const generic = blob[cursor + 1];
					if (generic !== 17 && generic !== 18) return malformedSignature("generic instantiation does not name a class or value type", cursor + 1);
					const token = readTypeOperand(blob, cursor + 2, layout, GENERIC_TYPE_DEFINITION_TABLES);
					if (cursor === offset && (token.coordinate.table === 1 || token.coordinate.table === 2)) nominalGenericType = {
						table: token.coordinate.table,
						row: token.coordinate.row
					};
					operands?.push({
						offset: cursor + 2,
						...token
					});
					const argumentCount = readCompressed(blob, token.next);
					if (argumentCount.value === 0) return malformedSignature("generic instantiation has no type arguments", token.next);
					const head = namedOperand(generic === 17 ? "valuetype" : "class", token);
					stack.push({
						kind: "list",
						remaining: argumentCount.value,
						items: [],
						signatureItems: false,
						render: (items) => `${head}<${items.join(",")}>`
					});
					cursor = argumentCount.next;
				} else if (kind === 27) {
					const header = readMethodSignatureHeader(blob, cursor + 1, "function-pointer");
					const convention = callingConvention(header.first);
					const head = header.genericParameterCount === null ? convention : `${convention};${String(header.genericParameterCount)}`;
					stack.push({
						kind: "list",
						remaining: header.parameterCount + 1,
						items: [],
						signatureItems: true,
						vararg: (header.first & 15) === 5,
						sentinelSeen: false,
						render: ([returnType, ...parameters]) => `fnptr[${head}](${parameters.join(",")})->${returnType ?? ""}`
					});
					cursor = header.next;
				} else {
					throw managedFailure("unsupported-signature", "signature", `unsupported element type 0x${kind.toString(16)}`, cursor);
				}
				while (value !== undefined) {
					const top = stack.pop();
					if (top === undefined) return {
						value,
						next: cursor,
						nominalGenericType
					};
					if (top.kind === "suffix") value += top.suffix;
					else if (top.kind === "modifiers") value = `${value} ${top.modifiers.join(" ")}`;
					else if (top.kind === "array") {
						const shape = arrayShape(blob, cursor);
						value += shape.value;
						cursor = shape.next;
					} else {
						top.items.push(value);
						top.remaining -= 1;
						if (top.remaining === 0) value = top.render(top.items);
						else {
							value = undefined;
							stack.push(top);
						}
					}
				}
			}
		};
		signatureDecodeIssue = (cause) => {
			if (cause instanceof ManagedReaderFailure && (cause.issue.code === "invalid-blob" || cause.issue.code === "invalid-row" || cause.issue.code === "unsupported-signature")) return cause.issue;
			throw cause;
		};
		artifactSignatureIssue = (issue, scope, blobOffset) => ({
			...issue,
			scope,
			offset: issue.offset === null ? blobOffset : blobOffset + issue.offset
		});
		readLocalSignatureFacts = (layout, blob, { scope, blobOffset }, budget) => {
			budget.admitTransient(blob.length * 256, blobOffset);
			try {
				if (blob[0] !== 7) malformedSignature("StandAloneSig row does not contain a LocalVarSig", 0);
				const count = readCompressed(blob, 1);
				if (count.value === 0 || count.value > 65534) malformedSignature(`LocalVarSig local count ${String(count.value)} is outside the ECMA-335 range`, 1);
				let cursor = count.next;
				let contextDependent = false;
				for (let index = 0; index < count.value; index += 1) {
					const local = readTypeSignature(blob, cursor, "local", {
						layout,
						onElement: (kind) => {
							if ([
								17,
								18,
								19,
								21,
								30,
								31,
								32
							].includes(kind)) contextDependent = true;
						}
					});
					cursor = local.next;
				}
				if (cursor !== blob.length) malformedSignature("Trailing LocalVarSig data", cursor);
				return ok({
					raw_sha256: sha256Hex(blob),
					has_context_dependent_types: contextDependent
				});
			} catch (cause) {
				return err(artifactSignatureIssue(signatureDecodeIssue(cause), scope, blobOffset));
			}
		};
		CALLING_CONVENTION_NAMES = new Map([
			[0, "default"],
			[1, "c"],
			[2, "stdcall"],
			[3, "thiscall"],
			[4, "fastcall"],
			[5, "vararg"],
			[6, "field"],
			[9, "unmanaged"]
		]);
		callingConvention = (value) => {
			const base = value & 15;
			const flags = [
				(value & 32) === 0 ? null : "has-this",
				(value & 64) === 0 ? null : "explicit-this",
				(value & 16) === 0 ? null : "generic"
			].filter((flag) => flag !== null);
			const name = CALLING_CONVENTION_NAMES.get(base) ?? `unknown:${String(base)}`;
			return flags.length === 0 ? name : `${name} ${flags.join(" ")}`;
		};
		specSignatureFacts = (layout, blob, owner, typeName) => {
			const budget = managedDecodeBudget(layout);
			return budget.withTransientScope(() => {
				budget.admitTransient(blob.length * 256, owner.offset);
				try {
					let cursor = 0;
					let count = 1;
					if (owner.form === "instantiation") {
						if (blob[0] !== 10) malformedSignature("MethodSpec instantiation is not GENERICINST", 0);
						const header = readCompressed(blob, 1);
						if (header.value === 0) malformedSignature("MethodSpec instantiation has no type arguments", 1);
						count = header.value;
						cursor = header.next;
					}
					const types = [];
					const operands = [];
					let nominalGenericType = null;
					for (let index = 0; index < count; index += 1) {
						const type = readTypeSignature(blob, cursor, "type", {
							layout,
							operands
						});
						types.push(type.value);
						if (owner.form === "type") nominalGenericType = type.nominalGenericType;
						cursor = type.next;
					}
					if (cursor !== blob.length) malformedSignature("Trailing signature data", cursor);
					return {
						types,
						resolvedSha256: typeName === undefined ? null : resolvedSha256(blob, operands, typeName),
						nominalGenericType
					};
				} catch (cause) {
					const issue = signatureDecodeIssue(cause);
					throw managedFailure(issue.code, owner.scope, issue.detail, owner.offset);
				}
			});
		};
		decodeSignature = (blob, layout, operands = [], issueSink, scope = "signature", displayTypeName) => {
			const readType = (offset, position) => readTypeSignature(blob, offset, position, {
				operands,
				displayTypeName,
				...layout === undefined ? {} : { layout }
			});
			let kind = "unknown";
			try {
				if (blob.length === 0) throw managedFailure("invalid-blob", "signature", "empty signature", 0);
				const first = blob[0] ?? 0;
				if (first === 6) {
					kind = "field";
					const fieldType = readType(1, "field");
					return {
						kind: "field",
						parse_status: fieldType.next === blob.length ? "decoded" : "partial",
						calling_convention: callingConvention(first),
						generic_parameter_count: null,
						parameter_count: null,
						return_type: null,
						parameter_types: [],
						field_type: fieldType.value,
						issue: fieldType.next === blob.length ? null : "Trailing signature data"
					};
				}
				const header = readMethodSignatureHeader(blob, 0, "member");
				kind = "method";
				const returnType = readType(header.next, "return");
				let offset = returnType.next;
				const parameters = [];
				let sentinelSeen = false;
				for (let index = 0; index < header.parameterCount; index += 1) {
					if (blob[offset] === 65 && (first & 15) === 5) {
						if (sentinelSeen) malformedSignature("VARARG signature has an invalid sentinel position", offset);
						sentinelSeen = true;
						offset += 1;
						if (blob[offset] === undefined || blob[offset] === 65) malformedSignature("VARARG signature has adjacent sentinels", offset);
					}
					const parameter = readType(offset, "parameter");
					parameters.push(parameter.value);
					offset = parameter.next;
				}
				return {
					kind: "method",
					parse_status: offset === blob.length ? "decoded" : "partial",
					calling_convention: callingConvention(first),
					generic_parameter_count: header.genericParameterCount,
					parameter_count: header.parameterCount,
					return_type: returnType.value,
					parameter_types: parameters,
					field_type: null,
					issue: offset === blob.length ? null : "Trailing signature data"
				};
			} catch (cause) {
				const issue = signatureDecodeIssue(cause);
				if (issue.code === "invalid-row") issueSink?.({
					...issue,
					scope
				});
				return {
					kind: issue.code === "invalid-row" ? kind : "unknown",
					parse_status: issue.code === "unsupported-signature" ? "unsupported" : "malformed",
					calling_convention: null,
					generic_parameter_count: null,
					parameter_count: null,
					return_type: null,
					parameter_types: [],
					field_type: null,
					issue: issue.detail
				};
			}
		};
		methodValueTypeParameters = (blob, layout) => {
			try {
				const header = readMethodSignatureHeader(blob, 0, "member");
				let offset = readTypeSignature(blob, header.next, "return", { layout }).next;
				const parameters = [];
				let sentinelSeen = false;
				for (let index = 0; index < header.parameterCount; index += 1) {
					if (blob[offset] === 65 && (header.first & 15) === 5) {
						if (sentinelSeen) malformedSignature("VARARG signature has an invalid sentinel position", offset);
						sentinelSeen = true;
						offset += 1;
						if (blob[offset] === undefined || blob[offset] === 65) malformedSignature("VARARG signature has adjacent sentinels", offset);
					}
					const operands = [];
					const kinds = [];
					const parameter = readTypeSignature(blob, offset, "parameter", {
						layout,
						operands,
						onElement: (kind) => kinds.push(kind)
					});
					const type = kinds.filter((kind) => kind !== 31 && kind !== 32);
					const operand = operands.at(-1);
					parameters.push(type.length === 1 && type[0] === 17 && operand !== undefined ? {
						value: operand.value,
						coordinate: operand.coordinate
					} : null);
					offset = parameter.next;
				}
				if (offset !== blob.length) malformedSignature("Trailing signature data", offset);
				return ok(parameters);
			} catch (cause) {
				return err(signatureDecodeIssue(cause));
			}
		};
		methodGenericArity = (layout, blob) => {
			const budget = managedDecodeBudget(layout);
			return budget.withTransientScope(() => {
				budget.admitTransient(blob.length * 256, metadataBlobOffset(layout));
				return signatureGenericArity(decodeSignature(blob));
			});
		};
		signatureGenericArity = (decoded) => decoded.kind === "method" && decoded.parse_status === "decoded" ? decoded.generic_parameter_count ?? 0 : null;
		OPERAND_MARKER = Buffer.from([255]);
		resolvedSha256 = (blob, operands, typeName) => {
			const hash = createHash("sha256");
			let copied = 0;
			for (const operand of operands) {
				const name = typeName(operand);
				if (name === null) return null;
				hash.update(blob.subarray(copied, operand.offset));
				hash.update(OPERAND_MARKER);
				hash.update(name);
				copied = operand.next;
			}
			hash.update(blob.subarray(copied));
			return hash.digest("hex");
		};
		projectSignature = (blob, rawSha256, typeName, decoded, operands) => {
			return {
				raw_length: blob.length,
				raw_sha256: rawSha256 ?? sha256Hex(blob),
				resolved_sha256: decoded.kind === "unknown" || decoded.parse_status === "malformed" ? null : resolvedSha256(blob, operands, typeName),
				...decoded
			};
		};
		metadataSignature = (blob, { rawSha256, typeName, layout, issues, scope, blobOffset, expectedKind, displayTypeName }) => {
			const operands = [];
			let decoded = decodeSignature(blob, layout, operands, (issue) => issues.push(artifactSignatureIssue(issue, scope, blobOffset)), scope, displayTypeName);
			if (expectedKind !== undefined && decoded.kind !== "unknown" && decoded.kind !== expectedKind) {
				const detail = `Expected ${expectedKind} signature; decoded ${decoded.kind}${decoded.issue === null ? "" : `: ${decoded.issue}`}`;
				issues.push({
					code: "invalid-blob",
					scope,
					offset: null,
					detail
				});
				decoded = {
					...decoded,
					parse_status: "malformed",
					issue: detail
				};
			}
			return projectSignature(blob, rawSha256, typeName, decoded, operands);
		};
	})))();
}

// dist/dotnet/ManagedMethodBodyReader.js
var EMPTY_CATCH_TOKENS, bodyStatus, requireMethodBodyBytes, readMethodBodyHeader, methodInstructions, methodBody, emptyMethodBody;
function init_ManagedMethodBodyReader() {
	return (init_ManagedMethodBodyReader = __esmMin((() => {
		init_parseFailure();
		init_binaryContainer();
		init_managedDecodeBudget();
		init_ManagedMemberInstructionDecoder();
		init_ManagedExceptionRegionValidation();
		init_managedMetadataHeaps();
		init_managedMemberInspectorCore();
		init_managedReaderFailure();
		init_sha256Hex();
		EMPTY_CATCH_TOKENS = new Map();
		bodyStatus = (decodedIssue, truncatedInstructions, exceptionRegions, localSigFailure) => {
			if (decodedIssue !== null || exceptionRegions?.status === "malformed" || localSigFailure === "malformed") return "malformed";
			if (truncatedInstructions > 0 || localSigFailure === "partial") return "partial";
			return "present";
		};
		requireMethodBodyBytes = (available, required) => {
			if (required > available) throw malformedInput("cil-method-body", "Method body leaves file-backed PE section data");
		};
		readMethodBodyHeader = (reader) => {
			const first = reader.u8(0);
			if ((first & 3) === 2) return {
				format: "tiny",
				size: 1,
				flags: 0,
				maxStack: 8,
				ilSize: first >> 2,
				localSig: 0
			};
			if ((first & 3) !== 3) throw unsupportedInput("cil-method-body", "Unsupported method body header");
			requireMethodBodyBytes(reader.bytes.length, 12);
			const flagsAndSize = reader.u16(0);
			const headerDwords = flagsAndSize >>> 12;
			if (headerDwords < 3) throw malformedInput("cil-method-body", "Fat method body header is smaller than 12 bytes");
			return {
				format: "fat",
				size: headerDwords * 4,
				flags: flagsAndSize & 4095,
				maxStack: reader.u16(2),
				ilSize: reader.u32(4),
				localSig: reader.u32(8)
			};
		};
		methodInstructions = (bytes, pe, rva, implementation, budget) => {
			const none = {
				instructions: [],
				il: Buffer.alloc(0),
				scanned: true
			};
			if (rva === 0 || implementation.codeType !== "il" || implementation.managedKind !== "managed" || implementation.pinvokeFlag || implementation.internalCall) return none;
			const { offset, available } = pe.rvaFileRange(rva, "method.body");
			const methodBytes = bytes.subarray(offset, offset + available);
			const header = readMethodBodyHeader(new BinaryReader(methodBytes, true, "cil-method-body"));
			requireMethodBodyBytes(available, header.size + header.ilSize);
			const il = methodBytes.subarray(header.size, header.size + header.ilSize);
			const ilOffset = offset + header.size;
			const decoded = decodeInstructions(il, (start) => budget.admitTransient(256, ilOffset + start));
			return {
				instructions: decoded.parsed,
				il,
				scanned: decoded.issue === null && decoded.truncated === 0
			};
		};
		methodBody = (bytes, pe, rva, context) => {
			const issues = [];
			if (rva === 0) return {
				body: emptyMethodBody(rva, "absent", null),
				tokenInstructions: [],
				catchTokens: EMPTY_CATCH_TOKENS,
				scanned: true,
				issues
			};
			const native = context.implementation.codeType !== "il" || context.implementation.managedKind !== "managed" || context.implementation.pinvokeFlag || context.implementation.internalCall;
			if (native) {
				const issue = "CIL decoding is unavailable for native, runtime, InternalCall, unmanaged, or P/Invoke implementations";
				return {
					body: emptyMethodBody(rva, "partial", issue),
					tokenInstructions: [],
					catchTokens: EMPTY_CATCH_TOKENS,
					scanned: true,
					issues
				};
			}
			try {
				const { offset, available: methodExtent } = pe.rvaFileRange(rva, "method.body");
				const methodBytes = bytes.subarray(offset, offset + methodExtent);
				const reader = new BinaryReader(methodBytes, true, "cil-method-body");
				const header = readMethodBodyHeader(reader);
				const bodySize = header.size + header.ilSize;
				requireMethodBodyBytes(methodExtent, bodySize);
				const ilOffset = offset + header.size;
				const il = methodBytes.subarray(header.size, bodySize);
				const decoded = decodeInstructions(il, (start, hasReference) => {
					context.budget.admitTransient(256, ilOffset + start);
					if (hasReference) context.budget.admitTransient(256, ilOffset + start);
				}, (token) => context.memberRefKinds.get(token));
				const opcodeCounts = {};
				for (const instruction of decoded.parsed) opcodeCounts[instruction.opcode] = (opcodeCounts[instruction.opcode] ?? 0) + 1;
				const anchors = decoded.parsed.map((instruction) => ({
					il_offset: instruction.offset,
					opcode: instruction.opcode,
					operand_kind: instruction.operandKind,
					operand: instruction.operand
				}));
				const normalized = Buffer.from(JSON.stringify(decoded.parsed.map(({ opcode, operandKind, operand }) => [
					opcode,
					operandKind,
					operand
				])), "utf8");
				const methodEnd = ilOffset + header.ilSize;
				const sectionOffset = Math.ceil(methodEnd / 4) * 4;
				const exceptionRegions = header.format === "fat" && (header.flags & 8) !== 0 ? validateExceptionRegionRanges(parseExceptionRegions(bytes, sectionOffset, offset + methodExtent, context.budget), header.ilSize, decoded.instructionStarts) : null;
				let localVarSignature = null;
				let localSigIssue = null;
				let localSigFailure = null;
				const localSignature = header.localSig === 0 ? null : metadataTokenFact(header.localSig);
				if (localSignature !== null) {
					const { table, row, token } = localSignature;
					const rows = context.metadataLayout.table(17)?.rowCount ?? 0;
					if (table !== 17 || row === 0 || row > rows) {
						localSigIssue = `LocalVarSigTok ${token} does not name an existing StandAloneSig row`;
						localSigFailure = "malformed";
						issues.push({
							code: "invalid-row",
							scope: `MethodDef:${context.methodToken}.body.local_var_sig_token`,
							offset: offset + 8,
							detail: localSigIssue
						});
					} else {
						const signatureScope = `metadata.StandAloneSig:${token}.signature`;
						try {
							const cursor = metadataRowCursor(bytes, context.metadataLayout, 17, row);
							const blob = readMetadataBlob(bytes, context.metadataLayout, cursor.readIndex(context.metadataLayout.blobIndexSize));
							const signatureFacts = readLocalSignatureFacts(context.metadataLayout, blob, {
								scope: signatureScope,
								blobOffset: blob.byteOffset - bytes.byteOffset
							}, context.budget);
							if (signatureFacts.ok) localVarSignature = signatureFacts.value;
							else {
								const signatureIssue = signatureFacts.error;
								localSigIssue = signatureIssue.detail;
								localSigFailure = signatureIssue.code === "unsupported-signature" ? "partial" : "malformed";
								issues.push(signatureIssue);
							}
						} catch (cause) {
							if (cause instanceof ManagedReaderFailure && cause.issue.code === "resource-limit") throw cause;
							if (!(cause instanceof ManagedReaderFailure)) throw cause;
							localSigIssue = cause.issue.detail;
							if (cause instanceof ManagedHeapAmbiguityFailure) localSigFailure = "partial";
							else {
								localSigFailure = "malformed";
								issues.push({
									...cause.issue,
									scope: signatureScope
								});
							}
						}
					}
				}
				const status = bodyStatus(decoded.issue, decoded.truncated, exceptionRegions, localSigFailure);
				const bodyIssues = [
					decoded.issue,
					exceptionRegions?.status === "malformed" ? exceptionRegions.issue : null,
					localSigIssue,
					decoded.truncated > 0 ? "Instruction decoding stopped before the end of the method body" : null
				].filter((issue) => issue !== null);
				const body = {
					status,
					header_format: header.format,
					rva,
					file_offset: offset,
					max_stack: header.maxStack,
					init_locals: (header.flags & 16) !== 0,
					local_var_sig_token: localSignature?.token ?? null,
					local_var_signature: localVarSignature,
					il_size: header.ilSize,
					il_sha256: sha256Hex(il),
					normalized_il_sha256: status === "present" ? sha256Hex(normalized) : null,
					instruction_count: decoded.count,
					decoded_instruction_count: decoded.parsed.length,
					truncated_instructions: decoded.truncated,
					opcode_counts: opcodeCounts,
					anchors,
					exception_regions: exceptionRegions?.regions ?? [],
					issue: bodyIssues.length > 0 ? bodyIssues.join("; ") : null
				};
				const admittedBody = admitManagedProjection(body, context.budget);
				const tokenInstructions = [];
				for (const instruction of decoded.parsed) {
					if (!isParsedTokenInstruction(instruction)) continue;
					context.budget.reserve(256 + (tokenInstructions.length === 0 ? 64 : 0), ilOffset + instruction.offset);
					tokenInstructions.push(instruction);
				}
				const catchTokens = exceptionRegions?.catchTokens.size ? exceptionRegions.catchTokens : EMPTY_CATCH_TOKENS;
				if (catchTokens.size > 0) context.budget.reserve(64 + catchTokens.size * 256, sectionOffset);
				return {
					body: admittedBody,
					tokenInstructions,
					catchTokens,
					scanned: decoded.issue === null && decoded.truncated === 0,
					issues
				};
			} catch (cause) {
				if (cause instanceof ManagedReaderFailure && cause.issue.code === "resource-limit") throw cause;
				if (!(cause instanceof ManagedReaderFailure) && parseFailureFromCause(cause) === undefined) throw cause;
				return {
					body: emptyMethodBody(rva, "malformed", cause instanceof Error ? cause.message : "Method body parse failed"),
					tokenInstructions: [],
					catchTokens: EMPTY_CATCH_TOKENS,
					scanned: false,
					issues
				};
			} finally {
				context.budget.releaseTransient();
			}
		};
		emptyMethodBody = (rva, status, issue) => ({
			status,
			header_format: status === "absent" ? "none" : "unknown",
			rva,
			file_offset: null,
			max_stack: null,
			init_locals: null,
			local_var_sig_token: null,
			local_var_signature: null,
			il_size: 0,
			il_sha256: null,
			normalized_il_sha256: null,
			instruction_count: 0,
			decoded_instruction_count: 0,
			truncated_instructions: 0,
			opcode_counts: {},
			anchors: [],
			exception_regions: [],
			issue
		});
	})))();
}

// dist/dotnet/ManagedMethodDefinitionRows.js
var METHOD_CODE_TYPES, readMethodDefinitionRow, readMethodDefinitionName;
function init_ManagedMethodDefinitionRows() {
	return (init_ManagedMethodDefinitionRows = __esmMin((() => {
		init_managedMetadataHeaps();
		METHOD_CODE_TYPES = [
			"il",
			"native",
			"optil",
			"runtime"
		];
		readMethodDefinitionRow = (bytes, layout, row) => {
			const cursor = metadataRowCursor(bytes, layout, 6, row);
			const rva = cursor.u32();
			const implFlags = cursor.u16();
			const flags = cursor.u16();
			return {
				token: metadataToken(6, row),
				rowOffset: cursor.start,
				rva,
				implFlags,
				flags,
				nameOffset: cursor.offset,
				nameIndex: cursor.readIndex(layout.stringIndexSize),
				signatureIndex: cursor.readIndex(layout.blobIndexSize),
				implementation: {
					codeType: METHOD_CODE_TYPES[implFlags & 3],
					managedKind: (implFlags & 4) === 0 ? "managed" : "unmanaged",
					pinvokeFlag: (flags & 8192) !== 0,
					internalCall: (implFlags & 4096) !== 0
				}
			};
		};
		readMethodDefinitionName = (bytes, layout, definition) => readRequiredMetadataName(bytes, layout, "MethodDef", definition.token, definition);
	})))();
}

export { fullName, init_ManagedMethodBodyReader, init_ManagedMethodDefinitionRows, init_managedMemberInspectorCore, init_managedPeReader, init_managedTypeMemberLists, managedCli32BitRequirement, managedCliIsMixedClrNative, memberTargetIdentity, metadataSignature, methodBody, methodGenericArity, methodInstructions, methodValueTypeParameters, parseTypes, readManagedPeLayout, readMethodDefinitionName, readMethodDefinitionRow, readTypeDefinitions, readTypeMemberListFacts, signatureGenericArity, specSignatureFacts };
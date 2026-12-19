import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { BinaryReader, init_binaryContainer } from "./zstandardFrameWire-n8duz34s.js";
import { err, init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { classifyFatContainerEvidence, fatSliceOverlapReason, findOverlappingFatSlices, init_machoContainer, inspectFatSliceRange, machoFailure, readFatContainerHeader, readMachoHeaderPrefixFacts, validateFatSliceIdentity } from "./machoLoadCommands-CciK3DUn.js";
import { init_byteSource, readByteSourceSlice } from "./byteSource-Bciemk2O.js";

// dist/domain/apple/machoImageSelection.js
var targetFailure, unparsedHeaderFailure, sliceFailure, readUniversalMachoImage, readUniversalMachoSlice, readUniversalMachoImageFromReader, validateUniversalMachoSliceFromReader;
function init_machoImageSelection() {
	return (init_machoImageSelection = __esmMin((() => {
		init_result();
		init_binaryContainer();
		init_machoContainer();
		init_byteSource();
		targetFailure = (failure) => ({
			kind: "target",
			message: failure.detail,
			failure
		});
		unparsedHeaderFailure = (fat) => {
			if (fat.state === "malformed") return targetFailure(machoFailure.malformed(fat.reason));
			if (fat.state === "needs-data") return targetFailure(machoFailure.changed("Universal Mach-O header read came up short of the measured file"));
			return targetFailure(machoFailure.truncated(fat.reason, { extent: fat.extent }));
		};
		sliceFailure = (slice, containerSize, tableEnd, prefix) => {
			const range = inspectFatSliceRange(slice, containerSize, tableEnd);
			if (range !== null) return targetFailure(range);
			if (prefix.identity === null) return targetFailure(machoFailure.truncated(`FAT architecture ${slice.index} has a truncated Mach-O identity`, { offset: slice.offset }));
			const mismatch = validateFatSliceIdentity(slice, prefix.identity);
			return mismatch === null ? null : targetFailure(machoFailure.malformed(mismatch, { offset: slice.offset }));
		};
		readUniversalMachoImage = (bytes) => {
			const fat = readFatContainerHeader(bytes, bytes.byteLength);
			if (fat.state === "not-fat") return ok(null);
			if (fat.state !== "parsed") return err(unparsedHeaderFailure(fat));
			const identity = classifyFatContainerEvidence(fat, bytes);
			if (identity.state === "failed") return err(targetFailure(identity.failure));
			if (identity.state !== "mach-o") return ok(null);
			const overlap = findOverlappingFatSlices(fat.slices);
			return overlap === null ? ok(fat) : err(targetFailure(machoFailure.malformed(fatSliceOverlapReason(overlap))));
		};
		readUniversalMachoSlice = (bytes, header, slice) => {
			const image = bytes.subarray(slice.offset, slice.offset + slice.size);
			const failure = sliceFailure(slice, bytes.length, header.tableEnd, readMachoHeaderPrefixFacts(image));
			return failure === null ? ok(image) : err(failure);
		};
		readUniversalMachoImageFromReader = async (source) => {
			const initial = await readByteSourceSlice(source, 0, Math.min(4096, source.size));
			let fat = readFatContainerHeader(initial, source.size);
			if (fat.state === "not-fat") return ok(null);
			let tableBytes = initial;
			if (fat.state === "needs-data" && initial.length < source.size) {
				if (initial.length >= 8) {
					const headerReader = new BinaryReader(initial, false, "macho");
					const magic = headerReader.u32(0);
					const count = headerReader.u32(4);
					const entryBytes = magic === 0xcafebabf ? 32 : 20;
					const needed = Math.min(source.size, 8 + Math.min(count, 4096) * entryBytes);
					if (needed > initial.length) {
						tableBytes = await readByteSourceSlice(source, 0, needed);
						fat = readFatContainerHeader(tableBytes, source.size);
					}
				}
			}
			if (fat.state === "not-fat") return ok(null);
			if (fat.state !== "parsed") return err(unparsedHeaderFailure(fat));
			if (tableBytes.length < fat.tableEnd) tableBytes = await readByteSourceSlice(source, 0, fat.tableEnd);
			const sliceHeadersByOffset = new Map();
			for (const [index, slice] of fat.slices.entries()) {
				if (fat.rangeIssues[index] !== null || slice.size < 4) continue;
				if (sliceHeadersByOffset.has(slice.offset)) continue;
				const slicePrefix = await readByteSourceSlice(source, slice.offset, Math.min(16, slice.size));
				sliceHeadersByOffset.set(slice.offset, readMachoHeaderPrefixFacts(slicePrefix));
			}
			const identity = classifyFatContainerEvidence(fat, tableBytes, sliceHeadersByOffset);
			if (identity.state === "failed") return err(targetFailure(identity.failure));
			if (identity.state !== "mach-o") return ok(null);
			const overlap = findOverlappingFatSlices(fat.slices);
			return overlap === null ? ok({
				header: fat,
				tableBytes: tableBytes.subarray(0, fat.tableEnd)
			}) : err(targetFailure(machoFailure.malformed(fatSliceOverlapReason(overlap))));
		};
		validateUniversalMachoSliceFromReader = async (source, header, slice) => {
			const prefix = await readByteSourceSlice(source, slice.offset, Math.min(16, slice.size));
			const failure = sliceFailure(slice, source.size, header.tableEnd, readMachoHeaderPrefixFacts(prefix));
			return failure === null ? ok(undefined) : err(failure);
		};
	})))();
}

export { init_machoImageSelection, readUniversalMachoImage, readUniversalMachoImageFromReader, readUniversalMachoSlice, validateUniversalMachoSliceFromReader };
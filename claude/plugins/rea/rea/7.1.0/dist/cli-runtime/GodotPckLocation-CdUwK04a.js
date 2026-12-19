import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { init_internalInvariant, invariantViolation } from "./budget-Bg4JEgzH.js";
import { ArtifactReaderFailure, assertArtifactReadActive, init_ArtifactFileOperation, init_ArtifactReader, init_resources, malformedArtifact, truncatedArtifact } from "./resources-CmWz46OY.js";
import { hasGodotPckHeader, init_godotPckFormat, readGodotPckTrailerFacts } from "./unityfsFormat-C5HpjXbM.js";

// dist/artifacts/ArtifactFileRange.js
var assertArtifactFileRange, readArtifactFileBytes, createExactArtifactRead, createBoundedArtifactRead;
function init_ArtifactFileRange() {
	return (init_ArtifactFileRange = __esmMin((() => {
		init_resources();
		init_internalInvariant();
		assertArtifactFileRange = (format, position, length, end) => {
			if (!Number.isSafeInteger(end) || end < 0) throw invariantViolation(`Artifact source end is not a byte count: ${String(end)}`);
			if (!Number.isSafeInteger(position) || !Number.isSafeInteger(length) || length < 0 || position < 0) throw malformedArtifact(format, `Artifact read range is not a byte range: ${String(position)}+${String(length)}`);
			if (length > end - position) throw truncatedArtifact(format, "Artifact read exceeds its source range", {
				offset: position,
				availableBytes: Math.max(0, end - position),
				requiredBytes: length
			});
		};
		readArtifactFileBytes = async (format, handle, position, length, end, signal) => {
			assertArtifactFileRange(format, position, length, end);
			const buffer = Buffer.alloc(length);
			let consumed = 0;
			while (consumed < length) {
				assertArtifactReadActive(signal);
				const { bytesRead } = await handle.read(buffer, consumed, length - consumed, position + consumed);
				assertArtifactReadActive(signal);
				if (bytesRead === 0) throw new ArtifactReaderFailure("integrity", "Artifact source ended before its admitted extent", { integrityCheck: "read-coverage" });
				consumed += bytesRead;
			}
			return buffer;
		};
		createExactArtifactRead = (format, handle, end, signal) => (offset, length) => readArtifactFileBytes(format, handle, offset, length, end, signal);
		createBoundedArtifactRead = (format, handle, end, signal) => (offset, length) => offset >= end ? Promise.resolve(Buffer.alloc(0)) : readArtifactFileBytes(format, handle, offset, Math.min(length, end - offset), end, signal);
	})))();
}

// dist/artifacts/GodotPckLocation.js
var observeEmbeddedGodotPck, locateGodotPck;
function init_GodotPckLocation() {
	return (init_GodotPckLocation = __esmMin((() => {
		init_godotPckFormat();
		init_ArtifactFileRange();
		init_resources();
		observeEmbeddedGodotPck = async (size, headerBytes, read) => {
			const trailer = await read(size - 12, 12, size);
			const declaration = readGodotPckTrailerFacts(trailer, size);
			if (declaration.state === "absent") return declaration;
			const { start, end, packBytes } = declaration;
			if (start === null || packBytes < BigInt(headerBytes)) return {
				state: "invalid-extent",
				declaration
			};
			const header = await read(start, headerBytes, end);
			if (!hasGodotPckHeader(header)) return {
				state: "header-mismatch",
				declaration
			};
			return {
				state: "located",
				declaration,
				start,
				header
			};
		};
		locateGodotPck = async (handle, size, signal, prefix) => {
			assertArtifactReadActive(signal);
			if (!Number.isSafeInteger(size) || size < 4) return undefined;
			const magic = prefix !== undefined && prefix.length >= 4 ? Buffer.from(prefix.buffer, prefix.byteOffset, 4) : await readArtifactFileBytes("godot-pck", handle, 0, 4, size, signal);
			if (hasGodotPckHeader(magic)) return {
				start: 0,
				end: size,
				embedded: false
			};
			if (size < 12) return undefined;
			const observation = await observeEmbeddedGodotPck(size, 4, (offset, bytes, end) => readArtifactFileBytes("godot-pck", handle, offset, bytes, end, signal));
			if (observation.state !== "located") return undefined;
			return {
				start: observation.start,
				end: observation.declaration.end,
				embedded: true
			};
		};
	})))();
}

export { createBoundedArtifactRead, createExactArtifactRead, init_ArtifactFileRange, init_GodotPckLocation, locateGodotPck, observeEmbeddedGodotPck, readArtifactFileBytes };
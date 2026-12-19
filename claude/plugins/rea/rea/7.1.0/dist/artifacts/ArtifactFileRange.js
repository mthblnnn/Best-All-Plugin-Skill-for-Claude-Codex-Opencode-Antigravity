import { ArtifactReaderFailure, assertArtifactReadActive, malformedArtifact, truncatedArtifact, } from "../resources/index.js";
import { invariantViolation } from "../domain/internalInvariant.js";
/**
 * Validate a physical extent before callers apply independent capacity
 * limits. A structure `format` declares past `end` is a truncated target;
 * a range REA computed that is not a byte range at all is a REA defect.
 */
export const assertArtifactFileRange = (format, position, length, end) => {
    if (!Number.isSafeInteger(end) || end < 0)
        throw invariantViolation(`Artifact source end is not a byte count: ${String(end)}`);
    if (!Number.isSafeInteger(position) ||
        !Number.isSafeInteger(length) ||
        length < 0 ||
        position < 0)
        throw malformedArtifact(format, `Artifact read range is not a byte range: ${String(position)}+${String(length)}`);
    if (length > end - position)
        throw truncatedArtifact(format, "Artifact read exceeds its source range", {
            offset: position,
            availableBytes: Math.max(0, end - position),
            requiredBytes: length,
        });
};
/** Positional exact reads preserve short-read, cancellation and I/O semantics. */
export const readArtifactFileBytes = async (format, handle, position, length, end, signal) => {
    assertArtifactFileRange(format, position, length, end);
    const buffer = Buffer.alloc(length);
    let consumed = 0;
    while (consumed < length) {
        assertArtifactReadActive(signal);
        const { bytesRead } = await handle.read(buffer, consumed, length - consumed, position + consumed);
        assertArtifactReadActive(signal);
        // The range was checked against the measured end, so a short read means
        // the file changed underneath the read.
        if (bytesRead === 0)
            throw new ArtifactReaderFailure("integrity", "Artifact source ended before its admitted extent", { integrityCheck: "read-coverage" });
        consumed += bytesRead;
    }
    return buffer;
};
/** Bind preparation reads to the carrier's measured extent. */
export const createExactArtifactRead = (format, handle, end, signal) => (offset, length) => readArtifactFileBytes(format, handle, offset, length, end, signal);
/** Clip layout reads to the admitted extent, retaining exact-read integrity checks within it. */
export const createBoundedArtifactRead = (format, handle, end, signal) => (offset, length) => offset >= end
    ? Promise.resolve(Buffer.alloc(0))
    : readArtifactFileBytes(format, handle, offset, Math.min(length, end - offset), end, signal);

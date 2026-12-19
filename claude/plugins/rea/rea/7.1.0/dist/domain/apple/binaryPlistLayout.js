import { err, ok } from "../result.js";
/**
 * Preserve REA's source integer interpretation, including uint64
 * wrapping for unusual widths. Callers own byte-range and safe-number admission.
 */
export const readBinaryPlistUnsigned64 = (bytes, offset, width) => {
    let value = 0n;
    for (let index = 0; index < width; index += 1)
        value = BigInt.asUintN(64, (value << 8n) | BigInt(bytes[offset + index] ?? 0));
    return value;
};
/** Write the low bytes of an unsigned value into a fixed-width big-endian field. */
export const writeBinaryPlistUnsigned = (bytes, offset, width, value) => {
    let remaining = value;
    for (let byte = width - 1; byte >= 0; byte -= 1) {
        bytes[offset + byte] = Number(remaining & 0xffn);
        remaining >>= 8n;
    }
};
/** Observe declarations only; signature, bounds, capacities and reachability remain caller policy. */
export const readBinaryPlistLayout = (bytes) => {
    if (bytes.byteLength < 32)
        return err({ _tag: "InvalidBinaryPlistLayout", reason: "truncated" });
    const trailerOffset = bytes.byteLength - 32;
    const offsetWidth = bytes[trailerOffset + 6];
    const referenceWidth = bytes[trailerOffset + 7];
    const objectCount = readBinaryPlistUnsigned64(bytes, trailerOffset + 8, 8);
    const offsetTable = readBinaryPlistUnsigned64(bytes, trailerOffset + 24, 8);
    const objectOffset = (object) => readBinaryPlistUnsigned64(bytes, Number(offsetTable) + object * offsetWidth, offsetWidth);
    return ok({
        trailerOffset,
        offsetWidth,
        referenceWidth,
        objectCount,
        topObject: readBinaryPlistUnsigned64(bytes, trailerOffset + 16, 8),
        offsetTable,
        objectOffset,
        *objectOffsets() {
            for (let object = 0; object < Number(objectCount); object += 1)
                yield objectOffset(object);
        },
    });
};

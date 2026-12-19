/** Whether the requested range is inside the buffer. */
export const rangeFits = (bytes, offset, length) => Number.isSafeInteger(offset) &&
    Number.isSafeInteger(length) &&
    offset >= 0 &&
    length >= 0 &&
    offset <= bytes.length - length;

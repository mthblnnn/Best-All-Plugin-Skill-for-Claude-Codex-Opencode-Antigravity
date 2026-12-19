import { t as __esmMin } from "./rolldown-runtime-zzpX9XMs.js";
import { r as init_unicodeCodePointOrder, t as compareUnicodeCodePoints } from "./unicodeCodePointOrder-DD5GzL1q.js";

// dist/domain/canonicalOrdering.js
var sameOrderedStrings, uniqueSorted, firstNonIncreasingIndex, firstDuplicateIndex, uniqueSortedBy, compareAsciiStrings, isSortedUniqueAscii;
function init_canonicalOrdering() {
	return (init_canonicalOrdering = __esmMin((() => {
		init_unicodeCodePointOrder();
		sameOrderedStrings = (left, right) => {
			if (left.length !== right.length) return false;
			for (let index = 0; index < left.length; index += 1) if (left[index] !== right[index]) return false;
			return true;
		};
		uniqueSorted = (values) => [...new Set(values)].sort(compareUnicodeCodePoints);
		firstNonIncreasingIndex = (values) => {
			for (let index = 1; index < values.length; index += 1) if (compareUnicodeCodePoints(values[index - 1] ?? "", values[index] ?? "") >= 0) return index;
			return undefined;
		};
		firstDuplicateIndex = (values) => {
			const seen = new Set();
			const index = values.findIndex((value) => {
				if (seen.has(value)) return true;
				seen.add(value);
				return false;
			});
			return index < 0 ? undefined : index;
		};
		uniqueSortedBy = (values, key, retain = "last") => {
			const byKey = new Map();
			for (const value of values) {
				const identity = key(value);
				if (retain === "last" || !byKey.has(identity)) byKey.set(identity, value);
			}
			return [...byKey].sort(([left], [right]) => compareUnicodeCodePoints(left, right)).map(([, value]) => value);
		};
		compareAsciiStrings = (left, right) => left < right ? -1 : left > right ? 1 : 0;
		isSortedUniqueAscii = (values) => values.every((value, index) => index === 0 || compareAsciiStrings(values[index - 1] ?? "", value) < 0);
	})))();
}

export { sameOrderedStrings as a, init_canonicalOrdering as i, firstDuplicateIndex as n, uniqueSorted as o, firstNonIncreasingIndex as r, uniqueSortedBy as s, compareAsciiStrings as t };
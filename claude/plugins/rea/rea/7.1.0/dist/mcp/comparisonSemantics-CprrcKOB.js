import { t as __esmMin } from "./rolldown-runtime-zzpX9XMs.js";
import { l as serializeCanonicalValue, s as init_canonicalDigest } from "./unicodeCodePointOrder-DD5GzL1q.js";

// dist/domain/comparisonSemantics.js
var absenceClaimable, canonicalJson, sameJsonValue;
function init_comparisonSemantics() {
	return (init_comparisonSemantics = __esmMin((() => {
		init_canonicalDigest();
		absenceClaimable = (coverage) => coverage.status === "complete" && coverage.truncated !== true && (coverage.omitted_count === undefined || coverage.omitted_count === 0);
		canonicalJson = (value, context = "Comparison") => {
			const encoded = serializeCanonicalValue(value);
			if (encoded === undefined) throw new TypeError(`${context} could not canonicalize data`);
			return encoded;
		};
		sameJsonValue = (left, right) => {
			const encoded = serializeCanonicalValue(left);
			return encoded !== undefined && encoded === serializeCanonicalValue(right);
		};
	})))();
}

export { sameJsonValue as i, canonicalJson as n, init_comparisonSemantics as r, absenceClaimable as t };
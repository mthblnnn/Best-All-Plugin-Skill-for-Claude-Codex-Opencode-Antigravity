import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { z } from "zod";
import { countValues, init_valueCounts } from "./valueCounts-BX1uiGHs.js";
import { compareAsciiStrings, init_canonicalOrdering } from "./canonicalOrdering-Crv6tZZm.js";

// dist/domain/analysisView/analysisViewCounts.js
var sortedCountEntries, namedCounts, namedCountRowsSchema;
function init_analysisViewCounts() {
	return (init_analysisViewCounts = __esmMin((() => {
		init_valueCounts();
		init_canonicalOrdering();
		sortedCountEntries = (counts) => [...counts].sort(([left], [right]) => left === right ? 0 : left === null ? -1 : right === null ? 1 : compareAsciiStrings(left, right));
		namedCounts = (names) => Array.from(countValues(names), ([name, count]) => ({
			name,
			count
		}));
		namedCountRowsSchema = (name, count) => z.array(z.strictObject({
			name,
			count
		}));
	})))();
}

export { init_analysisViewCounts, namedCountRowsSchema, namedCounts, sortedCountEntries };
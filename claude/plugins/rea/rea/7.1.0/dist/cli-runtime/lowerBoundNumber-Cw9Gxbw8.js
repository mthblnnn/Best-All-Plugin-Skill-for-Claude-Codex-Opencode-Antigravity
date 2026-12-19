import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";

// dist/kernel/lowerBoundNumber.js
var lowerBoundNumber;
function init_lowerBoundNumber() {
	return (init_lowerBoundNumber = __esmMin((() => {
		lowerBoundNumber = (values, target) => {
			let low = 0;
			let high = values.length;
			while (low < high) {
				const middle = low + Math.floor((high - low) / 2);
				if (values[middle] < target) low = middle + 1;
				else high = middle;
			}
			return low;
		};
	})))();
}

export { init_lowerBoundNumber, lowerBoundNumber };
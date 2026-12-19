import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";

// dist/domain/addToMapSet.js
var addToMapSet;
function init_addToMapSet() {
	return (init_addToMapSet = __esmMin((() => {
		addToMapSet = (map, key, value) => {
			const values = map.get(key);
			if (values === undefined) map.set(key, new Set([value]));
			else values.add(value);
		};
	})))();
}

export { addToMapSet, init_addToMapSet };
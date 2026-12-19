import { t as __esmMin } from "./rolldown-runtime-zzpX9XMs.js";
import { bt as isLowSurrogate, vt as init_hasUnpairedSurrogate, yt as isHighSurrogate } from "./appendToMapList-42ByKf7P.js";

// dist/domain/jsonStringByteLength.js
var jsonControlEscapeLength, jsonStringCharacterByteLength, jsonStringByteLength;
function init_jsonStringByteLength() {
	return (init_jsonStringByteLength = __esmMin((() => {
		init_hasUnpairedSurrogate();
		jsonControlEscapeLength = (unit) => unit === 8 || unit === 9 || unit === 10 || unit === 12 || unit === 13 ? 2 : 6;
		jsonStringCharacterByteLength = (value, index) => {
			const unit = value.charCodeAt(index);
			if (unit === 34 || unit === 92) return 2;
			if (unit < 32) return jsonControlEscapeLength(unit);
			if (unit < 128) return 1;
			if (unit < 2048) return 2;
			if (isHighSurrogate(unit)) return isLowSurrogate(value.charCodeAt(index + 1)) ? 4 : 6;
			return isLowSurrogate(unit) ? 6 : 3;
		};
		jsonStringByteLength = (value, budget = Number.POSITIVE_INFINITY) => {
			let index = 0;
			let bytes = 2;
			if (value.length >= 1024 && value.length + 2 <= budget) {
				const prefixEnd = /["\\\u0000-\u001f\ud800-\udfff]/.exec(value)?.index ?? value.length;
				const prefixBytes = Buffer.byteLength(prefixEnd === value.length ? value : value.slice(0, prefixEnd), "utf8");
				if (prefixBytes + 2 <= budget) {
					index = prefixEnd;
					bytes = prefixBytes + 2;
				}
			}
			for (; index < value.length && bytes <= budget; index++) {
				const charBytes = jsonStringCharacterByteLength(value, index);
				bytes += charBytes;
				if (charBytes === 4) index++;
			}
			return bytes;
		};
	})))();
}

// dist/domain/jsonValueByteLength.js
var rememberedByteLengths, rememberJsonValueByteLength, measureJsonValueBytes, jsonValueByteLength;
function init_jsonValueByteLength() {
	return (init_jsonValueByteLength = __esmMin((() => {
		init_jsonStringByteLength();
		rememberedByteLengths = new WeakMap();
		rememberJsonValueByteLength = (frozenRoot, bytes) => {
			rememberedByteLengths.set(frozenRoot, bytes);
		};
		measureJsonValueBytes = (value, budget) => {
			if (typeof value === "string") return jsonStringByteLength(value, budget);
			if (Array.isArray(value)) {
				let bytes = 2 + Math.max(0, value.length - 1);
				for (const child of value) {
					if (bytes > budget) break;
					bytes += measureJsonValueBytes(child, budget - bytes);
				}
				return bytes;
			}
			if (value !== null && typeof value === "object") {
				const keys = Object.keys(value);
				let bytes = 2 + Math.max(0, keys.length - 1);
				for (const key of keys) {
					if (bytes > budget) break;
					bytes += jsonStringByteLength(key, budget - bytes) + 1;
					if (bytes <= budget) bytes += measureJsonValueBytes(value[key], budget - bytes);
				}
				return bytes;
			}
			return typeof value === "number" && !Number.isFinite(value) ? 4 : String(value).length;
		};
		jsonValueByteLength = (value, budget = Number.POSITIVE_INFINITY) => (typeof value === "object" && value !== null ? rememberedByteLengths.get(value) : undefined) ?? measureJsonValueBytes(value, budget);
	})))();
}

export { jsonControlEscapeLength as a, init_jsonStringByteLength as i, jsonValueByteLength as n, jsonStringByteLength as o, rememberJsonValueByteLength as r, jsonStringCharacterByteLength as s, init_jsonValueByteLength as t };
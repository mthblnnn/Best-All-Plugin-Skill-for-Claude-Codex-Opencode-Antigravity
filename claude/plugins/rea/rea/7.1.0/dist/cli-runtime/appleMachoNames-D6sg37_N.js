import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { decodeUtf8PreservingBomOrNull, init_strictUtf8 } from "./budget-Bg4JEgzH.js";

// dist/domain/apple/appleMachoNames.js
var decodeMachoName, decodeMachoFixedName;
function init_appleMachoNames() {
	return (init_appleMachoNames = __esmMin((() => {
		init_strictUtf8();
		decodeMachoName = (bytes) => decodeUtf8PreservingBomOrNull(bytes) ?? { bytes_base64: bytes.toString("base64") };
		decodeMachoFixedName = (bytes) => {
			const nul = bytes.indexOf(0);
			return bytes.subarray(0, nul < 0 ? bytes.length : nul).toString("latin1");
		};
	})))();
}

export { decodeMachoFixedName, decodeMachoName, init_appleMachoNames };
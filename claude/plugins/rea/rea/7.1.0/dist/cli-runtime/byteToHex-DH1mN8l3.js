import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";

// dist/kernel/byteToHex.js
var byteToHex, hexBytes;
function init_byteToHex() {
	return (init_byteToHex = __esmMin((() => {
		byteToHex = (byte) => byte.toString(16).padStart(2, "0");
		hexBytes = (bytes) => Array.from(bytes, (byte) => byteToHex(byte)).join("");
	})))();
}

export { byteToHex, hexBytes, init_byteToHex };
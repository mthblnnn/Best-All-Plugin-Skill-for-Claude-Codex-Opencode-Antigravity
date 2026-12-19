import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { access } from "node:fs/promises";
import { init_reportedSystemCode, reportedSystemCode } from "./zstandardFrameWire-n8duz34s.js";

// dist/filesystem/pathExists.js
var pathExists;
function init_pathExists() {
	return (init_pathExists = __esmMin((() => {
		init_reportedSystemCode();
		pathExists = async (path) => {
			try {
				await access(path);
				return true;
			} catch (cause) {
				if (reportedSystemCode(cause) === "ENOENT") return false;
				throw cause;
			}
		};
	})))();
}

export { init_pathExists, pathExists };
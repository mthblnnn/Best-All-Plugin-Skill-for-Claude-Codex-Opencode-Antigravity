import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { HOST_PLATFORM, init_HostPlatform } from "./cliOutput-BndVLmI3.js";
import { lstat, realpath } from "node:fs/promises";
import { basename, dirname, join } from "node:path";
import { absoluteCallerPath, init_callerPath, init_reportedSystemCode, systemCodeFromError } from "./zstandardFrameWire-n8duz34s.js";
import { init_isMissingPathError, isMissingPathError } from "./isMissingPathError-_b42zm7r.js";

// dist/application/ClientConfigPath.js
var systemFileSystem, resolveClientConfigTransactionPath, resolveOwnedConfigSymlink, canonicalRegularConfigPath, isEnoentError;
function init_ClientConfigPath() {
	return (init_ClientConfigPath = __esmMin((() => {
		init_HostPlatform();
		init_reportedSystemCode();
		init_callerPath();
		init_isMissingPathError();
		systemFileSystem = {
			lstat,
			realpath
		};
		resolveClientConfigTransactionPath = async (requestedPath, fileSystem = systemFileSystem) => {
			let requestedStats;
			try {
				requestedStats = await fileSystem.lstat(requestedPath);
			} catch (cause) {
				if (!isEnoentError(cause)) return undefined;
			}
			if (requestedStats?.isSymbolicLink() === true) return resolveOwnedConfigSymlink(requestedPath, requestedStats, fileSystem);
			return canonicalRegularConfigPath(requestedPath, fileSystem);
		};
		resolveOwnedConfigSymlink = async (requestedPath, requestedStats, fileSystem) => {
			const currentUid = typeof process.getuid === "function" ? process.getuid() : undefined;
			if (currentUid === undefined || requestedStats.uid !== currentUid || fileSystem.realpath === undefined) return undefined;
			try {
				const canonicalPath = await fileSystem.realpath(requestedPath);
				const targetStats = await fileSystem.lstat(canonicalPath);
				return targetStats.isFile?.() === true && targetStats.uid === currentUid ? canonicalPath : undefined;
			} catch (cause) {
				void cause;
				return undefined;
			}
		};
		canonicalRegularConfigPath = async (requestedPath, fileSystem) => {
			if (fileSystem.realpath === undefined) return requestedPath;
			let ancestor = absoluteCallerPath(requestedPath);
			const directoryRequired = HOST_PLATFORM.platform !== "win32" && ancestor.endsWith("/");
			const missing = [];
			while (true) {
				try {
					const canonical = join(await fileSystem.realpath(ancestor), ...missing);
					return directoryRequired && !canonical.endsWith("/") ? `${canonical}/` : canonical;
				} catch (cause) {
					if (!isMissingPathError(cause) || dirname(ancestor) === ancestor) return requestedPath;
					if (basename(ancestor) === "..") return undefined;
					missing.unshift(basename(ancestor));
					ancestor = dirname(ancestor);
				}
			}
		};
		isEnoentError = (cause) => systemCodeFromError(cause) === "ENOENT";
	})))();
}

export { init_ClientConfigPath, isEnoentError, resolveClientConfigTransactionPath };
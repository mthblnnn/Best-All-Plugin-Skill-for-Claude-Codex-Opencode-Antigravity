import { t as __esmMin } from "./rolldown-runtime-zzpX9XMs.js";
import { a as init_analysisErrorBase, t as AnalysisError } from "./analysisErrorBase-N2KLuHo_.js";

// dist/domain/configurationErrors.js
var ConfigurationError, NO_TARGET_RECOVERY, NoBinaryOpenError, BinaryTargetError, readPermissionCode;
function init_configurationErrors() {
	return (init_configurationErrors = __esmMin((() => {
		init_analysisErrorBase();
		ConfigurationError = class extends AnalysisError {
			_tag = "ConfigurationError";
			settings;
			remediationAction;
			userMessage;
			constructor(message, options) {
				super(message, options);
				this.remediationAction = options?.remediationAction;
				this.userMessage = options?.userMessage;
				this.settings = (options?.settings ?? []).map((issue) => ({
					setting: issue.setting,
					constraint: issue.constraint,
					...issue.update_mode === undefined ? {} : { update_mode: issue.update_mode },
					...issue.pending_restart === undefined ? {} : { pending_restart: issue.pending_restart }
				}));
			}
		};
		NO_TARGET_RECOVERY = "No app is open. Ask the user which app to investigate, then call open_binary with its local path.";
		NoBinaryOpenError = class extends AnalysisError {
			_tag = "NoBinaryOpenError";
			/** Session admission's recovery, when it differs from the message. */
			remediationAction;
			constructor(remediationAction) {
				super(NO_TARGET_RECOVERY);
				this.remediationAction = remediationAction === "No app is open. Ask the user which app to investigate, then call open_binary with its local path." ? undefined : remediationAction;
			}
		};
		BinaryTargetError = class extends AnalysisError {
			path;
			reason;
			_tag = "BinaryTargetError";
			constraint;
			field;
			infoPlist;
			probedPaths;
			observedContent;
			remediationAction;
			/** The OS read-permission code of the cause, when the host denied access. */
			systemCode;
			constructor(path, reason, options) {
				super(`Cannot open artifact: ${reason}`, options);
				this.path = path;
				this.reason = reason;
				this.constraint = options?.constraint;
				this.field = options?.field;
				this.infoPlist = options?.infoPlist;
				this.probedPaths = options?.probedPaths;
				this.observedContent = options?.observedContent;
				this.remediationAction = options?.remediationAction;
				this.systemCode = readPermissionCode(options?.cause);
			}
		};
		readPermissionCode = (cause) => {
			const code = cause instanceof Error ? Reflect.get(cause, "code") : undefined;
			return code === "EACCES" || code === "EPERM" ? code : undefined;
		};
	})))();
}

export { init_configurationErrors as a, NoBinaryOpenError as i, ConfigurationError as n, NO_TARGET_RECOVERY as r, BinaryTargetError as t };
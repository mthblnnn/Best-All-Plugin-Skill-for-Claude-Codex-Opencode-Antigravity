import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { chmodSync, lstatSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { errorMessage, init_errorMessage } from "./cliOutput-BndVLmI3.js";
import { init_reportedSystemCode, reportedSystemCode } from "./zstandardFrameWire-n8duz34s.js";
import { err, init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { init_SetupRecoveryBackup, preserveCurrentRecoveryBackup } from "./SetupRecoveryBackup-DvSSKRGk.js";

// dist/application/ClientRegistrationBackup.js
var restrictExistingBackup, copyPrivateBackup, preservePrivateRecoveryBackup, writeClientRegistrationBackup;
function init_ClientRegistrationBackup() {
	return (init_ClientRegistrationBackup = __esmMin((() => {
		init_SetupRecoveryBackup();
		init_result();
		init_reportedSystemCode();
		init_errorMessage();
		restrictExistingBackup = (backupPath) => {
			let existing;
			try {
				existing = lstatSync(backupPath);
			} catch (cause) {
				if (reportedSystemCode(cause) === "ENOENT") return ok(undefined);
				return err({
					kind: "unreadable",
					path: backupPath,
					detail: `The existing client configuration backup could not be checked: ${errorMessage(cause)}`
				});
			}
			if (!existing.isFile()) return err({
				kind: "occupied",
				path: backupPath,
				detail: "The existing client configuration backup is not a regular file."
			});
			try {
				chmodSync(backupPath, 384);
			} catch (cause) {
				return err({
					kind: "unreadable",
					path: backupPath,
					detail: `The existing client configuration backup permissions could not be secured: ${errorMessage(cause)}`
				});
			}
			return ok(undefined);
		};
		copyPrivateBackup = async (sourcePath, backupPath) => {
			await writeFile(backupPath, await readFile(sourcePath), {
				flag: "wx",
				mode: 384
			});
		};
		preservePrivateRecoveryBackup = async (firstBackupPath, source, original, resources) => {
			const firstRestricted = restrictExistingBackup(firstBackupPath);
			if (!firstRestricted.ok) return firstRestricted;
			const preserved = await preserveCurrentRecoveryBackup(firstBackupPath, source, original, {
				copy: copyPrivateBackup,
				...resources === undefined ? {} : { resources }
			});
			if (!preserved.ok) return preserved;
			const selectedRestricted = restrictExistingBackup(preserved.value);
			if (!selectedRestricted.ok) return selectedRestricted;
			return ok(preserved.value);
		};
		writeClientRegistrationBackup = (settingsPath, settingsText) => preservePrivateRecoveryBackup(`${settingsPath}.rea.backup`, settingsPath, settingsText);
	})))();
}

export { init_ClientRegistrationBackup, preservePrivateRecoveryBackup, writeClientRegistrationBackup };
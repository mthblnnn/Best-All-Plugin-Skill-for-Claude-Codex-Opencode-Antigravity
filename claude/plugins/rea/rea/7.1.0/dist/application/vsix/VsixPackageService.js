import { inspectVsixPackageInputSchema, vsixPackageSchema, } from "../../domain/vsix/vsixPackage.js";
import { callerAnalysisParameters } from "../AnalysisInput.js";
import { observedFileEvidenceFor } from "../observedFileEvidence.js";
import * as inspection from "../ArtifactInspectionExecution.js";
const OPERATION = "inspect_vsix_package";
/** Shared caller validation, output parsing and Evidence provenance for CLI/MCP. */
export class VsixPackageService {
    provider;
    constructor(provider) {
        this.provider = provider;
    }
    close() {
        return this.provider.close();
    }
    inspect(rawInput, options) {
        const selectedParameters = callerAnalysisParameters(rawInput);
        return inspection.executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectVsixPackageInputSchema,
            outputSchema: vsixPackageSchema,
            provider: this.provider,
            invalidOutputMessage: "VS Code vsix provider returned malformed output or changed artifact identity.",
            validateReport: inspection.reportAtPath(validReport),
            buildEvidence: observedFileEvidenceFor(OPERATION, selectedParameters),
        }, rawInput, options);
    }
}
const validReport = (report, input) => {
    if (report.artifact.bytes > input.max_file_bytes ||
        report.coverage.entries > input.max_entries ||
        // VSIX manifest, extension manifest, default titles, and directory main manifest.
        report.coverage.examined_manifest_bytes > input.max_manifest_bytes * 4 ||
        (report.vsixmanifest?.bytes ?? 0) > input.max_manifest_bytes ||
        (report.package_json?.bytes ?? 0) > input.max_manifest_bytes ||
        report.interesting_members.some((member) => member.sha256 !== null &&
            member.bytes !== null &&
            member.bytes > input.max_member_bytes))
        return false;
    return report.coverage.entries === report.contents.length;
};

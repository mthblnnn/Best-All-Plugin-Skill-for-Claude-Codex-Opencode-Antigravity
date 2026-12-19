import { inspectNugetNupkgInputSchema, nugetNupkgSchema, } from "../../domain/nuget/nupkg.js";
import { callerAnalysisParameters } from "../AnalysisInput.js";
import { observedFileEvidenceFor } from "../observedFileEvidence.js";
import * as inspection from "../ArtifactInspectionExecution.js";
const OPERATION = "inspect_nuget_nupkg";
/** Shared caller validation, output parsing and Evidence provenance for CLI/MCP. */
export class NugetNupkgService {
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
            inputSchema: inspectNugetNupkgInputSchema,
            outputSchema: nugetNupkgSchema,
            provider: this.provider,
            invalidOutputMessage: "NuGet nupkg provider returned malformed output or changed artifact identity.",
            validateReport: inspection.reportAtPath(validReport),
            buildEvidence: observedFileEvidenceFor(OPERATION, selectedParameters),
        }, rawInput, options);
    }
}
const validReport = (report, input) => {
    if (report.artifact.bytes > input.max_file_bytes ||
        report.coverage.entries > input.max_entries ||
        report.coverage.examined_nuspec_bytes > input.max_nuspec_bytes ||
        (report.nuspec?.bytes ?? 0) > input.max_nuspec_bytes)
        return false;
    return report.coverage.entries === report.contents.length;
};

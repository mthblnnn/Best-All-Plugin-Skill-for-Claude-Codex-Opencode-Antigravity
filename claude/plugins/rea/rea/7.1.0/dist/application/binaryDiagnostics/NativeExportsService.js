import { inspectNativeExportsInputSchema, nativeExportsSchema, } from "../../domain/native/nativeExports.js";
import { executeArtifactInspection } from "../ArtifactInspectionExecution.js";
import { observedFileEvidence } from "../observedFileEvidence.js";
const OPERATION = "inspect_native_exports";
/** Shared caller validation, output parsing and Evidence provenance for CLI/MCP. */
export class NativeExportsService {
    provider;
    constructor(provider) {
        this.provider = provider;
    }
    close() {
        return this.provider.close?.() ?? Promise.resolve();
    }
    /** Read one explicitly selected PE or ELF image's export table. */
    inspect(rawInput, options) {
        return executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectNativeExportsInputSchema,
            outputSchema: nativeExportsSchema,
            provider: this.provider,
            invalidOutputMessage: "Native export reader returned malformed output or changed artifact identity.",
            validateReport: (report, parameters) => report.artifact.path === parameters.path,
            buildEvidence: (value, identity, parameters) => observedFileEvidence(value, identity, OPERATION, parameters, [], {
                format: value.format,
            }),
        }, rawInput, options);
    }
}

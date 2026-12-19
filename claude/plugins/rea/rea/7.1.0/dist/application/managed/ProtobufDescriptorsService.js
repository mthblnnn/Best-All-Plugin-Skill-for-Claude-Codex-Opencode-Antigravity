import { protobufDescriptorsSchema, recoverProtobufDescriptorsInputSchema, } from "../../domain/managed/protobufDescriptors.js";
import { observedFileEvidenceFor } from "../observedFileEvidence.js";
import { executeArtifactInspection } from "../ArtifactInspectionExecution.js";
const OPERATION = "recover_protobuf_descriptors";
/** Shared caller validation, output parsing and Evidence provenance for CLI and MCP. */
export class ProtobufDescriptorsService {
    provider;
    constructor(provider) {
        this.provider = provider;
    }
    close() {
        return this.provider.close();
    }
    inspect(rawInput, options) {
        return executeArtifactInspection({
            operation: OPERATION,
            inputSchema: recoverProtobufDescriptorsInputSchema,
            outputSchema: protobufDescriptorsSchema,
            provider: this.provider,
            invalidOutputMessage: "Protobuf descriptor provider returned malformed output or changed artifact identity.",
            validateReport: (report, parameters) => report.artifact.path === parameters.path &&
                report.descriptors
                    .filter(({ source }) => source === "assembly")
                    .reduce((total, { bytes }) => total + bytes, 0) <=
                    parameters.max_descriptor_bytes,
            buildEvidence: observedFileEvidenceFor(OPERATION),
        }, rawInput, options);
    }
}

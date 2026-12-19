import { metadataReportAnswersSelection, metadataReportSubjectFacts, } from "../../domain/apple/machoTargetSelection.js";
import { observedFileEvidence } from "../observedFileEvidence.js";
import { artifactRangeLocation } from "../binaryDiagnostics/artifactRange.js";
import { goBinarySchema, inspectGoBinaryInputSchema, } from "../../domain/go/goBinary.js";
import { executeMappedArtifactInspection } from "../ArtifactInspectionExecution.js";
const OPERATION = "inspect_go_binary";
/** Shared exact input validation and artifact-bound Evidence for CLI and MCP. */
export class GoBinaryService {
    provider;
    constructor(provider) {
        this.provider = provider;
    }
    close() {
        return this.provider.close();
    }
    /** Inspect one explicitly selected file without acquiring a binary session. */
    inspect(rawInput, options, retention) {
        return executeMappedArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectGoBinaryInputSchema,
            outputSchema: goBinarySchema,
            provider: this.provider,
            retainCompletedReport: true,
            invalidOutputMessage: "Go build-information reader returned malformed metadata or changed the selected artifact or slice identity.",
            toParameters: ({ detail: _detail, ...providerInput }) => providerInput,
            selectRetainedView: ({ detail }) => detail === "summary" ? { kind: "summary" } : undefined,
            validateReport: metadataReportAnswersSelection,
            buildEvidence: (value, identity, parameters) => {
                const offset = value.build_info?.header_offset;
                return observedFileEvidence(value, identity, OPERATION, parameters, offset === undefined
                    ? []
                    : [artifactRangeLocation({ offset, bytes: 32 })], metadataReportSubjectFacts(value));
            },
        }, rawInput, options, retention);
    }
}

import { fileOffsetRangeLocation } from "./binaryDiagnostics/artifactRange.js";
import { createEvidence, } from "../domain/evidence.js";
/** Bind a file inspection to its reported bytes and ordered source locations. */
export const observedFileEvidence = (report, provider, operation, parameters, additionalLocations = [], subject = {
    format: "file",
}) => createEvidence({
    ...subject,
    path: report.artifact.path,
    sha256: report.artifact.sha256,
}, provider, {
    operation,
    parameters,
    result: report,
    confidence: "observed",
    limitations: report.limitations,
    locations: [
        { kind: "artifact-path", path: report.artifact.path },
        ...additionalLocations,
    ],
});
/** Build observed file Evidence with the caller's selected parameters. */
export const observedFileEvidenceFor = (operation, selectParameters = (input) => input) => (report, provider, input) => observedFileEvidence(report, provider, operation, selectParameters(input));
/** Build observed Evidence for an inspection that covers the full file. */
export const observedWholeFileEvidenceFor = (operation, selectParameters) => (report, provider, input) => observedFileEvidence(report, provider, operation, selectParameters(input), [
    fileOffsetRangeLocation(0, report.artifact.bytes),
]);

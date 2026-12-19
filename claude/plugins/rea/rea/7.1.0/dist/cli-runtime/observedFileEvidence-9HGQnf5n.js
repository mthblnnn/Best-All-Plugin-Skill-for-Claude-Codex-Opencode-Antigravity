import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { createEvidence, init_evidence } from "./evidence-rvhIqNF9.js";
import { fileOffsetRangeLocation, init_artifactRange } from "./artifactRange-Iu5KsJIm.js";

// dist/application/observedFileEvidence.js
var observedFileEvidence, observedFileEvidenceFor, observedWholeFileEvidenceFor;
function init_observedFileEvidence() {
	return (init_observedFileEvidence = __esmMin((() => {
		init_artifactRange();
		init_evidence();
		observedFileEvidence = (report, provider, operation, parameters, additionalLocations = [], subject = { format: "file" }) => createEvidence({
			...subject,
			path: report.artifact.path,
			sha256: report.artifact.sha256
		}, provider, {
			operation,
			parameters,
			result: report,
			confidence: "observed",
			limitations: report.limitations,
			locations: [{
				kind: "artifact-path",
				path: report.artifact.path
			}, ...additionalLocations]
		});
		observedFileEvidenceFor = (operation, selectParameters = (input) => input) => (report, provider, input) => observedFileEvidence(report, provider, operation, selectParameters(input));
		observedWholeFileEvidenceFor = (operation, selectParameters) => (report, provider, input) => observedFileEvidence(report, provider, operation, selectParameters(input), [fileOffsetRangeLocation(0, report.artifact.bytes)]);
	})))();
}

export { init_observedFileEvidence, observedFileEvidence, observedFileEvidenceFor, observedWholeFileEvidenceFor };
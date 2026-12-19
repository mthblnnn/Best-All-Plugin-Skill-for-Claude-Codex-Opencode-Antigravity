import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { init_peMachine, peSubjectArchitecture } from "./peMachine-tT4VM6Mt.js";
import { init_observedFileEvidence, observedFileEvidence } from "./observedFileEvidence-9HGQnf5n.js";

// dist/application/binaryDiagnostics/observedPeEvidence.js
var observedPeEvidence;
function init_observedPeEvidence() {
	return (init_observedPeEvidence = __esmMin((() => {
		init_peMachine();
		init_observedFileEvidence();
		observedPeEvidence = (report, provider, operation, parameters, locations = []) => {
			const architecture = peSubjectArchitecture(report.machine, report.format);
			return observedFileEvidence(report, provider, operation, parameters, locations, {
				format: "pe",
				...architecture === undefined ? {} : { architecture }
			});
		};
	})))();
}

export { init_observedPeEvidence, observedPeEvidence };
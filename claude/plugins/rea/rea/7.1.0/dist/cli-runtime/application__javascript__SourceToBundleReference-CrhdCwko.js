import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { setImmediate } from "node:timers/promises";
import { EvidenceIntegrityError, analysisInputErrorFromIssues, cancelledBy, init_analysisErrorCore, init_evidenceErrors, init_inputIssueProjection, isAborted } from "./cliOutput-BndVLmI3.js";
import { err, init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { historicalSourceGraphCommitmentHolds, historicalSourceGraphStructureSchema, init_referenceSourceGraph } from "./referenceSourceGraph-DdjHXKc5.js";
import { init_JsonAuthenticationHeadroom, requireAuthenticationHeadroom } from "./EvidenceBundleFiles-CY4tZtA3.js";
import { init_JsonFiles, readJsonFileWithSource } from "./JsonFiles-L0ZJKSgs.js";

// dist/application/javascript/SourceToBundleReference.js
var resolveSourceToBundleReference;
function init_SourceToBundleReference() {
	return (init_SourceToBundleReference = __esmMin((() => {
		init_JsonAuthenticationHeadroom();
		init_referenceSourceGraph();
		init_evidenceErrors();
		init_analysisErrorCore();
		init_inputIssueProjection();
		init_result();
		init_JsonFiles();
		resolveSourceToBundleReference = async (reference, signal, resources, requestedPath) => {
			if (isAborted(signal)) return err(cancelledBy("compare_source_to_bundle", signal));
			if (!("kind" in reference)) return ok({ reference });
			const read = await readJsonFileWithSource(reference.path, signal, resources, "compare_source_to_bundle");
			if (!read.ok) return read;
			await setImmediate();
			if (isAborted(signal)) return err(cancelledBy("compare_source_to_bundle", signal));
			const headroom = requireAuthenticationHeadroom(read.value.data, {
				operation: "compare_source_to_bundle",
				path: read.value.path,
				description: "Insufficient heap headroom to authenticate the historical source graph"
			});
			if (!headroom.ok) return headroom;
			const parsed = historicalSourceGraphStructureSchema.safeParse(read.value.data);
			const commitmentHolds = parsed.success && historicalSourceGraphCommitmentHolds(parsed.data);
			await setImmediate();
			if (isAborted(signal)) return err(cancelledBy("compare_source_to_bundle", signal));
			if (!parsed.success) return err(analysisInputErrorFromIssues("compare_source_to_bundle", parsed.error.issues.map((issue) => ({
				...issue,
				path: ["reference", ...issue.path]
			})), { reference: read.value.data }, { cause: parsed.error }));
			if (!commitmentHolds) return err(new EvidenceIntegrityError(`Historical source graph ${read.value.path} does not match its root_sha256 commitment.`, { userMessage: "The selected historical source graph's entries do not match its root_sha256 commitment." }));
			return ok({
				reference: parsed.data,
				reference_source: {
					kind: "file",
					path: read.value.path,
					requested_path: requestedPath ?? reference.path
				}
			});
		};
	})))();
}

init_SourceToBundleReference();
export { resolveSourceToBundleReference };
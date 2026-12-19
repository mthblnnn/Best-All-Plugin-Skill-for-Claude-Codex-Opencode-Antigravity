import { t as __esmMin } from "./rolldown-runtime-zzpX9XMs.js";
import { setImmediate } from "node:timers/promises";
import { n as init_result, r as ok, t as err } from "./result-B3m9PsPi.js";
import { _ as init_analysisErrorCore, m as cancelledBy, v as isAborted } from "./analysisErrorCore-WEs19Qc0.js";
import { ht as EvidenceIntegrityError, vt as init_evidenceErrors } from "./unicodeCodePointOrder-DD5GzL1q.js";
import { r as init_inputIssueProjection, t as analysisInputErrorFromIssues } from "./inputIssueProjection-BoQfI_4u.js";
import { i as requireAuthenticationHeadroom, r as init_JsonAuthenticationHeadroom } from "./JsonAuthenticationHeadroom-CD3hwOx1.js";
import { r as readJsonFileWithSource, t as init_JsonFiles } from "./JsonFiles-DWC-6Nc2.js";
import { a as init_referenceSourceGraph, i as historicalSourceGraphStructureSchema, n as historicalSourceGraphCommitmentHolds } from "./referenceSourceGraph-NyMqmoOg.js";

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
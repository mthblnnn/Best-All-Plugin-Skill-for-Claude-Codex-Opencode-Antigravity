import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { init_targetIdentity, unknownTarget } from "./targetIdentity-DhOsZKU1.js";
import { createEvidence, evidenceSubjectInput, init_evidence } from "./evidence-rvhIqNF9.js";
import { ANDROID_APPLICATION_PROVIDER, APPLE_APPLICATION_PROVIDER, HARMONY_APPLICATION_PROVIDER, init_investigationProviders } from "./investigationProviders-BhSgOp9O.js";
import { init_EvidenceInputResolver, resolveEvidenceRequest } from "./EvidenceInputResolver-BuStrxR5.js";
import { applicationInventoryProjectionInputSchema, init_androidApplication, init_appleApplication, init_harmonyApplication, init_mobileApplicationGraphProjection, projectAndroidInventory, projectAppleInventory, projectHarmonyInventory, readApplicationInventoryProjection } from "./applicationToolContracts-N0w3JY7W.js";

// dist/application/InventoryProjectionEvidence.js
var createApplicationProjection, projectAndroidApplicationEvidence, projectAppleApplicationEvidence, projectHarmonyApplicationEvidence;
function init_InventoryProjectionEvidence() {
	return (init_InventoryProjectionEvidence = __esmMin((() => {
		init_targetIdentity();
		init_androidApplication();
		init_appleApplication();
		init_harmonyApplication();
		init_investigationProviders();
		init_EvidenceInputResolver();
		init_evidence();
		init_mobileApplicationGraphProjection();
		init_result();
		createApplicationProjection = (spec) => (rawInput, lookup, execution) => {
			const request = resolveEvidenceRequest(spec.operation, rawInput, applicationInventoryProjectionInputSchema, lookup, execution);
			if (!request.ok) return request;
			const source = readApplicationInventoryProjection(request.value.input, spec.operation);
			if (!source.ok) return source;
			const projected = spec.project(source.value);
			if (!projected.ok) return projected;
			const result = projected.value;
			const first = source.value.evidence[0];
			return ok({
				evidence: createEvidence(first === undefined ? unknownTarget("derived-from-linked-evidence") : evidenceSubjectInput(first.subject), spec.provider, {
					predicateType: spec.predicateType,
					operation: spec.operation,
					parameters: { inventory_evidence_ids: [...result.source_evidence_ids] },
					result,
					rawResult: null,
					confidence: "inferred",
					authority: "analyst-inference",
					environment: null,
					limitations: result.limitations,
					evidenceLinks: result.source_evidence_ids
				}),
				sources: source.value.evidence
			});
		};
		projectAndroidApplicationEvidence = createApplicationProjection({
			project: projectAndroidInventory,
			operation: "project_android_application_graph",
			predicateType: "rea.android-application-graph",
			provider: ANDROID_APPLICATION_PROVIDER
		});
		projectAppleApplicationEvidence = createApplicationProjection({
			project: projectAppleInventory,
			operation: "project_apple_application_graph",
			predicateType: "rea.apple-application-graph",
			provider: APPLE_APPLICATION_PROVIDER
		});
		projectHarmonyApplicationEvidence = createApplicationProjection({
			project: projectHarmonyInventory,
			operation: "project_harmony_application_graph",
			predicateType: "rea.harmony-application-graph",
			provider: HARMONY_APPLICATION_PROVIDER
		});
	})))();
}

init_InventoryProjectionEvidence();
export { projectAndroidApplicationEvidence, projectAppleApplicationEvidence, projectHarmonyApplicationEvidence };
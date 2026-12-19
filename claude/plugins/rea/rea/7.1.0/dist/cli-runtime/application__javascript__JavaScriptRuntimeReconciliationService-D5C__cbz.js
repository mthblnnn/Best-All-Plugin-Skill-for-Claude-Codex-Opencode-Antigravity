import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { resolve } from "node:path";
import { analysisInputErrorFromIssues, init_inputIssueProjection } from "./cliOutput-BndVLmI3.js";
import { err, init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { init_targetIdentity, unknownTarget } from "./targetIdentity-DhOsZKU1.js";
import { createEvidence, init_evidence } from "./evidence-rvhIqNF9.js";
import { JAVASCRIPT_RUNTIME_RECONCILIATION_PROVIDER, init_investigationProviders } from "./investigationProviders-BhSgOp9O.js";
import { init_EvidenceInputResolver, resolveEvidenceRequest } from "./EvidenceInputResolver-BuStrxR5.js";
import { inferredWorkflowObservation, init_InferredWorkflowObservation } from "./InferredWorkflowObservation-DD3N7-xm.js";
import { init_javascriptRuntimeReconciliationSchemas, runtimeReconciliationIdentitiesSchema } from "./javascriptRuntimeReconciliationSchemas-ldBJVJvy.js";
import { init_applicationWorkflowInputContracts, reconcileJavaScriptRuntimeRequestSchema } from "./javascriptRuntimeReconciliationExample-R7ofjCq8.js";
import { absolutePathStyle, init_javascriptRuntimeReconciliation, init_javascriptRuntimeStaticCandidates, readRuntimeReconciliationInput, reconcileJavaScriptRuntime } from "./javascriptRuntimeReconciliation-Dj-u91Jp.js";

// dist/application/javascript/JavaScriptRuntimeReconciliationEvidence.js
var createJavaScriptRuntimeReconciliationEvidence, parameters;
function init_JavaScriptRuntimeReconciliationEvidence() {
	return (init_JavaScriptRuntimeReconciliationEvidence = __esmMin((() => {
		init_InferredWorkflowObservation();
		init_targetIdentity();
		init_evidence();
		init_investigationProviders();
		createJavaScriptRuntimeReconciliationEvidence = (input, result) => createEvidence(unknownTarget("derived-from-linked-evidence"), JAVASCRIPT_RUNTIME_RECONCILIATION_PROVIDER, {
			predicateType: "rea.javascript-runtime-reconciliation",
			operation: "reconcile_javascript_runtime",
			parameters: parameters(input),
			...inferredWorkflowObservation(result),
			rawResult: null,
			environment: null
		}, { immutable: true });
		parameters = (input) => ({
			static_layers: input.static_layers.map((layer) => ({
				role: layer.role,
				evidence_id: layer.analysis.evidence_id,
				runtime_mappings: layer.runtime_mappings
			})),
			runtime_evidence_ids: input.runtime_observations.map(({ evidence_id: id }) => id)
		});
	})))();
}

// dist/application/javascript/JavaScriptRuntimeReconciliationService.js
var OPERATION, reconcileJavaScriptRuntimeEvidence, normalizeRuntimeMappingRoots;
function init_JavaScriptRuntimeReconciliationService() {
	return (init_JavaScriptRuntimeReconciliationService = __esmMin((() => {
		init_javascriptRuntimeStaticCandidates();
		init_EvidenceInputResolver();
		init_applicationWorkflowInputContracts();
		init_inputIssueProjection();
		init_javascriptRuntimeReconciliation();
		init_javascriptRuntimeReconciliationSchemas();
		init_result();
		init_JavaScriptRuntimeReconciliationEvidence();
		OPERATION = "reconcile_javascript_runtime";
		reconcileJavaScriptRuntimeEvidence = (rawInput, lookup, options = {}) => {
			const selected = resolveEvidenceRequest(OPERATION, rawInput, reconcileJavaScriptRuntimeRequestSchema, lookup, options);
			if (!selected.ok) return selected;
			const parsed = readRuntimeReconciliationInput(normalizeRuntimeMappingRoots(selected.value.input));
			if (!parsed.ok) return parsed;
			const identities = runtimeReconciliationIdentitiesSchema.safeParse({
				static_layers: parsed.value.layers.map(({ role, evidence }) => ({
					role,
					analysis: evidence
				})),
				runtime_observations: parsed.value.captures.map(({ evidence }) => evidence)
			});
			if (!identities.success) return err(analysisInputErrorFromIssues(OPERATION, identities.error.issues, rawInput));
			const result = reconcileJavaScriptRuntime(parsed.value);
			return ok({
				evidence: createJavaScriptRuntimeReconciliationEvidence(parsed.value.input, result),
				sources: [...parsed.value.layers.map(({ evidence }) => evidence), ...parsed.value.captures.map(({ evidence }) => evidence)]
			});
		};
		normalizeRuntimeMappingRoots = (input) => ({
			...input,
			static_layers: input.static_layers.map((layer) => ({
				...layer,
				runtime_mappings: layer.runtime_mappings.map((mapping) => mapping.kind === "file-root" ? {
					...mapping,
					root: absolutePathStyle(mapping.root) !== null ? mapping.root : resolve(mapping.root)
				} : mapping)
			}))
		});
	})))();
}

init_JavaScriptRuntimeReconciliationService();
export { reconcileJavaScriptRuntimeEvidence };
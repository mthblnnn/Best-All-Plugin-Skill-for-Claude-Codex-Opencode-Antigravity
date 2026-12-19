import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { init_nativeProcedureInput, nativeProcedureInputSchema } from "./toolOutputSchemaGroups-D8C2gJ-3.js";
import { init_functionDossier, parseFunctionDossier } from "./artifactExtractionSummarySchemas-CjNCioA8.js";
import { completeProviderEvidence, init_ProviderOperationExecution } from "./ProviderOperationExecution-CoEuWitF.js";
import { init_AnalysisInput, parseAnalysisInput } from "./AnalysisInput-DMhhSLy-.js";
import { carrySessionExecutionProvenance, completedOperationEvidence, init_SessionEvidenceReuse, init_recordEvidenceSources, recordEvidenceSources, withEvidenceSources } from "./recordEvidenceSources-C4R_sDjC.js";
import { EvidenceLedger, init_EvidenceLedger } from "./EvidenceLedger-DgZ6LlU6.js";

// dist/application/FunctionAnalysisEvidence.js
var executeFunctionAnalysisEvidence;
function init_FunctionAnalysisEvidence() {
	return (init_FunctionAnalysisEvidence = __esmMin((() => {
		init_SessionEvidenceReuse();
		init_AnalysisInput();
		init_nativeProcedureInput();
		init_functionDossier();
		init_ProviderOperationExecution();
		init_EvidenceLedger();
		init_recordEvidenceSources();
		executeFunctionAnalysisEvidence = async (analysis, parameters, target, options, materialization = {}) => {
			const input = parseAnalysisInput("analyze_function", parameters, nativeProcedureInputSchema, options?.signal);
			if (!input.ok) return input;
			const arguments_ = input.value;
			const execution = await analysis.execute("analyze_function", arguments_, options);
			if (!execution.ok) return execution;
			const sourceLedger = new EvidenceLedger();
			const recorded = recordEvidenceSources((source) => sourceLedger.record(source), execution.value.sourceEvidence ?? []);
			const sources = sourceLedger.recordsForAnalysis();
			if (!recorded.ok) return withEvidenceSources(recorded, sources);
			const observation = {
				...execution.value,
				sourceEvidence: sources,
				...execution.value.subject === undefined && target !== undefined ? { subject: target } : {}
			};
			const dossier = parseFunctionDossier(execution.value.result);
			const materialized = completedOperationEvidence("analyze_function", arguments_, carrySessionExecutionProvenance(execution.value, dossier.ok ? {
				...observation,
				result: dossier.value
			} : observation), {
				target: target ?? null,
				...materialization
			});
			if (!materialized.ok) return withEvidenceSources(materialized, sources);
			const evidence = materialized.value;
			if (!dossier.ok) {
				dossier.error.retainPartialObservation(evidence);
				return withEvidenceSources(dossier, sources);
			}
			return withEvidenceSources(completeProviderEvidence(evidence, options?.signal), sources);
		};
	})))();
}

init_FunctionAnalysisEvidence();
export { executeFunctionAnalysisEvidence };
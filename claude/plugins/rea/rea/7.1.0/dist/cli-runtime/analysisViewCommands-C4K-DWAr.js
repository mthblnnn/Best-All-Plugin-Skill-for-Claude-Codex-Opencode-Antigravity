import { __esmMin, __exportAll } from "./rolldown-runtime-CR2hJxCW.js";
import { z } from "zod";
import { analysisInputErrorFromIssues, init_analysisErrorProjection, init_inputIssueProjection, init_localPath, localPathStringSchema, projectAnalysisError } from "./cliOutput-BndVLmI3.js";
import { init_cliEvidenceRetention, renewRetainedEvidence } from "./cliEvidenceRetention-Ds4Iezq5.js";
import { CLI_COMMANDS, init_cliCommandNames } from "./cliCommandNames-Dpi6iUQi.js";
import { init_commandRegistry, registerCliCommand } from "./commandRegistry-DScCNE13.js";
import { cliPublicationInvocation, init_cliEvidencePublication } from "./cliEvidencePublication-CMY_Dofa.js";
import { init_cliLogging, logCliCommand } from "./cliLogging-CxxiLp94.js";
import { ArtifactResourceScope, init_ArtifactResourceScope, init_resources } from "./resources-CmWz46OY.js";
import { init_commandCancellation, withCommandCancellation } from "./commandCancellation-B9loYy7O.js";
import { contractNamed, init_contractCliDescription } from "./contractCliDescription-c1-wCXdA.js";
import { init_cliJsonInput, parseCliJsonInput } from "./cliJsonInput-BrAcZNS_.js";
import { finishAnalysisCommand, init_finishAnalysisCommand } from "./finishAnalysisCommand-Bnc53NKQ.js";
import { ANALYSIS_VIEW_PROVIDER, init_investigationProviders } from "./investigationProviders-BhSgOp9O.js";
import { init_contractDocumentCommand, init_jsonInputArgument, jsonInputArgument, registerContractDocumentCommand } from "./contractDocumentCommand-Ds-XKo-c.js";
import { getEvidenceBundleInputSchema, importEvidenceBundleInputSchema, init_sessionToolSchemas } from "./sessionToolSchemas-BfAe5ktm.js";
import { init_EvidenceBundleCommands, inspectEvidenceBundleCommand } from "./EvidenceBundleCommands-asry1iSF.js";
import { ANALYSIS_VIEW_TOOL_CONTRACTS, init_analysisViewToolContracts } from "./analysisViewToolContracts-zNjhQRO_.js";

// dist/cli/analysisViewCommands.js
var analysisViewCommands_exports = /* @__PURE__ */ __exportAll({ registerAnalysisViewCommands: () => registerAnalysisViewCommands });
var renewReadRetainedEvidence, inspectEvidenceBundleCliInputSchema, registerAnalysisViewCommands;
function init_analysisViewCommands() {
	return (init_analysisViewCommands = __esmMin((() => {
		init_resources();
		init_investigationProviders();
		init_EvidenceBundleCommands();
		init_analysisViewToolContracts();
		init_sessionToolSchemas();
		init_cliCommandNames();
		init_cliJsonInput();
		init_cliLogging();
		init_analysisErrorProjection();
		init_inputIssueProjection();
		init_commandRegistry();
		init_localPath();
		init_commandCancellation();
		init_cliEvidencePublication();
		init_cliEvidenceRetention();
		init_contractCliDescription();
		init_contractDocumentCommand();
		init_finishAnalysisCommand();
		init_jsonInputArgument();
		renewReadRetainedEvidence = async (document, bundlePath) => {
			const { retention } = cliPublicationInvocation();
			const source = typeof document === "object" && document !== null ? document.source : undefined;
			const sourcePath = typeof source === "object" && source !== null && source.kind === "evidence-file" ? source.path : undefined;
			for (const path of [sourcePath, bundlePath]) if (typeof path === "string") await renewRetainedEvidence(path, retention);
		};
		inspectEvidenceBundleCliInputSchema = getEvidenceBundleInputSchema.safeExtend({ path: importEvidenceBundleInputSchema.shape.path });
		registerAnalysisViewCommands = (cli, logger) => {
			registerCliCommand(cli, CLI_COMMANDS.inspectEvidenceBundle, {
				description: "Inspect a local Evidence bundle completely, as optionally paged discovery metadata, as a page of selected complete records, or as direct-link and retained-closure membership and direct referrers.",
				args: z.object({ inputJson: jsonInputArgument("JSON or JSON file with absolute path, detail, optional source-record filters, summary/records/links offset/limit, and links traversal/linked_evidence_id/link_status (default all with a linked ID, otherwise missing)", inspectEvidenceBundleCliInputSchema) }),
				run: ({ args }) => withCommandCancellation((signal) => logCliCommand(logger, CLI_COMMANDS.inspectEvidenceBundle, async () => {
					const input = await parseCliJsonInput(args.inputJson, CLI_COMMANDS.inspectEvidenceBundle, signal);
					if (!input.ok) return input.error;
					const parsed = inspectEvidenceBundleCliInputSchema.safeParse(input.value);
					if (!parsed.success) return {
						error: "Evidence bundle inspection failed",
						...projectAnalysisError(analysisInputErrorFromIssues(CLI_COMMANDS.inspectEvidenceBundle, parsed.error.issues, input.value))
					};
					const result = await inspectEvidenceBundleCommand(parsed.data, signal);
					return result.ok ? result.value : {
						error: "Evidence bundle inspection failed",
						...projectAnalysisError(result.error)
					};
				}))
			});
			registerContractDocumentCommand(cli, logger, contractNamed(ANALYSIS_VIEW_TOOL_CONTRACTS, "inspect_analysis_view"), {
				description: "Project a selected view of completed Evidence JSON for a supported analysis operation. For inventory rows, use --format csv or --format tsv with --filter-output normalized_result.items and --columns logical_path,artifact_id (if those fields are included in the view).",
				document: "Inline workflow JSON or JSON file path",
				callerPaths: [["source", "path"], ["view", "artifact_path"]],
				cliOptions: { evidenceBundle: localPathStringSchema.optional().describe("Read the exact retained-evidence source ID from this local Evidence bundle without reopening the target; omit for inline Evidence") }
			}, async (document, { signal, operation, cliOptions }) => {
				const resources = new ArtifactResourceScope();
				const bundlePath = cliOptions.evidenceBundle;
				const result = await finishAnalysisCommand(async () => {
					const { inspectAnalysisView } = await import("./AnalysisViewService-BVeyJbAw.js").then((n) => (n.init_AnalysisViewService(), n.AnalysisViewService_exports));
					return inspectAnalysisView(document, undefined, {
						signal,
						resources,
						agentBudgetSeed: cliPublicationInvocation().agentBudgetSeed,
						...bundlePath === undefined ? {} : { evidenceBundlePath: bundlePath }
					});
				}, resources, ANALYSIS_VIEW_PROVIDER.id, operation, signal);
				if (result.ok) await renewReadRetainedEvidence(document, bundlePath);
				return result.ok ? result.value : bundlePath === undefined ? {
					error: "Application workflow failed",
					...result.error
				} : result.error;
			});
		};
	})))();
}

export { analysisViewCommands_exports, init_analysisViewCommands };
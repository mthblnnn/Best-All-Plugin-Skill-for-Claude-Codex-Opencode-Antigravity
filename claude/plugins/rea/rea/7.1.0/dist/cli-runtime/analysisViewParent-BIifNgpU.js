import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { EvidenceIntegrityError, analysisInputErrorFromIssues, canBorrowParsedJsonSnapshot, freezeOwnedJsonTreeSnapshot, init_evidenceErrors, init_immutableJson, init_inputIssueProjection, init_jsonValue, isImmutableJsonSnapshot, ownedJsonValueSchema } from "./cliOutput-BndVLmI3.js";
import { err, init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { evidenceLocalTarget, init_evidence } from "./evidence-rvhIqNF9.js";
import { init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-Du8M_LLv.js";
import { init_analysisViewShape, ownedView } from "./analysisViewShape-CjbyTAFq.js";

// dist/domain/analysisView/analysisViewParent.js
var validateAnalysisViewSubject, createAnalysisViewResultReader, createSummaryReportProjector, parseAnalysisViewResult, analysisViewResultInputError, parentArtifactPath;
function init_analysisViewParent() {
	return (init_analysisViewParent = __esmMin((() => {
		init_analysisViewErrors();
		init_analysisViewShape();
		init_evidence();
		init_inputIssueProjection();
		init_result();
		init_jsonValue();
		init_evidenceErrors();
		init_immutableJson();
		validateAnalysisViewSubject = (subject, artifactSha256) => {
			const file = evidenceLocalTarget({ subject });
			return file === undefined || file.sha256 === artifactSha256 ? ok(undefined) : err(new EvidenceIntegrityError(`Parent subject SHA-256 ${file.sha256} differs from analysis artifact SHA-256 ${artifactSha256 ?? "unknown"}.`));
		};
		createAnalysisViewResultReader = (parser) => {
			const checked = new WeakMap();
			return (parent) => {
				const source = parent.normalizedResult;
				const reusable = parent.sealedResult === true && typeof source === "object" && source !== null && isImmutableJsonSnapshot(source);
				const known = reusable ? checked.get(source) : undefined;
				if (known !== undefined) return ok(known);
				const parsed = parseAnalysisViewResult(parser, parent);
				if (!parsed.ok || !reusable) return parsed;
				if (canBorrowParsedJsonSnapshot(source, parsed.value)) {
					checked.set(source, source);
					return ok(source);
				}
				const normalized = ownedJsonValueSchema.safeParse(parsed.value);
				if (!normalized.success) return parsed;
				const frozen = freezeOwnedJsonTreeSnapshot(normalized.data);
				checked.set(source, frozen);
				return ok(frozen);
			};
		};
		createSummaryReportProjector = (parser, unsupportedMessage, project) => {
			const read = createAnalysisViewResultReader(parser);
			return (parent, admitted) => {
				const view = ownedView(admitted, "summary");
				if (view === undefined) return invalidAnalysisView(unsupportedMessage);
				const parsed = read(parent);
				return parsed.ok ? project(parent, view, parsed.value) : parsed;
			};
		};
		parseAnalysisViewResult = (parser, parent) => {
			const parsed = parser.safeParse(parent.normalizedResult);
			if (parsed.success) return ok(parsed.data);
			return err(analysisViewResultInputError(parent.normalizedResult, parsed.error));
		};
		analysisViewResultInputError = (input, cause) => analysisInputErrorFromIssues("inspect_analysis_view", cause.issues.map((issue) => ({
			...issue,
			path: [
				"source",
				"normalized_result",
				...issue.path
			]
		})), { source: { normalized_result: input } }, { cause });
		parentArtifactPath = (parent) => {
			if (typeof parent.normalizedResult === "object" && parent.normalizedResult !== null && "artifact" in parent.normalizedResult && typeof parent.normalizedResult.artifact === "object" && parent.normalizedResult.artifact !== null && "path" in parent.normalizedResult.artifact && typeof parent.normalizedResult.artifact.path === "string") return parent.normalizedResult.artifact.path;
			if (typeof parent.normalizedResult === "object" && parent.normalizedResult !== null && "input_path" in parent.normalizedResult && typeof parent.normalizedResult.input_path === "string") return parent.normalizedResult.input_path;
			return parent.evidenceId;
		};
	})))();
}

export { analysisViewResultInputError, createAnalysisViewResultReader, createSummaryReportProjector, init_analysisViewParent, parentArtifactPath, parseAnalysisViewResult, validateAnalysisViewSubject };
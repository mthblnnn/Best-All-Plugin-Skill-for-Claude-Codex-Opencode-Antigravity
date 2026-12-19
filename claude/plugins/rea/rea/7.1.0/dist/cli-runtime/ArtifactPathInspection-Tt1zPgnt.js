import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { stat } from "node:fs/promises";
import { AnalysisOutputError, init_analysisErrorBase, init_analysisErrorCore } from "./cliOutput-BndVLmI3.js";
import { absoluteCallerPath, init_callerPath } from "./zstandardFrameWire-n8duz34s.js";
import { err, init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { init_ArtifactOperationFailure, init_resources, translateArtifactFailure } from "./resources-CmWz46OY.js";
import { init_evidence, withEvidenceCallerInputPath } from "./evidence-rvhIqNF9.js";
import { init_DirectAnalysisCleanup, managedAnalysisCleanupFailure, withSessionCleanup } from "./DirectAnalysisCleanup-DLp7XuUM.js";

// dist/application/artifacts/ArtifactPathInspection.js
var selectedArtifactDirectory, runInRetainedArtifactScope, executeArtifactPathInspection, retainedInArtifactScope, inventoryArtifactPath;
function init_ArtifactPathInspection() {
	return (init_ArtifactPathInspection = __esmMin((() => {
		init_callerPath();
		init_analysisErrorBase();
		init_result();
		init_analysisErrorCore();
		init_evidence();
		init_resources();
		init_DirectAnalysisCleanup();
		selectedArtifactDirectory = async (path) => {
			const absolute = absoluteCallerPath(path);
			return stat(absolute).then((metadata) => metadata.isDirectory() ? absolute : undefined, () => undefined);
		};
		runInRetainedArtifactScope = async (retained, path, operation) => {
			if (retained === undefined) return operation();
			try {
				return await retained.run(operation);
			} catch (cause) {
				return err(translateArtifactFailure("inspect_artifact", path, cause));
			}
		};
		executeArtifactPathInspection = async (dependencies, path, parameters, options = {}, retained) => runInRetainedArtifactScope(retained, path, async () => {
			const directory = await selectedArtifactDirectory(path);
			if (directory !== undefined) return dependencies.inspectArtifactDirectory(directory, parameters, options, retained);
			const session = await dependencies.createArtifactBinarySession();
			return withSessionCleanup(session, async () => {
				const opened = await session.open(path, options.signal === undefined ? {} : { signal: options.signal });
				if (!opened.ok) return opened;
				return session.execute("inspect_artifact", parameters, options);
			}, (value, error) => {
				retained?.retain({
					close: async () => {
						const closed = await session.close();
						if (!closed.ok) throw closed.error;
					},
					cleanupResources: error.cleanupResources
				}, `artifact inspection session for ${path}`);
				return managedAnalysisCleanupFailure(value, error);
			});
		});
		retainedInArtifactScope = (scope) => ({
			retain: (owner, resource) => scope.retain({
				kind: "lease",
				resource,
				lease: { release: () => owner.close() }
			}),
			run: (operation) => scope.run(operation)
		});
		inventoryArtifactPath = async (dependencies, source, signal, retained) => {
			const execution = await executeArtifactPathInspection(dependencies, source.path, { integrity_policy: source.integrity_policy }, signal === undefined ? {} : { signal }, retained);
			if (!execution.ok) return execution;
			const inventory = execution.value.sourceEvidence?.find((evidence) => evidence.operation === "inventory_artifact");
			return inventory === undefined ? err(new AnalysisOutputError("compare_artifacts", "Artifact inspection returned no inventory Evidence.")) : ok(withEvidenceCallerInputPath(inventory, source.path));
		};
	})))();
}

export { init_ArtifactPathInspection, inventoryArtifactPath, retainedInArtifactScope, runInRetainedArtifactScope, selectedArtifactDirectory };
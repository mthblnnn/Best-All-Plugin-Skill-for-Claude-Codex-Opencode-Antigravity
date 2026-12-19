import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { absoluteCallerPath, init_callerPath } from "./zstandardFrameWire-n8duz34s.js";
import { abortIfNeeded, init_ArtifactSelectedSource, init_StreamDigest, init_resources, resolveArtifactSourcePath } from "./resources-CmWz46OY.js";
import { artifactInventoryResultSchema, init_artifactGraph } from "./artifactGraph-DFSDS2F_.js";
import { init_scanCanonical, scanCanonicalArtifactInventoryForExtractionInScope, scanCanonicalArtifactInventoryInScope } from "./scanCanonical-A-vyRcXk.js";

// dist/artifacts/inventory/ArtifactInventory.js
var inventoryArtifact, inventoryArtifactInScope, scanArtifactInventoryInScope, scanArtifactInventoryForExtractionInScope;
function init_ArtifactInventory() {
	return (init_ArtifactInventory = __esmMin((() => {
		init_callerPath();
		init_artifactGraph();
		init_scanCanonical();
		init_resources();
		inventoryArtifact = async (inputPath, options) => {
			const snapshot = await options.resourceScope.run(() => scanArtifactInventoryInScope(inputPath, options));
			return artifactInventoryResultSchema.parse({
				...snapshot,
				...options.readerLimits === undefined ? {} : { effective_limits: options.readerLimits }
			});
		};
		inventoryArtifactInScope = async (inputPath, options) => artifactInventoryResultSchema.parse(await scanArtifactInventoryInScope(inputPath, options));
		scanArtifactInventoryInScope = async (inputPath, options) => {
			abortIfNeeded(options.signal);
			const path = await resolveArtifactSourcePath(inputPath);
			return scanCanonicalArtifactInventoryInScope(path, options, undefined, absoluteCallerPath(options.selectedPath ?? inputPath));
		};
		scanArtifactInventoryForExtractionInScope = async (inputPath, options, probeFacts) => {
			abortIfNeeded(options.signal);
			const path = await resolveArtifactSourcePath(inputPath);
			return scanCanonicalArtifactInventoryForExtractionInScope(path, options, probeFacts, absoluteCallerPath(options.selectedPath ?? inputPath));
		};
	})))();
}

export { init_ArtifactInventory, inventoryArtifact, inventoryArtifactInScope, scanArtifactInventoryForExtractionInScope };
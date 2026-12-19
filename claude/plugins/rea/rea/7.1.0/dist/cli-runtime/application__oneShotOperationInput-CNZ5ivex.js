import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { enhancedInputSchemas, init_enhancedInputs } from "./toolOutputSchemaGroups-D8C2gJ-3.js";
import { OFFICIAL_TOOL_CONTRACTS, init_officialToolContracts } from "./officialToolContracts-Cp51jj6y.js";
import { admitSelectedAnalysisInput, init_AnalysisInput } from "./AnalysisInput-DMhhSLy-.js";
import { NATIVE_TOOL_CONTRACTS, init_nativeToolContracts } from "./nativeToolContracts-J4SMTARz.js";
import { ARTIFACT_TOOL_CONTRACTS, artifactInventoryInputSchema, init_artifactToolContracts } from "./artifactToolContracts-HOvLziCp.js";
import { MANAGED_TOOL_CONTRACTS, init_managedToolContracts, managedArtifactInputSchema, managedMembersInputSchema } from "./managedToolContracts-DzqAJ73R.js";
import { init_toolContracts, toolContract } from "./toolContracts-DzOKzwHq.js";

// dist/application/oneShotOperationInput.js
var schemasByName, schemas, admitOneShotOperation;
function init_oneShotOperationInput() {
	return (init_oneShotOperationInput = __esmMin((() => {
		init_toolContracts();
		init_officialToolContracts();
		init_nativeToolContracts();
		init_artifactToolContracts();
		init_managedToolContracts();
		init_enhancedInputs();
		init_AnalysisInput();
		schemasByName = (contracts) => Object.fromEntries(contracts.map(({ name, inputSchema }) => [name, inputSchema]));
		schemas = {
			...schemasByName(OFFICIAL_TOOL_CONTRACTS),
			...schemasByName(NATIVE_TOOL_CONTRACTS),
			...schemasByName(ARTIFACT_TOOL_CONTRACTS),
			...schemasByName(MANAGED_TOOL_CONTRACTS),
			...enhancedInputSchemas,
			inspect_native_load_image: toolContract("inspect_native_load_image").inputSchema.omit({ detail: true }),
			inspect_managed_artifact: managedArtifactInputSchema.omit({ detail: true }),
			inspect_managed_members: managedMembersInputSchema.omit({ detail: true }),
			inventory_artifact: artifactInventoryInputSchema
		};
		admitOneShotOperation = (name, input, signal) => {
			return admitSelectedAnalysisInput(name, input, schemas[name], signal);
		};
	})))();
}

init_oneShotOperationInput();
export { admitOneShotOperation };
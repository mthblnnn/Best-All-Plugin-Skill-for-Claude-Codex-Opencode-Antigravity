import { t as __esmMin } from "./rolldown-runtime-zzpX9XMs.js";
import { r as init_AnalysisInput, t as admitSelectedAnalysisInput } from "./AnalysisInput--0XJNmub.js";
import { Bp as enhancedInputSchemas, Cu as ARTIFACT_TOOL_CONTRACTS, Eu as init_artifactToolContracts, Ou as NATIVE_TOOL_CONTRACTS, Sl as toolContract, Tl as init_officialToolContracts, Tu as artifactInventoryInputSchema, Vp as init_enhancedInputs, _u as MANAGED_TOOL_CONTRACTS, bu as managedMembersInputSchema, ju as init_nativeToolContracts, vu as init_managedToolContracts, wl as OFFICIAL_TOOL_CONTRACTS, xl as init_toolContracts, yu as managedArtifactInputSchema } from "./createServer-DQ_cY7HD.js";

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
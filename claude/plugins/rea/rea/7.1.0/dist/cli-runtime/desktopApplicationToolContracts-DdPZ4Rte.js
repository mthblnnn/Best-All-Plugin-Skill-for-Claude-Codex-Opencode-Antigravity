import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { z } from "zod";
import { evidenceEffects, init_toolEffects, toolContractMetadata } from "./toolEffects-r5rJx9Lx.js";
import { analysisDetailOutputSchemaOf, init_analysisDetail } from "./analysisDetail-CErIObOz.js";
import { desktopApplicationSchema, init_desktopApplication, inspectDesktopApplicationInputSchema } from "./desktopApplication-kwM-Y6yU.js";
import { desktopApplicationSummaryViewResultSchema, init_desktopApplicationSummarySchema } from "./desktopApplicationSummarySchema-DZC-IiGv.js";

// dist/contracts/desktopApplicationToolContracts.js
var DESKTOP_APPLICATION_TOOL_CONTRACTS;
function init_desktopApplicationToolContracts() {
	return (init_desktopApplicationToolContracts = __esmMin((() => {
		init_desktopApplication();
		init_desktopApplicationSummarySchema();
		init_analysisDetail();
		init_toolEffects();
		DESKTOP_APPLICATION_TOOL_CONTRACTS = [{
			name: "inspect_desktop_application",
			availability: "standalone",
			cli: true,
			...toolContractMetadata("inspect_desktop_application", evidenceEffects),
			kind: "artifact-provider",
			description: "Identify runtime candidates and next probes in a local desktop app directory from bounded listings, headers and metadata. Recognizes .NET, Unity Mono/IL2CPP, Unreal, Godot, GameMaker and Electron, else native executables with Qt/SDL/MSVC markers; returns supporting paths and range hashes. Probes are ranked application-first and runtime facades are counted in deferred_probes. Default summary retains complete Evidence for inspect_analysis_view kind desktop-application; detail complete returns retained facts inline. Identity covers examined ranges, not every file byte. Coverage and unavailable probes remain explicit. No target execution, extraction, network or target changes.",
			inputSchema: inspectDesktopApplicationInputSchema.extend({ detail: z.enum(["summary", "complete"]).default("summary") }),
			outputSchema: analysisDetailOutputSchemaOf(desktopApplicationSchema, desktopApplicationSummaryViewResultSchema),
			examples: [{
				title: "Identify a desktop installation",
				input: { path: "/artifacts/application" }
			}]
		}];
	})))();
}

export { DESKTOP_APPLICATION_TOOL_CONTRACTS, init_desktopApplicationToolContracts };
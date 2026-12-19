import { __esmMin, __exportAll } from "./rolldown-runtime-CR2hJxCW.js";
import { contractNamed, init_contractCliDescription } from "./contractCliDescription-c1-wCXdA.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-ocWdKzdK.js";
import { deliverWithService, init_contractCommandRunners } from "./contractCommandRunners-CjsX7nrv.js";
import { PRODUCER_LIMITS_HELP, init_producerLimitsOption } from "./producerLimitsOption-B8ZGAJHc.js";
import { UNIVERSAL_SLICE_ARCHITECTURE_FIELD, init_universalSliceOption } from "./universalSliceOption-_YR9PAta.js";
import { createRustBinaryService, init_rust } from "./rust-Dc3R2_hP.js";
import { RUST_TOOL_CONTRACTS, init_rustToolContracts } from "./rustToolContracts-BVglyND2.js";

// dist/cli/rustCommands.js
var rustCommands_exports = /* @__PURE__ */ __exportAll({ registerRustCommands: () => registerRustCommands });
var registerRustCommands;
function init_rustCommands() {
	return (init_rustCommands = __esmMin((() => {
		init_rust();
		init_rustToolContracts();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		init_producerLimitsOption();
		init_universalSliceOption();
		registerRustCommands = (cli, logger) => {
			registerContractCommand(cli, logger, contractNamed(RUST_TOOL_CONTRACTS, "inspect_rust_binary"), {
				description: "Inspect an embedded cargo-auditable Rust dependency list without target execution",
				positionals: ["path"],
				callerPaths: ["path"],
				jsonText: ["producer_limits"],
				evidenceDelivery: true,
				viewDelivery: {
					invalidJson: "view must be a JSON package or edge selection",
					kind: "rust",
					viewSelectsSummary: true
				},
				fields: {
					path: { description: "Local ELF, PE, thin or universal Mach-O, or WebAssembly core-module image" },
					producer_limits: { description: PRODUCER_LIMITS_HELP },
					architecture: UNIVERSAL_SLICE_ARCHITECTURE_FIELD,
					detail: { description: "Default complete; a view selects compact delivery with --evidence_output" },
					view: { description: "JSON package or edge selection; retains complete Evidence with --evidence_output" }
				}
			}, deliverWithService(createRustBinaryService, "rust-auditable"));
		};
	})))();
}

export { init_rustCommands, rustCommands_exports };
import { createBamlService } from "../composition/baml.js";
import { BAML_TOOL_CONTRACTS } from "../contracts/managed/bamlToolContracts.js";
import { contractNamed, pathWithEvidence } from "./contractCliDescription.js";
import { registerContractCommand } from "./contractCommand.js";
import { deliverWithService } from "./contractCommandRunners.js";
/** Inspect operator-selected BAML documents through the same shared workflow as MCP. */
export const registerBamlCommands = (cli, logger) => {
    registerContractCommand(cli, logger, contractNamed(BAML_TOOL_CONTRACTS, "inspect_baml"), {
        description: "Inspect a WPF BAML document's element tree, bindings and resource references without loading WPF",
        ...pathWithEvidence,
        fields: { path: { description: "Local .baml file" } },
    }, deliverWithService(createBamlService, "rea-baml"));
};

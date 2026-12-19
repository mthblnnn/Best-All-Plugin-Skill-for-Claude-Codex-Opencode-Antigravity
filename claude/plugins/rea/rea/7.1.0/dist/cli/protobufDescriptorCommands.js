import { createProtobufDescriptorsService } from "../composition/protobufDescriptors.js";
import { PROTOBUF_DESCRIPTOR_TOOL_CONTRACTS } from "../contracts/managed/protobufDescriptorToolContracts.js";
import { contractNamed, pathWithEvidence } from "./contractCliDescription.js";
import { registerContractCommand } from "./contractCommand.js";
import { deliverWithService } from "./contractCommandRunners.js";
/** Recover protobuf descriptors from operator-selected assemblies through the same workflow as MCP. */
export const registerProtobufDescriptorCommands = (cli, logger) => {
    registerContractCommand(cli, logger, contractNamed(PROTOBUF_DESCRIPTOR_TOOL_CONTRACTS, "recover_protobuf_descriptors"), {
        description: "Recover protobuf FileDescriptorProtos and a FileDescriptorSet from a managed assembly without loading it",
        ...pathWithEvidence,
        fields: { path: { description: "Local managed PE assembly" } },
    }, deliverWithService(createProtobufDescriptorsService, "rea-protobuf-descriptors"));
};

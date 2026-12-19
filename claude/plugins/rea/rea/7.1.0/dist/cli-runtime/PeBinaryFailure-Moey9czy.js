import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { decodeLimit, init_parseFailure } from "./cliOutput-BndVLmI3.js";
import { BinaryResourceFailure, binaryResourceAllowance, init_binaryContainer } from "./zstandardFrameWire-n8duz34s.js";
import { init_parseFailureAnalysisError, parseLimitConstraint } from "./budget-Bg4JEgzH.js";
import { artifactFileCeilingConstraint, artifactFilePrimaryFacts, artifactReadBudgetConstraint, init_ArtifactFileOperation, init_StableArtifactFailure, init_artifactReadBudget, init_resources, projectStableArtifactFailure } from "./resources-CmWz46OY.js";
import { classifyProviderFailure, init_classifyProviderFailure } from "./classifyProviderFailure-pgAj0KlB.js";
import { init_offlineArtifactFailure, offlineArtifactFailureDialect } from "./offlineArtifactFailure-BZEFrx8B.js";

// dist/native/pe/PeBinaryFailure.js
var projectPeBinaryFailure;
function init_PeBinaryFailure() {
	return (init_PeBinaryFailure = __esmMin((() => {
		init_parseFailure();
		init_parseFailureAnalysisError();
		init_resources();
		init_binaryContainer();
		init_classifyProviderFailure();
		init_offlineArtifactFailure();
		projectPeBinaryFailure = (cause, input, options, snapshot) => {
			const { operation, providerId } = options;
			const facts = artifactFilePrimaryFacts(cause);
			const primary = classifyProviderFailure(facts.cause, offlineArtifactFailureDialect(facts, {
				providerId,
				operation,
				path: input.path,
				description: "image",
				recognise: (failure) => {
					const readBudget = artifactReadBudgetConstraint(operation, failure, { max_file_bytes: input.max_file_bytes });
					if (readBudget !== undefined) return readBudget;
					if (failure instanceof BinaryResourceFailure && options.limits !== undefined && options.limitRecovery !== undefined) {
						const limit = binaryResourceAllowance(failure, options.limits);
						if (limit === null) return undefined;
						return parseLimitConstraint(operation, "capacity", failure, {
							path: input.path,
							...options.limitRecovery(limit, failure)
						});
					}
					return undefined;
				},
				fileSize: (failure) => {
					if (!("parameterLimit" in options.fileCeiling)) return artifactFileCeilingConstraint(operation, failure, options.fileCeiling, { max_file_bytes: input.max_file_bytes });
					const { parameterLimit } = options.fileCeiling;
					const requiredBytes = failure.observedBytes;
					const limit = requiredBytes === undefined || requiredBytes > BigInt(Number.MAX_SAFE_INTEGER) ? parameterLimit : {
						...parameterLimit,
						required_value: Number(requiredBytes)
					};
					return parseLimitConstraint(operation, "file-size", decodeLimit("pe", failure.message, {
						name: parameterLimit.parameter,
						maximum: parameterLimit.effective_value,
						...requiredBytes === undefined ? {} : { required: requiredBytes }
					}, { cause: failure }), {
						retryable: false,
						limit
					});
				}
			}));
			if (options.completed !== undefined) primary.retainPartialObservation(options.completed);
			return projectStableArtifactFailure(cause, primary, input.path, providerId, operation, snapshot);
		};
	})))();
}

export { init_PeBinaryFailure, projectPeBinaryFailure };
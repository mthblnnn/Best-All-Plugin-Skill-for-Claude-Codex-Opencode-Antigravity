import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { ArtifactOperationError, ProviderAdapterError, decodeLimit, errorMessage, init_artifactOperationError, init_errorMessage, init_parseFailure, init_providerAdapterError } from "./cliOutput-BndVLmI3.js";
import { init_parseFailureAnalysisError, parseFailureAnalysisError, parseLimitConstraint } from "./budget-Bg4JEgzH.js";
import { ArtifactReaderFailure, artifactOperationReason, init_ArtifactOperationFailure, init_ArtifactReader, init_StableArtifactFailure, init_resources, projectOwnedArtifactInputFailure, selectedFileRequirement } from "./resources-CmWz46OY.js";

// dist/providers/offlineArtifactFailure.js
var offlineArtifactFailureDialect, artifactFileSizeConstraint, artifactFileSizeConstraintFor;
function init_offlineArtifactFailure() {
	return (init_offlineArtifactFailure = __esmMin((() => {
		init_resources();
		init_providerAdapterError();
		init_errorMessage();
		init_artifactOperationError();
		init_parseFailureAnalysisError();
		init_parseFailure();
		offlineArtifactFailureDialect = (facts, options) => {
			const { operation, providerId, path, description, field } = options;
			const { origin } = facts;
			return {
				providerId,
				operation,
				recognise: (failure) => options.recognise?.(failure, origin) ?? (options.fileSize !== undefined && origin === "owned-or-classified" && failure instanceof ArtifactReaderFailure && failure.reason === "limit" && (failure.boundary === "file-size" || failure.boundary === undefined) ? options.fileSize(failure) : undefined) ?? parseFailureAnalysisError(operation, path, failure) ?? projectOwnedArtifactInputFailure(facts, operation, path, field),
				file: {
					path,
					description,
					...field === undefined ? {} : { field },
					...options.fileSize === undefined ? {} : { fileSize: options.fileSize }
				},
				unclassified: (failure) => {
					if (options.unclassified !== undefined) return options.unclassified(failure, origin);
					if (options.fallbackMessage !== undefined) return new ArtifactOperationError(options.operation, origin === "owned-or-classified" && failure instanceof ArtifactReaderFailure ? artifactOperationReason(failure) : "io", undefined, failure instanceof Error ? failure.message : options.fallbackMessage, { cause: failure });
					return new ProviderAdapterError(providerId, operation, {
						cause: failure,
						diagnostics: {
							path,
							reason: errorMessage(failure)
						}
					});
				}
			};
		};
		artifactFileSizeConstraint = (operation, format, cause, limit, details = {}) => parseLimitConstraint(operation, "file-size", decodeLimit(format, cause.message, {
			name: limit.parameter,
			maximum: limit.effective_value
		}, { cause }), {
			...details,
			retryable: false,
			limit: {
				...limit,
				...selectedFileRequirement(cause)
			}
		});
		artifactFileSizeConstraintFor = (operation, format, readLimit) => (cause) => artifactFileSizeConstraint(operation, format, cause, readLimit());
	})))();
}

export { artifactFileSizeConstraint, artifactFileSizeConstraintFor, init_offlineArtifactFailure, offlineArtifactFailureDialect };
import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { init_analysisErrorCore } from "./cliOutput-BndVLmI3.js";
import { BinaryResourceFailure, DEFAULT_NATIVE_STRUCTURE_BYTES, binaryResourceAllowance, init_binaryContainer, isNativeStructureFailure } from "./zstandardFrameWire-n8duz34s.js";
import { err, init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { init_parseFailureAnalysisError, parseLimitConstraint } from "./budget-Bg4JEgzH.js";
import { ArtifactResourceScope, artifactFileCeilingConstraint, artifactFilePrimaryFacts, artifactReadBudgetConstraint, assertArtifactReadActive, closeArtifactResources, init_ArtifactFileOperation, init_ArtifactResourceScope, init_StableArtifactFailure, init_artifactReadBudget, init_readStableArtifact, init_resources, projectStableArtifactFailure, withStableArtifactHandle, yieldArtifactRead } from "./resources-CmWz46OY.js";
import { classifyProviderFailure, init_classifyProviderFailure } from "./classifyProviderFailure-pgAj0KlB.js";
import { NATIVE_EXPORTS_PROVIDER, init_investigationProviders } from "./investigationProviders-BhSgOp9O.js";
import { init_nativeStructureBudget, nativeStructureConstraint } from "./nativeStructureBudget-BMPVVRYL.js";
import { DEFAULT_NATIVE_EXPORTS_READ_BYTES, MAX_INSPECT_NATIVE_EXPORTS_FILE_BYTES, init_nativeExports as init_nativeExports$1, inspectNativeExportsInputSchema, nativeExportBudgetLimit, nativeExportsSchema } from "./nativeExports-Bm9U4Ov4.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution } from "./ArtifactInspectionExecution-DpoOLOJ6.js";
import { NATIVE_EXPORT_LIMITS, init_nativeExportParser, parseNativeExportsFromHandle } from "./nativeExportParser-BY3fCW15.js";
import { init_observedFileEvidence, observedFileEvidence } from "./observedFileEvidence-9HGQnf5n.js";
import { init_offlineArtifactFailure, offlineArtifactFailureDialect } from "./offlineArtifactFailure-BZEFrx8B.js";
import { init_artifactReadBudget as init_artifactReadBudget$1, maxFileBytesReadBudget } from "./artifactReadBudget-NF_XJaVf.js";

// dist/application/binaryDiagnostics/NativeExportsService.js
var OPERATION$1, NativeExportsService;
function init_NativeExportsService() {
	return (init_NativeExportsService = __esmMin((() => {
		init_nativeExports$1();
		init_ArtifactInspectionExecution();
		init_observedFileEvidence();
		OPERATION$1 = "inspect_native_exports";
		NativeExportsService = class {
			provider;
			constructor(provider) {
				this.provider = provider;
			}
			close() {
				return this.provider.close?.() ?? Promise.resolve();
			}
			/** Read one explicitly selected PE or ELF image's export table. */
			inspect(rawInput, options) {
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectNativeExportsInputSchema,
					outputSchema: nativeExportsSchema,
					provider: this.provider,
					invalidOutputMessage: "Native export reader returned malformed output or changed artifact identity.",
					validateReport: (report, parameters) => report.artifact.path === parameters.path,
					buildEvidence: (value, identity, parameters) => observedFileEvidence(value, identity, OPERATION$1, parameters, [], { format: value.format })
				}, rawInput, options);
			}
		};
	})))();
}

// dist/native/exports/NativeExportsProvider.js
var OPERATION, HEADER_PREFIX_BYTES, NativeExportsProvider, inventoryLimit, exportInventoryConstraint, nativeExportsFailure;
function init_NativeExportsProvider() {
	return (init_NativeExportsProvider = __esmMin((() => {
		init_artifactReadBudget$1();
		init_parseFailureAnalysisError();
		init_resources();
		init_analysisErrorCore();
		init_classifyProviderFailure();
		init_offlineArtifactFailure();
		init_nativeExports$1();
		init_result();
		init_investigationProviders();
		init_binaryContainer();
		init_nativeStructureBudget();
		init_nativeExportParser();
		OPERATION = "inspect_native_exports";
		HEADER_PREFIX_BYTES = 4096;
		NativeExportsProvider = class {
			identity = NATIVE_EXPORTS_PROVIDER;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactResources(() => this.#resources.close(), NATIVE_EXPORTS_PROVIDER, OPERATION);
			}
			async inspect(input, options) {
				const signal = options?.signal;
				let snapshot;
				try {
					return await this.#resources.run(async () => {
						const report = await withStableArtifactHandle(input.path, MAX_INSPECT_NATIVE_EXPORTS_FILE_BYTES, {
							readBudget: maxFileBytesReadBudget(input.max_file_bytes, MAX_INSPECT_NATIVE_EXPORTS_FILE_BYTES, DEFAULT_NATIVE_EXPORTS_READ_BYTES),
							signal,
							resourceScope: this.#resources,
							retainBytes: (size) => Math.min(size, HEADER_PREFIX_BYTES),
							onIdentity: (identity) => {
								snapshot = identity;
							}
						}, (handle) => parseNativeExportsFromHandle(handle, {
							path: input.path,
							sha256: handle.sha256,
							bytes: handle.size
						}, () => yieldArtifactRead(signal), {
							rows: input.max_entries,
							textBytes: input.max_text_bytes,
							structureBytes: input.max_structure_bytes ?? 16777216
						}));
						assertArtifactReadActive(signal);
						return ok(report);
					});
				} catch (cause) {
					return err(nativeExportsFailure(cause, input, snapshot));
				}
			}
		};
		inventoryLimit = (limit, cause) => {
			const { required } = cause.failure.limit;
			return {
				...nativeExportBudgetLimit(limit === "rows" ? "max_entries" : "max_text_bytes", cause.maximum_bytes),
				...typeof required === "number" ? { required_value: required } : {}
			};
		};
		exportInventoryConstraint = (failure, path) => {
			const limit = binaryResourceAllowance(failure, NATIVE_EXPORT_LIMITS);
			return limit === null ? undefined : parseLimitConstraint(OPERATION, "capacity", failure, {
				path,
				retryable: false,
				limit: inventoryLimit(limit, failure)
			});
		};
		nativeExportsFailure = (cause, input, snapshot) => {
			const facts = artifactFilePrimaryFacts(cause);
			const primary = classifyProviderFailure(facts.cause, offlineArtifactFailureDialect(facts, {
				providerId: NATIVE_EXPORTS_PROVIDER.id,
				operation: OPERATION,
				path: input.path,
				description: "image",
				recognise: (failure) => artifactReadBudgetConstraint(OPERATION, failure, { max_file_bytes: input.max_file_bytes }) ?? (isNativeStructureFailure(failure) ? nativeStructureConstraint(OPERATION, failure, input.path) : failure instanceof BinaryResourceFailure ? exportInventoryConstraint(failure, input.path) : undefined),
				fileSize: (failure) => artifactFileCeilingConstraint(OPERATION, failure, {
					name: "The native exports whole-file ceiling",
					bytes: MAX_INSPECT_NATIVE_EXPORTS_FILE_BYTES
				}, { max_file_bytes: input.max_file_bytes })
			}));
			return projectStableArtifactFailure(cause, primary, input.path, NATIVE_EXPORTS_PROVIDER.id, OPERATION, snapshot);
		};
	})))();
}

// dist/composition/binaryDiagnostics/nativeExports.js
var createNativeExportsService;
function init_nativeExports() {
	return (init_nativeExports = __esmMin((() => {
		init_NativeExportsService();
		init_NativeExportsProvider();
		createNativeExportsService = () => new NativeExportsService(new NativeExportsProvider());
	})))();
}

init_nativeExports();
export { createNativeExportsService };
import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { decodeLimit, init_parseFailure } from "./cliOutput-BndVLmI3.js";
import { ZstandardFrameAllowanceError, init_parseFailureAnalysisError, init_zstandardFrameAllowance, parseLimitConstraint, projectZstandardFrameAllowance } from "./budget-Bg4JEgzH.js";
import { ArtifactResourceScope, artifactFilePrimaryFacts, closeArtifactResources, init_ArtifactFileOperation, init_ArtifactResourceScope, init_StableArtifactFailure, init_resources, projectStableArtifactFailure, yieldArtifactRead } from "./resources-CmWz46OY.js";
import { elfArchitecture, init_elfFixedHeader } from "./elfFixedHeader-Cnwe2j0g.js";
import { classifyProviderFailure, init_classifyProviderFailure } from "./classifyProviderFailure-pgAj0KlB.js";
import { ELF_NOTES_PROVIDER, init_investigationProviders } from "./investigationProviders-BhSgOp9O.js";
import { ELF_NOTES_READ_BUDGETS, elfNotesSchema, elfReadBudgetLimit, init_elfNotes as init_elfNotes$1, init_elfReadBudgets, inspectElfNotesInputSchema } from "./peResources-DNMs54NP.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution, reportAtPath } from "./ArtifactInspectionExecution-DpoOLOJ6.js";
import { artifactRangeLocation, init_artifactRange, insideArtifact } from "./artifactRange-Iu5KsJIm.js";
import { init_observedFileEvidence, observedFileEvidence } from "./observedFileEvidence-9HGQnf5n.js";
import { init_offlineArtifactFailure, offlineArtifactFailureDialect } from "./offlineArtifactFailure-BZEFrx8B.js";
import { init_ElfNoteParser, parseElfNotesFromHandle } from "./ElfNoteParser-BFcJtA5f.js";
import { init_elfArtifactInspection, inspectElfArtifact } from "./elfArtifactInspection-DQYauzWl.js";
import { elfNoteLimitConstraint, init_elfNoteLimitConstraint } from "./elfNoteLimitConstraint-CAZZcXyE.js";

// dist/application/binaryDiagnostics/ElfNotesService.js
var OPERATION$1, ElfNotesService, validReport;
function init_ElfNotesService() {
	return (init_ElfNotesService = __esmMin((() => {
		init_artifactRange();
		init_observedFileEvidence();
		init_elfNotes$1();
		init_elfFixedHeader();
		init_ArtifactInspectionExecution();
		OPERATION$1 = "inspect_elf_notes";
		ElfNotesService = class {
			provider;
			constructor(provider) {
				this.provider = provider;
			}
			close() {
				return this.provider.close?.() ?? Promise.resolve();
			}
			inspect(rawInput, options) {
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectElfNotesInputSchema,
					outputSchema: elfNotesSchema,
					provider: this.provider,
					retainCompletedReport: true,
					invalidOutputMessage: "ELF note provider returned malformed output or changed artifact identity.",
					validateReport: reportAtPath(validReport),
					buildEvidence: (value, identity, parameters) => {
						const architecture = elfArchitecture(value.machine);
						return observedFileEvidence(value, identity, OPERATION$1, parameters, value.tables.map((table) => artifactRangeLocation(table.location)), {
							format: "elf",
							...architecture === undefined ? {} : { architecture }
						});
					}
				}, rawInput, options);
			}
		};
		validReport = (report, { max_entries, max_file_bytes }) => {
			const inside = insideArtifact(report.artifact.bytes);
			if (report.artifact.bytes > max_file_bytes || report.coverage.examined_entries > max_entries || report.entries.length !== report.coverage.examined_entries || report.tables.length !== report.coverage.examined_tables) return false;
			return report.tables.every((table) => inside(table.location)) && report.entries.every((entry) => inside(entry.location) && inside(entry.descriptor.location));
		};
	})))();
}

// dist/native/elf/ElfNotesProvider.js
var OPERATION, ElfNotesProvider, elfNotesFailure;
function init_ElfNotesProvider() {
	return (init_ElfNotesProvider = __esmMin((() => {
		init_elfArtifactInspection();
		init_parseFailureAnalysisError();
		init_resources();
		init_parseFailure();
		init_classifyProviderFailure();
		init_offlineArtifactFailure();
		init_zstandardFrameAllowance();
		init_elfNotes$1();
		init_elfReadBudgets();
		init_investigationProviders();
		init_elfNoteLimitConstraint();
		init_ElfNoteParser();
		OPERATION = "inspect_elf_notes";
		ElfNotesProvider = class {
			identity = ELF_NOTES_PROVIDER;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactResources(() => this.#resources.close(), ELF_NOTES_PROVIDER, OPERATION);
			}
			async inspect(input, options) {
				return inspectElfArtifact(this.#resources, input, options, (handle, artifact) => parseElfNotesFromHandle(handle, artifact, input, () => yieldArtifactRead(options?.signal)), (cause, observed) => elfNotesFailure(cause, input, observed.identity, observed.completed));
			}
		};
		elfNotesFailure = (cause, input, observed, completed) => {
			const facts = artifactFilePrimaryFacts(cause);
			const primary = classifyProviderFailure(facts.cause, offlineArtifactFailureDialect(facts, {
				providerId: ELF_NOTES_PROVIDER.id,
				operation: OPERATION,
				path: input.path,
				description: "ELF image",
				fallbackMessage: "ELF note inspection failed.",
				recognise: (failure) => failure instanceof ZstandardFrameAllowanceError ? projectZstandardFrameAllowance(OPERATION, failure) : elfNoteLimitConstraint(OPERATION, failure, input, ELF_NOTES_READ_BUDGETS),
				fileSize: (failure) => parseLimitConstraint(OPERATION, "file-size", decodeLimit("elf-notes", failure.message, {
					name: "max_file_bytes",
					maximum: input.max_file_bytes
				}, { cause: failure }), {
					retryable: false,
					limit: elfReadBudgetLimit(ELF_NOTES_READ_BUDGETS, "max_file_bytes", input.max_file_bytes)
				})
			}));
			if (completed !== undefined) primary.retainPartialObservation(completed);
			return projectStableArtifactFailure(cause, primary, input.path, ELF_NOTES_PROVIDER.id, OPERATION, observed);
		};
	})))();
}

// dist/composition/binaryDiagnostics/elfNotes.js
var createElfNotesService;
function init_elfNotes() {
	return (init_elfNotes = __esmMin((() => {
		init_ElfNotesService();
		init_ElfNotesProvider();
		createElfNotesService = () => new ElfNotesService(new ElfNotesProvider());
	})))();
}

init_elfNotes();
export { createElfNotesService };
import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { init_parseFailure, malformedInput, truncatedInput, unsupportedInput } from "./cliOutput-BndVLmI3.js";
import { ArtifactFileSource, ArtifactReaderFailure, ArtifactResourceScope, artifactParseFailure, artifactReadCancelledBy, assertArtifactReadActive, init_ArtifactFileOperation, init_ArtifactFileSource, init_ArtifactReader, init_ArtifactResourceScope, init_readArtifactFileChunks, init_resources, readArtifactFileChunks } from "./resources-CmWz46OY.js";
import { init_androidAndSystemMetadata, systemdJournalMetadataSchema } from "./artifactGraph-DFSDS2F_.js";
import { createJournalDecoder, hasSystemdJournalHeader, init_systemdJournal } from "./inesContainer-B32wk5Na.js";
import { init_ArtifactTraversalObservation, readerCoverageFromLimitations } from "./ArtifactTraversalObservation-KAdQTfpk.js";

// dist/artifacts/ArtifactPreparation.js
var ArtifactPreparation;
function init_ArtifactPreparation() {
	return (init_ArtifactPreparation = __esmMin((() => {
		init_resources();
		ArtifactPreparation = class {
			#pending;
			async run(signal, prepare, assertOpen) {
				for (;;) {
					const pending = this.#pending ??= {
						signal,
						promise: prepare()
					};
					try {
						await pending.promise;
						return;
					} catch (cause) {
						if (this.#pending === pending) this.#pending = undefined;
						if (pending.signal !== signal && signal?.aborted !== true && artifactReadCancelledBy(cause, pending.signal)) {
							assertOpen();
							continue;
						}
						throw cause;
					}
				}
			}
			clear() {
				this.#pending = undefined;
			}
		};
	})))();
}

// dist/artifacts/SystemdJournalArtifactReader.js
var SystemdJournalArtifactReader;
function init_SystemdJournalArtifactReader() {
	return (init_SystemdJournalArtifactReader = __esmMin((() => {
		init_ArtifactTraversalObservation();
		init_androidAndSystemMetadata();
		init_systemdJournal();
		init_resources();
		init_parseFailure();
		init_ArtifactPreparation();
		SystemdJournalArtifactReader = class {
			format = "systemd-journal";
			#scope = new ArtifactResourceScope();
			#source;
			#preparation = new ArtifactPreparation();
			#metadata;
			#limitations = [];
			#closing = false;
			/** First object header the inventory window retains. */
			#objectHeaderStart;
			#pageSha256;
			/**
			* `objectHeaderStart` selects the object-header window; a page of the
			* `format_record_headers` view reads from the page's offset.
			*/
			constructor(path, admitted, options = {}) {
				this.#source = new ArtifactFileSource(path, "systemd journal file", admitted);
				this.#objectHeaderStart = options.objectHeaderStart ?? 0;
				this.#pageSha256 = options.pageSha256;
			}
			formatMetadata() {
				return structuredClone(this.#metadata);
			}
			async prepareContainer(expectedSha256, signal) {
				await this.#scope.run(async () => {
					this.#assertOpen(signal);
					await this.#source.bindSha256(expectedSha256, signal);
				});
			}
			async *entries(signal, options) {
				await this.#scope.run(async () => {
					this.#assertOpen(signal);
					await this.#preparation.run(signal, () => this.#prepare(signal), () => this.#assertOpen(signal));
					this.#assertOpen(signal);
					await this.#source.read(signal);
				});
				options?.onCoverage?.(readerCoverageFromLimitations(this.#limitations));
			}
			async open(entry, _signal) {
				return this.#scope.run(async () => {
					throw new ArtifactReaderFailure("unavailable", `systemd journal file declares no member to open for ${entry.path}`);
				});
			}
			async close() {
				this.#closing = true;
				await this.#scope.close();
				await this.#source.close();
				this.#metadata = undefined;
			}
			provenance() {
				return [];
			}
			#assertOpen(signal) {
				assertArtifactReadActive(signal);
				if (this.#closing) throw new ArtifactReaderFailure("unavailable", "systemd journal reader is closed");
			}
			async #prepare(signal) {
				const image = await this.#decode(signal);
				await this.#source.read(signal);
				this.#metadata = systemdJournalMetadataSchema.parse(image.metadata);
				this.#limitations = image.limitations;
			}
			async #decode(signal) {
				const { handle, initial } = await this.#source.read(signal);
				const decoder = createJournalDecoder(initial.size, this.#objectHeaderStart);
				const prefix = Buffer.alloc(8);
				let prefixBytes = 0;
				let failure = decoder.ok ? undefined : decoder.error;
				const write = (chunk) => {
					if (prefixBytes < prefix.length) prefixBytes += chunk.copy(prefix, prefixBytes, 0, prefix.length - prefixBytes);
					if (decoder.ok && failure === undefined) {
						const written = decoder.value.write(chunk);
						if (!written.ok) failure = written.error;
					}
				};
				const parserFailure = async (cause) => {
					await this.#source.read(signal);
					return this.#failure(cause, hasSystemdJournalHeader(prefix.subarray(0, prefixBytes)));
				};
				if (this.#pageSha256 !== undefined) {
					await this.#source.bindSha256(this.#pageSha256, signal, write);
				} else if (initial.size > 0) {
					for await (const chunk of readArtifactFileChunks(handle, {
						end: initial.size - 1,
						signal
					}, () => "systemd journal read cancelled")) {
						this.#assertOpen(signal);
						write(chunk);
						if (failure !== undefined) throw await parserFailure(failure);
					}
				}
				if (!decoder.ok) throw await parserFailure(decoder.error);
				if (failure !== undefined) throw await parserFailure(failure);
				const image = decoder.value.finish();
				if (!image.ok) throw await parserFailure(image.error);
				return image.value;
			}
			#failure(failure, signatureSeen) {
				const cause = failure.kind === "unsupported" ? unsupportedInput("systemd-journal", failure.message, { undecodedContent: true }) : signatureSeen ? truncatedInput("systemd-journal", failure.message) : malformedInput("systemd-journal", failure.message);
				const mapped = artifactParseFailure(cause, undefined);
				if (mapped instanceof ArtifactReaderFailure) return mapped;
				throw mapped;
			}
		};
	})))();
}

export { ArtifactPreparation, SystemdJournalArtifactReader, init_ArtifactPreparation, init_SystemdJournalArtifactReader };
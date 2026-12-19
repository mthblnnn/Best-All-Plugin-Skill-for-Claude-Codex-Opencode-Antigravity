import { t as __esmMin } from "./rolldown-runtime-zzpX9XMs.js";
import { Bn as ArtifactReaderFailure, Dn as artifactReadCancelledBy, En as artifactParseFailure, G as normalizeArtifactPath, Kn as init_ArtifactReader, Qt as init_ArtifactFileSource, Rt as init_readArtifactFileChunks, W as init_ArtifactPaths, Xt as ArtifactFileSource, an as ArtifactResourceScope, jn as init_ArtifactFileOperation, kn as assertArtifactReadActive, on as init_ArtifactResourceScope, t as init_resources, zt as readArtifactFileChunks } from "./resources-CXlriqru.js";
import { I as malformedInput, P as init_parseFailure, V as unsupportedInput, z as truncatedInput } from "./appendToMapList-42ByKf7P.js";
import { r as init_unicodeCodePointOrder, t as compareUnicodeCodePoints } from "./unicodeCodePointOrder-DD5GzL1q.js";
import { $s as systemdJournalMetadataSchema, Xs as init_androidAndSystemMetadata, dc as hasSystemdJournalHeader, fc as init_systemdJournal, uc as createJournalDecoder } from "./artifactExtractionSummarySchemas-BGHRfzFQ.js";

// dist/artifacts/ArtifactTraversalObservation.js
var readerCoverageFromLimitations, ArtifactTraversalLimitFailure, declaredArtifactEntries, ArtifactTraversalObservation;
function init_ArtifactTraversalObservation() {
	return (init_ArtifactTraversalObservation = __esmMin((() => {
		init_unicodeCodePointOrder();
		init_resources();
		readerCoverageFromLimitations = (limitations) => limitations.length === 0 ? {
			status: "complete",
			limitations: []
		} : {
			status: "unknown",
			limitations
		};
		ArtifactTraversalLimitFailure = class extends ArtifactReaderFailure {
			constructor(cause) {
				super("limit", cause.message, {
					...cause.primaryFacts(),
					cause
				});
			}
		};
		declaredArtifactEntries = (reader, signal, options) => {
			let declared = false;
			let end;
			const iterator = reader.entries(signal, {
				...options,
				onCoverage: (coverage) => {
					declared = true;
					options.onCoverage(coverage);
				}
			})[Symbol.asyncIterator]();
			const unknown = (limitation) => options.onCoverage({
				status: "unknown",
				limitations: [limitation]
			});
			return {
				[Symbol.asyncIterator]() {
					return this;
				},
				async next() {
					let next;
					try {
						next = await iterator.next();
					} catch (cause) {
						end ??= "failed";
						throw cause;
					}
					if (next.done !== true) return next;
					if (end === undefined) {
						end = "exhausted";
						if (!declared) unknown(`The ${reader.format} reader ended its traversal without declaring coverage; members it did not list are unknown.`);
					}
					return {
						done: true,
						value: undefined
					};
				},
				async return() {
					if (end === undefined) {
						end = "stopped";
						unknown(`The ${reader.format} traversal stopped before the reader finished; members after the last listed entry are unknown.`);
					}
					await iterator.return?.();
					return {
						done: true,
						value: undefined
					};
				}
			};
		};
		ArtifactTraversalObservation = class {
			#limitations = new Set();
			#unknown = false;
			/** Record coverage a reader declared or a consumer established itself. */
			record = (coverage) => {
				this.#unknown ||= coverage.status === "unknown";
				for (const limitation of coverage.limitations) this.#limitations.add(limitation);
			};
			/** Record an entry or subtree a traversal deliberately excluded. */
			omit = (omission) => {
				const path = normalizeArtifactPath(omission.path);
				this.#unknown = true;
				this.#limitations.add(`Artifact traversal omitted ${omission.kind} at ${JSON.stringify(path)}.`);
			};
			/** Iterate one reader traversal into this observation. */
			entries(reader, signal) {
				return declaredArtifactEntries(reader, signal, {
					onCoverage: this.record,
					onOmission: this.omit
				});
			}
			snapshot() {
				return {
					status: this.#unknown ? "unknown" : "complete",
					limitations: [...this.#limitations].sort(compareUnicodeCodePoints)
				};
			}
		};
	})))();
}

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

export { ArtifactTraversalLimitFailure as a, init_ArtifactTraversalObservation as c, init_ArtifactPreparation as i, readerCoverageFromLimitations as l, init_SystemdJournalArtifactReader as n, ArtifactTraversalObservation as o, ArtifactPreparation as r, declaredArtifactEntries as s, SystemdJournalArtifactReader as t };
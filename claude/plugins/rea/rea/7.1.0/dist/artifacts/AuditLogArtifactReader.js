import { ArtifactReaderFailure, readArtifactFileChunks, artifactFixedLimitFailure, malformedArtifact, ArtifactResourceScope, assertArtifactReadActive, ArtifactFileSource, yieldArtifactRead, } from "../resources/index.js";
import { ArtifactPreparation } from "./ArtifactPreparation.js";
/** Audit records describe their source. Only the root occurrence has metadata. */
export class AuditLogArtifactReader {
    format;
    #scope = new ArtifactResourceScope();
    #source;
    #preparation = new ArtifactPreparation();
    #decoding;
    #metadata;
    #limitations = [];
    #closing = false;
    constructor(format, path, admitted, decoding) {
        this.format = format;
        this.#decoding = decoding;
        this.#source = new ArtifactFileSource(path, decoding.label, admitted);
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
        // The log declares no members, so the root occurrence is the whole
        // inventory; the coverage callback reports what the parse did not establish.
        const coverage = this.#limitations.length === 0
            ? { status: "complete", limitations: [] }
            : { status: "unknown", limitations: [...this.#limitations] };
        options?.onCoverage?.(coverage);
        // onCoverage may abort the supplied signal; cancellation queued during the
        // await must resolve as cancelled rather than as a completed traversal.
        await yieldArtifactRead(signal);
    }
    async open(entry, _signal) {
        return this.#scope.run(async () => {
            throw new ArtifactReaderFailure("unavailable", `${this.#decoding.label} declares no member to open for ${entry.path}`);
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
        if (this.#closing)
            throw new ArtifactReaderFailure("unavailable", `${this.#decoding.label} reader is closed`);
    }
    async #prepare(signal) {
        const image = await this.#decode(signal);
        const metadata = this.#decoding.schema.parse(image.metadata);
        // The final read re-verifies the source; publishing the inventory before it
        // succeeds would leave `formatMetadata()` returning facts whose source
        // identity was never confirmed.
        await this.#source.read(signal);
        this.#metadata = metadata;
        this.#limitations = image.limitations;
    }
    async #decode(signal) {
        const { handle, initial } = await this.#source.read(signal);
        const decoder = this.#decoding.createDecoder(initial.size);
        if (!decoder.ok)
            throw this.#failure(decoder.error);
        if (initial.size > 0)
            for await (const chunk of readArtifactFileChunks(handle, { end: initial.size - 1, signal }, () => `${this.#decoding.label} read cancelled`)) {
                this.#assertOpen(signal);
                // The scanner joins records line by line and keeps only aggregate
                // facts, so each chunk's work is bounded and cancellation is never
                // blocked on a whole-file buffer.
                const written = decoder.value.write(chunk);
                if (!written.ok)
                    throw await this.#stableFailure(written.error, signal);
            }
        const image = decoder.value.finish();
        if (!image.ok)
            throw await this.#stableFailure(image.error, signal);
        return image.value;
    }
    /**
     * A decoder failure blames the bytes only once the source is shown to be
     * unchanged; a source that shrank or was replaced reports that instead, so an
     * analyst does not read "malformed" for a file that changed mid-read.
     */
    async #stableFailure(failure, signal) {
        await this.#source.read(signal);
        return this.#failure(failure);
    }
    #failure(failure) {
        if (failure.kind === "limit")
            return artifactFixedLimitFailure({ ...this.#decoding.fixedAllowance }, `${this.#decoding.label} exceeds a fixed limit: ${failure.message}`, failure.boundary ?? "capacity");
        return failure.kind === "malformed"
            ? malformedArtifact(this.format, `${this.#decoding.label} is malformed: ${failure.message}`)
            : new ArtifactReaderFailure("limit", `${this.#decoding.label} exceeds a fixed limit: ${failure.message}`, failure.boundary === undefined ? {} : { boundary: failure.boundary });
    }
}

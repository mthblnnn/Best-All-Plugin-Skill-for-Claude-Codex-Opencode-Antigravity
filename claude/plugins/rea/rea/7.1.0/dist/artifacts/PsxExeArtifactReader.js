import { artifactExpansionBudgetBytes } from "../domain/artifactExpansionBudget.js";
import { ParseFailureError } from "../domain/parseFailure.js";
import { PSX_EXE_FORMAT, PSX_EXE_HEADER_BYTES, parsePsxExe, } from "../domain/psxExe.js";
import { artifactParseFailure, artifactReaderLimitFailure, } from "../resources/index.js";
import { createExactArtifactRead } from "./ArtifactFileRange.js";
import { PositionalArtifactReader, positionalRegionEntry, } from "./PositionalArtifactReader.js";
/**
 * PlayStation executable. Header facts come from the domain parser;
 * `header.bin` and `text.bin` are stored ranges. Nothing is executed or
 * patched, and a size disagreement stays a limitation.
 */
export class PsxExeArtifactReader extends PositionalArtifactReader {
    expandedBytes;
    format = PSX_EXE_FORMAT;
    constructor(path, admitted, expandedBytes) {
        super(path, "PS-X EXE", admitted);
        this.expandedBytes = expandedBytes;
    }
    async prepareEntries(signal) {
        const { handle, initial } = await this.verifyCarrier(signal);
        const fileSize = initial.size;
        let image;
        try {
            const read = createExactArtifactRead(this.format, handle, fileSize, signal);
            image = parsePsxExe(await read(0, Math.min(fileSize, PSX_EXE_HEADER_BYTES)), fileSize);
            this.assertOpen(signal);
        }
        catch (cause) {
            if (cause instanceof ParseFailureError)
                throw artifactParseFailure(cause, signal);
            throw cause;
        }
        const expansionBudget = this.expandedBytes ?? artifactExpansionBudgetBytes(fileSize);
        let declared = 0n;
        for (const region of image.entries)
            declared += BigInt(region.length);
        if (declared > BigInt(expansionBudget))
            throw artifactReaderLimitFailure("artifact_limits.expanded_bytes", expansionBudget, "bytes", declared, "memory");
        return {
            entries: image.entries.map((region) => positionalRegionEntry(region, this.format, region.metadata)),
            coverage: {
                status: image.limitations.length === 0 ? "complete" : "unknown",
                limitations: [...image.limitations],
            },
            formatMetadata: image.metadata,
        };
    }
}

import { artifactExpansionBudgetBytes } from "../domain/artifactExpansionBudget.js";
import { addGameBoyGlobalChecksum, GAME_BOY_FORMAT, GAME_BOY_HEADER_END, gameBoyRomRegions, parseGameBoyRom, } from "../domain/gameBoyRomHeader.js";
import { GBA_FORMAT, GBA_HEADER_BYTES, GBA_MULTIBOOT_HEADER_END, gbaRomRegions, parseGbaRom, } from "../domain/gbaRomHeader.js";
import { ParseFailureError } from "../domain/parseFailure.js";
import { artifactParseFailure, artifactReaderLimitFailure, } from "../resources/index.js";
import { createExactArtifactRead } from "./ArtifactFileRange.js";
import { PositionalArtifactReader, positionalRegionEntry, } from "./PositionalArtifactReader.js";
// The Game Boy global checksum sums the whole file in bounded reads.
const CHECKSUM_CHUNK_BYTES = 1024 * 1024;
/**
 * Shared shape of the Game Boy and Game Boy Advance readers: header facts
 * from the domain parser, and members that are stored ranges of the file.
 * Nothing is decrypted, decompressed or executed; checksum and logo
 * disagreements stay limitations.
 */
class HandheldRomArtifactReader extends PositionalArtifactReader {
    expandedBytes;
    constructor(path, label, admitted, expandedBytes) {
        super(path, label, admitted);
        this.expandedBytes = expandedBytes;
    }
    async prepareEntries(signal) {
        const { handle, initial } = await this.verifyCarrier(signal);
        const fileSize = initial.size;
        // The members follow from the size alone, so the allowance is charged
        // before the Game Boy checksum reads the whole file.
        if (fileSize >= this.headerEnd)
            this.#admitMembers(fileSize);
        let image;
        try {
            image = await this.parse(createExactArtifactRead(this.format, handle, fileSize, signal), fileSize, signal);
            this.assertOpen(signal);
        }
        catch (cause) {
            if (cause instanceof ParseFailureError)
                throw artifactParseFailure(cause, signal);
            throw cause;
        }
        return {
            entries: image.entries.map((region) => positionalRegionEntry(region, this.format, region.metadata)),
            coverage: {
                status: image.limitations.length === 0 ? "complete" : "unknown",
                limitations: [...image.limitations],
            },
            formatMetadata: image.metadata,
        };
    }
    /** The program member repeats the header range; each is hashed separately. */
    #admitMembers(fileSize) {
        const expansionBudget = this.expandedBytes ?? artifactExpansionBudgetBytes(fileSize);
        let declared = 0n;
        for (const region of this.memberRegions(fileSize))
            declared += BigInt(region.length);
        if (declared > BigInt(expansionBudget))
            throw artifactReaderLimitFailure("artifact_limits.expanded_bytes", expansionBudget, "bytes", declared, "memory");
    }
}
/**
 * Game Boy and Game Boy Color cartridge ROM. `header.bin` is 0x100..0x150 and
 * `program.bin` is the whole file. The global checksum is summed over the
 * file in bounded reads.
 */
export class GameBoyRomArtifactReader extends HandheldRomArtifactReader {
    format = GAME_BOY_FORMAT;
    constructor(path, admitted, expandedBytes) {
        super(path, "Game Boy ROM", admitted, expandedBytes);
    }
    headerEnd = GAME_BOY_HEADER_END;
    memberRegions(fileSize) {
        return gameBoyRomRegions(fileSize);
    }
    async parse(read, fileSize, signal) {
        const header = await read(0, Math.min(fileSize, GAME_BOY_HEADER_END));
        let sum = 0;
        if (fileSize >= GAME_BOY_HEADER_END)
            for (let offset = 0; offset < fileSize; offset += CHECKSUM_CHUNK_BYTES) {
                this.assertOpen(signal);
                const length = Math.min(CHECKSUM_CHUNK_BYTES, fileSize - offset);
                sum = addGameBoyGlobalChecksum(sum, await read(offset, length), offset);
            }
        return parseGameBoyRom(header, fileSize, sum);
    }
}
/**
 * Game Boy Advance cartridge ROM. `header.bin` is 0x00..0xC0 and
 * `program.bin` is the whole file.
 */
export class GbaRomArtifactReader extends HandheldRomArtifactReader {
    format = GBA_FORMAT;
    constructor(path, admitted, expandedBytes) {
        super(path, "Game Boy Advance ROM", admitted, expandedBytes);
    }
    headerEnd = GBA_HEADER_BYTES;
    memberRegions(fileSize) {
        return gbaRomRegions(fileSize);
    }
    async parse(read, fileSize) {
        return parseGbaRom(await read(0, Math.min(fileSize, GBA_MULTIBOOT_HEADER_END)), fileSize);
    }
}

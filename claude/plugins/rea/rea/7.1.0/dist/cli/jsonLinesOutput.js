import { constants } from "node:buffer";
import { estimateTokenCount } from "tokenx";
import { AnalysisResourceConstraintError } from "../domain/analysisErrorCore.js";
import { projectAnalysisError, } from "../domain/analysisErrorProjection.js";
import { jsonLineParts, jsonLinesErrorRecord, jsonLinesParts, jsonLinesRecords, prepareJsonLines, } from "./jsonLines.js";
import { writeJsonOutput, writeOutputParts, writeOutputText, } from "./jsonOutput.js";
import { retainCliPublicationOnError } from "./cliEvidencePublication.js";
/** Render one already classified result, sharing a plan for output and counting. */
export const writeCliJsonLines = async (options, destination) => {
    const { source, selected, operationFailure } = options;
    const meta = {
        command: options.command,
        duration: options.duration,
        ...(options.cliControls === undefined
            ? {}
            : { cli_controls: { ...options.cliControls } }),
    };
    const envelope = (data) => options.fullOutput ? { ok: true, data, meta } : data;
    const writeFailure = (error) => writeJsonOutput(jsonLinesErrorRecord(options.fullOutput ? { ok: false, error, meta } : error), destination, "jsonl");
    if (operationFailure !== undefined) {
        await writeFailure(operationFailure);
        return undefined;
    }
    const plan = prepareJsonLines(envelope(selected), {
        command: options.command,
        source: envelope(source),
        ...(options.filterOutput === undefined
            ? {}
            : { filter: options.filterOutput }),
        ...(options.filterPaths === undefined
            ? {}
            : { filterPaths: options.filterPaths }),
        fullOutput: options.fullOutput,
    });
    if (!plan.ok) {
        const error = projectAnalysisError(retainCliPublicationOnError(plan.error));
        await writeFailure(error);
        return error;
    }
    if (!options.tokenCount) {
        await writeOutputParts(destination, jsonLinesParts(plan.value));
        return undefined;
    }
    let count = 0;
    for (const record of jsonLinesRecords(plan.value)) {
        let characters = 0;
        for (const part of jsonLineParts(record))
            characters += part.length;
        if (characters > constants.MAX_STRING_LENGTH) {
            const error = projectAnalysisError(retainCliPublicationOnError(new AnalysisResourceConstraintError(options.command, "memory", "A JSON Lines record exceeds the token estimator's runtime string limit.", {
                formatted_characters: characters,
                max_string_characters: constants.MAX_STRING_LENGTH,
            }, {
                remediationAction: "Remove --token-count to stream the records, or select smaller fields with --filter-output.",
            })));
            await writeFailure(error);
            return error;
        }
        // Newlines split tokenx segments, so summing complete lines is
        // identical to estimating the emitted stream, with one-line memory.
        count += estimateTokenCount([...jsonLineParts(record)].join(""));
    }
    await writeOutputText(destination, `${count}\n`);
    return undefined;
};

import { z } from "zod";
import { byteBoundedList } from "../boundedList.js";
import { peResourcesSchema, } from "../native/peResources.js";
import { artifactSummaryView } from "./analysisViewBase.js";
import { createSummaryReportProjector } from "./analysisViewParent.js";
/**
 * Serialized bytes each count list may use. Named types and languages are
 * caller bytes, so a list is bounded; the two lists together stay within half
 * the default 32 KiB agent result budget.
 */
const COUNT_LIST_BYTES = 8 * 1024;
const count = z.int().nonnegative();
/** A resource identity without its file location: a numeric ID or exact UTF-16 name. */
const identitySchema = z.discriminatedUnion("kind", [
    z.strictObject({ kind: z.literal("id"), id: count }),
    z.strictObject({
        kind: z.literal("name"),
        name: z.string(),
        utf16le_hex: z.string(),
    }),
]);
const countList = (row, description) => z
    .strictObject({ items: z.array(row), omitted: count })
    .describe(`${description} in first-seen resource order, within ${String(COUNT_LIST_BYTES)} serialized bytes; omitted counts the rest, which inspect_analysis_view evidence-json pages with the complete Evidence`);
/** Image identity, coverage and counts; directory, resource and icon rows stay in the parent. */
export const peResourcesSummarySchema = peResourcesSchema
    .pick({
    artifact: true,
    format: true,
    machine: true,
    directory: true,
    coverage: true,
})
    .extend({
    directory_count: count,
    resource_count: count,
    icon_group_count: count,
    types: countList(z.strictObject({ type: identitySchema, resource_count: count }), "Resource counts by type"),
    languages: countList(z.strictObject({ language: identitySchema, resource_count: count }), "Resource counts by language"),
    limitation_count: count,
});
const summaryIdentity = (identity) => identity.kind === "id"
    ? identity
    : {
        kind: "name",
        name: identity.name,
        utf16le_hex: identity.utf16le_hex,
    };
/** Count resources per identity; names are keyed by their exact UTF-16 bytes. */
const countBy = (resources, key) => {
    const counts = new Map();
    for (const resource of resources) {
        const identity = resource[key];
        const id = identity.kind === "id"
            ? `id:${String(identity.id)}`
            : `name:${identity.utf16le_hex}`;
        const entry = counts.get(id);
        if (entry === undefined)
            counts.set(id, {
                [key]: summaryIdentity(identity),
                resource_count: 1,
            });
        else
            entry.resource_count += 1;
    }
    return byteBoundedList([...counts.values()], COUNT_LIST_BYTES);
};
/** Summarize retained PE resource facts without reopening the image. */
export const projectPeResourcesView = createSummaryReportProjector(peResourcesSchema, "PE resource Evidence supports the summary view.", (parent, view, report) => {
    const summary = {
        artifact: report.artifact,
        format: report.format,
        machine: report.machine,
        directory: report.directory,
        coverage: report.coverage,
        directory_count: report.directories.length,
        resource_count: report.resources.length,
        icon_group_count: report.icon_groups.length,
        types: countBy(report.resources, "type"),
        languages: countBy(report.resources, "language"),
        limitation_count: report.limitations.length,
    };
    return artifactSummaryView(parent, view, {
        operation: "inspect_pe_resources",
        summary,
        examined: report.resources.length,
        reportLimitations: report.limitations,
    });
});

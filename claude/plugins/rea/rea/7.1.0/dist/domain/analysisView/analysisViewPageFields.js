import { z } from "zod";
/** Request fields for views that default to the first 64 rows. */
export const analysisViewPageFields = (kind) => ({
    kind: z.literal(kind),
    offset: z.int().nonnegative().default(0),
    limit: z.int().positive().default(64),
});
/** Strict array-item pages, with the producer's exact item validator. */
export const facetPage = (facet, items) => z.strictObject({ facet: z.literal(facet), items });
/** An optional nonempty filter of exact names or name prefixes. */
export const nameFilter = (description) => z.array(z.string().min(1)).min(1).optional().describe(description);

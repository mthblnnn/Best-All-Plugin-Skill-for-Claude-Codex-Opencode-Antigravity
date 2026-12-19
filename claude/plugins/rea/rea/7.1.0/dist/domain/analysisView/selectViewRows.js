export const indexedRow = (row, source_index) => ({
    ...row,
    source_index,
});
export const anomalyRow = (anomaly, source_index) => ({
    anomaly,
    source_index,
});
/** An omitted filter admits every value; an empty filter admits none. */
export const filterSet = (values) => values === undefined ? undefined : new Set(values);
/** Match all specified string filters without scanning rows when none apply. */
export const matchingViewFields = (filters) => {
    const activeFilters = filters.flatMap(([key, values]) => values === undefined ? [] : [[key, new Set(values)]]);
    return activeFilters.length === 0
        ? undefined
        : (row) => {
            for (let i = 0; i < activeFilters.length; i += 1) {
                const [key, selected] = activeFilters[i];
                const value = row[key];
                if (typeof value !== "string" || !selected.has(value))
                    return false;
            }
            return true;
        };
};
/** Keep explicit candidates within the collection, in original row order. */
export const orderedViewRowIndices = (rowCount, candidateIndices) => {
    const ordered = [];
    for (const index of candidateIndices) {
        if (Number.isInteger(index) && index >= 0 && index < rowCount)
            ordered.push(index);
    }
    return ordered.sort((left, right) => left - right);
};
/** Page in source order unless given an ordered array of valid, unique source indices. */
export const selectViewRows = (rows, view, matches, project, candidateIndices) => {
    const ordered = candidateIndices !== undefined && "has" in candidateIndices
        ? orderedViewRowIndices(rows.length, candidateIndices)
        : candidateIndices;
    const count = ordered?.length ?? rows.length;
    const selected = [];
    if (matches === undefined) {
        const start = Math.max(0, view.offset);
        const end = Math.min(count, start + Math.max(0, view.limit));
        for (let position = start; position < end; position += 1) {
            const index = ordered?.[position] ?? position;
            selected.push(project(rows[index], index));
        }
        return { rows: selected, total: count };
    }
    let total = 0;
    for (let position = 0; position < count; position += 1) {
        const index = ordered?.[position] ?? position;
        const row = rows[index];
        if (!matches(row, index))
            continue;
        if (total >= view.offset && selected.length < view.limit)
            selected.push(project(row, index));
        total++;
    }
    return { rows: selected, total };
};
/** Copy only own properties named in `fields` without allocating `Object.entries(row)`. */
export const pickFields = (row, fields) => {
    const picked = {};
    for (const field of fields) {
        if (Object.hasOwn(row, field))
            picked[field] = row[field];
    }
    return picked;
};
/** Select own row fields in source order. An omitted selection copies the row. */
export const pickSourceOrderedFields = (row, fields) => {
    if (fields === undefined)
        return { ...row };
    const out = {};
    for (const key of Object.keys(row))
        if (fields.has(String(key)))
            out[key] = row[key];
    return out;
};

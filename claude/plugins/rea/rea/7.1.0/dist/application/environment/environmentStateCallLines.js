import { ownMember, allLines, collectionPathOf, collectionMatch, segmentsOf, } from "../../domain/analysisView/environmentStateRules.js";
import { pagesOnly } from "../../domain/analysisView/environmentStatePaging.js";
import { selectReplayExchange, selectsRecordedLine, } from "./environmentReplay.js";
import { environmentToolArguments } from "./environmentTools.js";
/** A call's path segments: template literals and supplied values, or undefined when a path argument is missing. */
export const callSegments = (tool, args) => {
    const names = environmentToolArguments(tool).path;
    const params = new Map(tool.params.map((param) => [param.index, param]));
    const segments = [];
    // Use the collection's path parser so repeated separators remain meaningful.
    for (const [index, text] of segmentsOf(tool.path_template).entries()) {
        const param = params.get(index);
        if (param === undefined) {
            segments.push({ text, supplied: false });
            continue;
        }
        const value = ownMember(args, names.get(param.name) ?? param.name);
        if (typeof value !== "string")
            return undefined;
        segments.push({ text: value, supplied: true });
    }
    return segments;
};
/** The checked recorded line a list or document call names exactly, chosen among them as replay chooses; later or filtered recordings never qualify. */
export const checkedLine = (source, tool, checked, args, observedQuery) => {
    const eligible = new Set();
    for (const ordinal of checked) {
        const exchange = source.exchanges.get(ordinal);
        if (exchange !== undefined &&
            selectsRecordedLine(tool, exchange, args, observedQuery))
            eligible.add(ordinal);
    }
    return selectReplayExchange(tool, source.exchanges, args, {
        observedQuery,
        eligibleOrdinals: eligible,
    });
};
/** A call's query arguments by parameter name. */
export const callQuery = (tool, args) => new Map([...environmentToolArguments(tool).query].flatMap(([name, argument]) => {
    const value = ownMember(args, argument);
    return value === undefined ? [] : [[name, String(value)]];
}));
/** Choose a checked line from the named collection, preferring a paging-only line for unfiltered calls. */
export const fallbackListLine = (source, tool, view, args, observedQuery) => {
    const segments = callSegments(tool, args);
    if (segments === undefined)
        return undefined;
    const wholeLines = allLines(view);
    const selectLine = (ordinals, pagingOnly) => {
        const lines = new Map();
        for (const ordinal of ordinals) {
            const exchange = source.exchanges.get(ordinal);
            if (exchange !== undefined &&
                (!pagingOnly || pagesOnly(exchange.query ?? undefined)) &&
                collectionMatch(collectionPathOf(exchange, false), segments) !==
                    undefined)
                lines.set(ordinal, exchange);
        }
        return selectReplayExchange(tool, lines, args, { observedQuery })?.exchange;
    };
    const suppliedQuery = callQuery(tool, args);
    if (suppliedQuery.size === 0) {
        const unfiltered = selectLine(wholeLines, true);
        if (unfiltered !== undefined)
            return unfiltered;
    }
    const query = view.query;
    if (query === undefined ||
        [...suppliedQuery.keys()].some((name) => !Object.hasOwn(query.parameters, name)))
        return undefined;
    return selectLine([...query.record_ordinals, ...wholeLines], false);
};

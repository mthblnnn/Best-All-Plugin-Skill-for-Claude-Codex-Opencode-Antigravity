import { classifyProviderFailure, } from "../providers/classifyProviderFailure.js";
import { CDP_BROWSER_PROVIDER_IDENTITY } from "../domain/comparisonEvidenceIdentity.js";
import { comparePngScreenshots } from "../domain/pngVisualDiff.js";
import { ProviderAdapterError } from "../domain/providerAdapterError.js";
import { BrowserObservationError } from "../domain/browserObservationError.js";
import { webBundleAcquisitionPartialObservationSchema, webBundleAnalysisSchema, } from "../domain/webBundleAnalysis.js";
import { webObservationSessionSchema, } from "../domain/browserSession.js";
import { webMcpDiscoverySchema, } from "../domain/webMcpDiscovery.js";
import { browserCaptureComparisonSchema, compareBrowserCaptures, } from "../domain/browserCaptureComparison.js";
import { webScreenshotSchema, webScreenshotDiffSchema, } from "../domain/webScreenshot.js";
import { AnalysisCapabilityUnavailableError, AnalysisInputError, AnalysisOutputError, cancelledBy, } from "../domain/analysisErrorCore.js";
import { AnalysisError } from "../domain/analysisErrorBase.js";
import { err, ok } from "../domain/result.js";
import { createBrowserEvidence } from "./BrowserEvidence.js";
import { admitBrowserCaptureComparison, resolveBrowserCaptureComparison, } from "./browserCaptureComparisonSources.js";
import { jsonValueSchema } from "../domain/jsonValue.js";
import { completeProviderEvidence, keepIncompleteObservation, } from "./ProviderOperationExecution.js";
import { browserTargetListSchema, webPageInspectionSchema, } from "../domain/browserObservationSchemas.js";
/** Each completed provider response is admitted by its own operation contract. */
const browserResultSchemas = {
    list_browser_targets: browserTargetListSchema,
    inspect_web_page: webPageInspectionSchema,
    analyze_web_bundle: webBundleAnalysisSchema,
    observe_web_session: webObservationSessionSchema,
    discover_webmcp_tools: webMcpDiscoverySchema,
    capture_web_screenshot: webScreenshotSchema,
    compare_web_captures: browserCaptureComparisonSchema,
    compare_web_screenshots: webScreenshotDiffSchema,
};
/** List browser targets within the endpoint and origin scope in the request. */
export const listBrowserTargets = completedBrowserObservation("list_browser_targets", (provider, input, options) => provider.listTargets(input, options));
/** Inspect one page within the endpoint and origin scope in the request. */
export const inspectWebPage = async (browser, input, options = {}) => {
    const ready = requireBrowser(browser, "inspect_web_page", options);
    if (!ready.ok)
        return ready;
    const result = await ready.value.inspectPage(input, options);
    if (!result.ok)
        return retainBrowserObservation(result.error, input, ready.value, "inspect_web_page");
    return result.ok
        ? browserEvidence("inspect_web_page", input, result.value, ready.value.identity(), options)
        : result;
};
/** Capture requested sources and derive static web-bundle evidence. */
export const analyzeWebBundle = async (browser, input, options = {}) => {
    const ready = requireBrowser(browser, "analyze_web_bundle", options);
    if (!ready.ok)
        return ready;
    const analyzed = await ready.value.analyzeBundle(input, options);
    if (!analyzed.ok)
        return retainBrowserObservation(analyzed.error, input, ready.value, "analyze_web_bundle");
    return browserEvidence("analyze_web_bundle", input, analyzed.value, ready.value.identity(), options);
};
/** Observe navigation caused by external user actions during one armed window. */
export const observeWebSession = completedBrowserObservation("observe_web_session", (provider, input, options) => provider.observeSession(input, options));
/** Discover WebMCP declarations without exposing an invocation surface. */
export const discoverWebMcpTools = completedBrowserObservation("discover_webmcp_tools", (provider, input, options) => provider.discoverWebMcpTools(input, options));
/**
 * Compare two already-normalized web captures without external access. Each
 * capture is inline or a retained Evidence reference from `lookup`; the
 * comparison links the retained records it read.
 */
export const compareWebCaptureEvidence = (request, lookup) => compareResolvedWebCaptures(() => admitBrowserCaptureComparison(request, lookup));
/** Compare a request its adapter already parsed, reusing its inline captures. */
export const compareParsedWebCaptureEvidence = (request, lookup) => compareResolvedWebCaptures(() => resolveBrowserCaptureComparison(request, lookup));
const compareResolvedWebCaptures = async (resolve) => {
    const resolved = resolve();
    if (!resolved.ok)
        return resolved;
    const { input, sources } = resolved.value;
    try {
        return browserEvidence("compare_web_captures", input, compareBrowserCaptures(input), CDP_BROWSER_PROVIDER_IDENTITY, {}, sources);
    }
    catch (cause) {
        return err(classifyProviderFailure(cause, comparisonFailureDialect("compare_web_captures")));
    }
};
/** Capture one visible-viewport screenshot for the requested target. */
export const captureWebScreenshot = completedBrowserObservation("capture_web_screenshot", (provider, input, options) => provider.captureScreenshot(input, options));
/** Compare two self-verifying PNG artifacts without external access. */
export const compareWebScreenshotEvidence = async (input) => {
    try {
        return browserEvidence("compare_web_screenshots", input, comparePngScreenshots(input), CDP_BROWSER_PROVIDER_IDENTITY, {});
    }
    catch (cause) {
        if (cause instanceof TypeError)
            return err(new AnalysisInputError("compare_web_screenshots", { cause }, [
                { path: [], reason: "invalid_format", message: cause.message },
            ]));
        return err(classifyProviderFailure(cause, comparisonFailureDialect("compare_web_screenshots")));
    }
};
const comparisonFailureDialect = (operation) => ({
    operation,
    providerId: CDP_BROWSER_PROVIDER_IDENTITY.id,
    attribute: (error) => error instanceof BrowserObservationError
        ? error.forOperation(operation)
        : error,
    unclassified: (cause, details) => new ProviderAdapterError(CDP_BROWSER_PROVIDER_IDENTITY.id, operation, {
        ...details,
        cause,
    }),
});
const requireBrowser = (browser, operation, options) => {
    if (browser === undefined)
        return err(new AnalysisCapabilityUnavailableError("rea-cdp-browser", operation, "browser observation provider is not configured"));
    if (options.signal?.aborted)
        return err(cancelledBy(operation, options.signal));
    return ok(browser);
};
function completedBrowserObservation(operation, observe) {
    return async (browser, input, options = {}) => {
        const ready = requireBrowser(browser, operation, options);
        if (!ready.ok)
            return ready;
        const observed = await observe(ready.value, input, options);
        return observed.ok
            ? browserEvidence(operation, input, observed.value, ready.value.identity(), options)
            : observed;
    };
}
const browserEvidence = (operation, input, result, provider, options, evidenceLinks) => {
    const json = jsonValueSchema.safeParse(result);
    if (!json.success)
        return err(new AnalysisOutputError(operation, "Browser provider returned non-JSON observation data.", {
            cause: json.error,
        }));
    // The JSON owner projects only source fields before named schemas inspect them.
    const report = browserResultSchemas[operation].safeParse(json.data);
    if (!report.success)
        return err(new AnalysisOutputError(operation, "Browser provider returned a malformed completed observation.", { cause: report.error }));
    return completeProviderEvidence(createBrowserEvidence(operation, input, {
        source: json.data,
        facts: report.data,
        ...(evidenceLinks === undefined ? {} : { evidenceLinks }),
    }, provider), options.signal);
};
const NON_JSON_BROWSER_OBSERVATION = "Browser provider retained a non-JSON incomplete observation.";
/** Promote completed page or bundle facts; keep only a JSON-safe incomplete observation. */
const retainBrowserObservation = (error, input, provider, errorOperation) => {
    // Project source JSON before interpreting any provider-owned discriminants.
    keepIncompleteObservation(error, errorOperation, NON_JSON_BROWSER_OBSERVATION);
    const seen = new Set();
    const promoted = new Map();
    let current = error;
    while (current !== undefined && !seen.has(current)) {
        seen.add(current);
        const partial = current.partialObservation;
        if (partial !== undefined) {
            const evidence = promoted.get(partial) ??
                promoteBrowserObservation(partial, input, provider, errorOperation);
            if (evidence !== undefined) {
                promoted.set(partial, evidence);
                current.partialObservation = evidence;
            }
        }
        current = current.cleanupPrimary;
    }
    return err(error);
};
/** Each cleanup owner can become the selected error after cleanup succeeds. */
const promoteBrowserObservation = (partial, input, provider, errorOperation) => {
    if (errorOperation === "analyze_web_bundle" &&
        "kind" in partial &&
        partial.kind === "web-bundle-acquisition") {
        const acquisition = webBundleAcquisitionPartialObservationSchema.safeParse(partial);
        if (acquisition.success) {
            return createBrowserEvidence("analyze_web_bundle", input, { source: jsonValueSchema.parse(partial), facts: acquisition.data }, provider.identity());
        }
    }
    if (errorOperation === "analyze_web_bundle" &&
        !("evidence_id" in partial) &&
        "observations" in partial &&
        "capture" in partial) {
        const bundle = webBundleAnalysisSchema.safeParse(partial);
        if (bundle.success) {
            return createBrowserEvidence("analyze_web_bundle", input, { source: jsonValueSchema.parse(partial), facts: bundle.data }, provider.identity());
        }
    }
    else if (!("evidence_id" in partial) &&
        "target" in partial &&
        "network" in partial &&
        "capture_window" in partial) {
        const inspection = webPageInspectionSchema.safeParse(partial);
        if (inspection.success) {
            const pageInput = "fetch_source_maps" in input
                ? (({ fetch_source_maps: _fetchSourceMaps, ...page }) => page)(input)
                : input;
            return createBrowserEvidence("inspect_web_page", pageInput, { source: jsonValueSchema.parse(partial), facts: inspection.data }, provider.identity());
        }
    }
    return undefined;
};

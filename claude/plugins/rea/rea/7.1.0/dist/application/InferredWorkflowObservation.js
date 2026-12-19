/** Observation fields shared by inferred workflows that link supporting Evidence. */
export const inferredWorkflowObservation = (result) => ({
    result,
    confidence: "inferred",
    authority: "analyst-inference",
    limitations: result.limitations,
    evidenceLinks: result.evidence_links,
});

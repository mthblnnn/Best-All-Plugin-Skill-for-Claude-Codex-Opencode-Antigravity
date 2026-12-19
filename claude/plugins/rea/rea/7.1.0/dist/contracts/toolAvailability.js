/** Optional integrations whose verified hosts exclude some platforms. */
export const HOST_RESTRICTED_FEATURES = [
    "packetCapture",
    "pcapCapture",
    "signalRecording",
    "evmInterface",
    "binaryLayout",
    "recordedCrash",
    "firmwareInspection",
    "firmwareExtraction",
    "javascriptRecovery",
    "persistentDebugger",
];
/**
 * The advertised statement of an `"active-target"` prerequisite. It is on
 * each such tool's description, not only in server instructions, so it
 * reaches clients that drop instructions or load one tool at a time.
 */
export const ACTIVE_TARGET_PREREQUISITE = "Needs an open target: call open_binary first.";
/** A tool's advertised description, ending with its declared prerequisite. */
export const describeToolPrerequisite = (description, availability) => availability === "active-target"
    ? `${description} ${ACTIVE_TARGET_PREREQUISITE}`
    : description;

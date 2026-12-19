/**
 * Replacement policy for a session output file. A caller's `overwrite: true`
 * never replaces the open target or the path the caller selected to open it.
 */
export const overwriteExceptOpenTarget = (overwrite, target) => overwrite && target !== undefined
    ? {
        exceptOpenTarget: target.callerInputPath === undefined
            ? [target.path]
            : [target.path, target.callerInputPath],
    }
    : overwrite;

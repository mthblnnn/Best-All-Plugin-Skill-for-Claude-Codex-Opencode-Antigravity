import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";

// dist/native/retryNativeRuntimeCleanup.js
var retryNativeRuntimeCleanup;
function init_retryNativeRuntimeCleanup() {
	return (init_retryNativeRuntimeCleanup = __esmMin((() => {
		retryNativeRuntimeCleanup = async (pending) => {
			const failures = [];
			for (const runtime of pending) {
				try {
					await runtime.close();
					pending.delete(runtime);
				} catch (cause) {
					failures.push({
						runtime,
						cause
					});
				}
			}
			return failures;
		};
	})))();
}

export { init_retryNativeRuntimeCleanup, retryNativeRuntimeCleanup };
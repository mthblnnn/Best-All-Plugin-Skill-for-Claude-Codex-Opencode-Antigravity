import { t as __esmMin } from "./rolldown-runtime-zzpX9XMs.js";

// dist/native/NativeOperationQueue.js
var NativeOperationQueue;
function init_NativeOperationQueue() {
	return (init_NativeOperationQueue = __esmMin((() => {
		NativeOperationQueue = class {
			#tail = Promise.resolve();
			run(operation) {
				const call = this.#tail.then(operation, operation);
				this.#tail = call.then(() => undefined, () => undefined);
				return call;
			}
		};
	})))();
}

export { init_NativeOperationQueue as n, NativeOperationQueue as t };
import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";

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

export { NativeOperationQueue, init_NativeOperationQueue };
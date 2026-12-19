/** Serialize native provider operations and let the next run follow a failure. */
export class NativeOperationQueue {
    #tail = Promise.resolve();
    run(operation) {
        const call = this.#tail.then(operation, operation);
        this.#tail = call.then(() => undefined, () => undefined);
        return call;
    }
}

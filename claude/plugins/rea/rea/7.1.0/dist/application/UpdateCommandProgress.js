import { Writable } from "node:stream";
import { finished } from "node:stream/promises";
/** Borrow a progress destination while owning backpressure and write acknowledgements. */
export class UpdateCommandProgress {
    destination;
    #streams = [];
    #sink;
    #finished;
    #closing;
    #failed = false;
    #pendingWrites = 0;
    #closed = false;
    #onDestinationError = (cause) => {
        this.#failDestination(cause);
    };
    #onDestinationClose = () => {
        this.#failDestination(new Error("progress destination closed before collection completed"));
    };
    constructor(destination) {
        this.destination = destination;
        this.#sink = new Writable({
            write: (chunk, encoding, callback) => {
                this.#pendingWrites++;
                destination.write(chunk, encoding, (cause) => {
                    this.#pendingWrites--;
                    callback(cause);
                    // A destination can emit its write error after invoking the callback.
                    setImmediate(() => this.#releaseDestination());
                });
            },
        });
        this.#finished = finished(this.#sink, { cleanup: true }).then(() => undefined, (cause) => {
            this.#failed = true;
            for (const stream of this.#streams) {
                stream.unpipe(this.#sink);
                stream.resume();
            }
            return cause instanceof Error ? cause : new Error(String(cause));
        });
        destination.on("error", this.#onDestinationError);
        destination.on("close", this.#onDestinationClose);
        if (destination.destroyed)
            this.#onDestinationClose();
    }
    pipe(stream) {
        this.#streams.push(stream);
        if (this.#failed)
            stream.resume();
        else
            stream.pipe(this.#sink, { end: false });
    }
    close() {
        this.#closing ??= this.#close();
        return this.#closing;
    }
    async #close() {
        for (const stream of this.#streams)
            stream.unpipe(this.#sink);
        this.#sink.end();
        try {
            return await this.#finished;
        }
        finally {
            this.#closed = true;
            setImmediate(() => this.#releaseDestination());
        }
    }
    #releaseDestination() {
        if (this.#closed && this.#pendingWrites === 0) {
            this.destination.off("error", this.#onDestinationError);
            this.destination.off("close", this.#onDestinationClose);
        }
    }
    #failDestination(cause) {
        // physical closure can precede a borrowed writer's acknowledgement. fail our
        // sink to release backpressure, retaining listeners until late writes settle.
        if (!this.#sink.destroyed && !this.#sink.writableFinished)
            this.#sink.destroy(cause);
    }
}

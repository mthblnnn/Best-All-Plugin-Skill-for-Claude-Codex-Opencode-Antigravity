import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { MAX_GHIDRA_DECOMPILE_TIMEOUT_SECONDS, MAX_NODE_TIMER_DELAY_MS, init_analysisResourceLimits } from "./cliOutput-BndVLmI3.js";
import { init_positiveDecimalInteger, positiveDecimalIntegerSchema } from "./budget-Bg4JEgzH.js";

// dist/config/providerStartupTimeout.js
var DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS, ghidraDecompileTimeoutSchema, providerStartupTimeoutSchema;
function init_providerStartupTimeout() {
	return (init_providerStartupTimeout = __esmMin((() => {
		init_analysisResourceLimits();
		init_positiveDecimalInteger();
		DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS = 12e4;
		ghidraDecompileTimeoutSchema = positiveDecimalIntegerSchema(1, MAX_GHIDRA_DECOMPILE_TIMEOUT_SECONDS, "must be a positive decimal integer");
		providerStartupTimeoutSchema = positiveDecimalIntegerSchema(1, MAX_NODE_TIMER_DELAY_MS, "must be a positive decimal integer");
	})))();
}

export { DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS, ghidraDecompileTimeoutSchema, init_providerStartupTimeout, providerStartupTimeoutSchema };
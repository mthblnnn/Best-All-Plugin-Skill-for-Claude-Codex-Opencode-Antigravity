import { t as __esmMin } from "./rolldown-runtime-zzpX9XMs.js";
import { a as init_analysisErrorBase, t as AnalysisError } from "./analysisErrorBase-N2KLuHo_.js";
import { a as init_configurationErrors, n as ConfigurationError } from "./configurationErrors-BhjMnffq.js";
import { n as init_result, r as ok, t as err } from "./result-B3m9PsPi.js";
import { _ as init_analysisErrorCore, l as AnalysisResourceConstraintError, u as AnalysisTargetFailureError } from "./analysisErrorCore-WEs19Qc0.js";
import { $ as MAXIMUM_WINDOWS_CHANGE_TIME_SETTLE_POLL_MS, A as DEFAULT_ZSTD_MAX_FRAMES, B as MAXIMUM_DEBUGGER_MAX_COMMAND_OUTPUT_BYTES, C as DEFAULT_KUNA_FUNCTION_TIMEOUT_MS, D as DEFAULT_PWNTOOLS_MAX_INPUT_BYTES, E as DEFAULT_NATIVE_MATCHING_REPRESENTATION_BYTES, F as MAXIMUM_BRIDGE_MAX_REQUEST_BYTES, G as MAXIMUM_GHIDRA_VALUE_FLOW_RECORDS, H as MAXIMUM_GHIDRA_INSTRUCTION_SEARCH_MAX_INSTRUCTIONS, I as MAXIMUM_BROWSER_TIMELINE_RETAINED_BYTES, J as MAXIMUM_NATIVE_MATCHING_REPRESENTATION_BYTES, K as MAXIMUM_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES, L as MAXIMUM_CAPTURE_DECODER_OLD_GENERATION_MIB, M as MAXIMUM_ASAR_MAX_HEADER_BYTES, N as MAXIMUM_ASAR_MAX_LISTING_BYTES, O as DEFAULT_REGEX_MATCHING_DEADLINE_MS, P as MAXIMUM_BRIDGE_MAX_REPLY_BYTES, Q as MAXIMUM_WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS, R as MAXIMUM_CAPTURE_PACKET_JSON_EXPANSION_BYTES, S as DEFAULT_JEB_MCP_TIMEOUT_MS, V as MAXIMUM_GHIDRA_DECOMPILE_PAYLOAD_MIB, X as MAXIMUM_REGEX_WORKER_HEAP_REQUEST_MIB, Y as MAXIMUM_PWNTOOLS_MAX_INPUT_BYTES, Z as MAXIMUM_WINDOWS_CHANGE_TIME_DRIFT_MS, _ as DEFAULT_GHIDRA_VALUE_FLOW_MAX_OPERATIONS, a as DEFAULT_BRIDGE_MAX_REPLY_BYTES, at as MINIMUM_BRIDGE_MAX_REQUEST_BYTES, b as DEFAULT_JADX_OPERATION_TIMEOUT_MS, c as DEFAULT_CAPTURE_PACKET_JSON_EXPANSION_BYTES, d as DEFAULT_DEBUGGER_MAX_COMMAND_OUTPUT_BYTES, et as MAXIMUM_ZSTD_MAX_FRAMES, f as DEFAULT_GHIDRA_INSTRUCTION_SEARCH_MAX_INSTRUCTIONS, g as DEFAULT_GHIDRA_VALUE_FLOW_MAX_EDGES, i as DEFAULT_ASAR_MAX_LISTING_BYTES, it as MINIMUM_BRIDGE_MAX_REPLY_BYTES, j as MAXIMUM_AGENT_RESULT_BUDGET_BYTES, k as DEFAULT_WINDOWS_CHANGE_TIME_DRIFT_MS, l as DEFAULT_CLI_RETAINED_EVIDENCE_BYTES, lt as init_analysisResourceLimits, m as DEFAULT_GHIDRA_STARTUP_TIMEOUT_MS, n as DEFAULT_AGENT_RESULT_BUDGET_BYTES, nt as MAX_NODE_TIMER_DELAY_MS, o as DEFAULT_BRIDGE_MAX_REQUEST_BYTES, ot as MINIMUM_CAPTURE_PACKET_JSON_EXPANSION_BYTES, r as DEFAULT_ASAR_MAX_HEADER_BYTES, rt as MINIMUM_AGENT_RESULT_BUDGET_BYTES, s as DEFAULT_BROWSER_TIMELINE_RETAINED_BYTES, tt as MAX_GHIDRA_DECOMPILE_TIMEOUT_SECONDS, u as DEFAULT_DEBUGGER_COMMAND_DEADLINE_MS, ut as timerDurationMsSchema, v as DEFAULT_HOPPER_CALLER_SCAN_BUDGET_MS, w as DEFAULT_KUNA_PROJECT_TIMEOUT_MS, x as DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES, y as DEFAULT_HOPPER_STARTUP_TIMEOUT_MS, z as MAXIMUM_CLI_RETAINED_EVIDENCE_BYTES } from "./analysisResourceLimits-CzgmpQov.js";
import { A as ParseFailureError, D as init_isRecord, Dt as knownCoverageStatusSchema, H as absoluteLocalPathStringSchema, P as init_parseFailure, R as reportedParseLimit, T as asRecord, Tt as init_coverage, U as init_localPath, g as ownedJsonValueSchema, l as init_jsonValue } from "./appendToMapList-42ByKf7P.js";
import { Lt as init_sha256Hex, Nt as digestSchema, Pt as init_digests, Rt as sha256Hex, o as digestCanonicalValue, s as init_canonicalDigest } from "./unicodeCodePointOrder-DD5GzL1q.js";
import { n as init_errorMessage, t as errorMessage } from "./errorMessage-BmqvKQNI.js";
import { i as isStrictUtf8, r as init_strictUtf8, t as decodeStrictUtf8 } from "./strictUtf8-3ShkkAFb.js";
import { posix } from "node:path";
import { z } from "zod";
import { constants } from "node:buffer";
import { AsyncLocalStorage } from "node:async_hooks";
import { compareNumber, isInteger, isSafeNumber } from "lossless-json";

// dist/domain/javascript/javascriptSemanticPrecision.js
var JAVASCRIPT_SEMANTIC_PRECISION_DEFAULTS, work, javaScriptSemanticPrecisionSchema, resolveJavaScriptSemanticPrecision;
function init_javascriptSemanticPrecision() {
	return (init_javascriptSemanticPrecision = __esmMin((() => {
		JAVASCRIPT_SEMANTIC_PRECISION_DEFAULTS = {
			primitive_candidates: 256,
			primitive_bytes: 1048576,
			expression_depth: 256,
			getter_expansions: 512,
			alias_selections: 512,
			wrapper_visits: 1e6,
			wrapper_depth: 128
		};
		work = z.number().int().min(1).max(Number.MAX_SAFE_INTEGER);
		javaScriptSemanticPrecisionSchema = z.strictObject({
			primitive_candidates: work.exactOptional(),
			primitive_bytes: work.exactOptional().describe(`Conservative JSON string-payload allowance per evaluated candidate set; default ${String(JAVASCRIPT_SEMANTIC_PRECISION_DEFAULTS.primitive_bytes)}. Admission charges six bytes per UTF-16 code unit plus quotes before creating concatenated strings, so ordinary ASCII can exhaust this estimate before its actual JSON encoding reaches the selected byte count. Independent of graph, checkpoint and worker-transfer budgets.`),
			expression_depth: work.exactOptional(),
			getter_expansions: work.exactOptional(),
			alias_selections: work.exactOptional(),
			wrapper_visits: work.exactOptional(),
			wrapper_depth: work.exactOptional()
		});
		resolveJavaScriptSemanticPrecision = (input) => input === undefined ? JAVASCRIPT_SEMANTIC_PRECISION_DEFAULTS : {
			...JAVASCRIPT_SEMANTIC_PRECISION_DEFAULTS,
			...input
		};
	})))();
}

// dist/domain/javascript/javascriptAnalysisResourceControls.js
var JAVASCRIPT_STATIC_FACT_BYTES, JAVASCRIPT_ANALYSIS_TRANSFER_RECORD_BYTES, JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS, JAVASCRIPT_WORKER_HEAP_MIB_MINIMUM, JAVASCRIPT_WORKER_HEAP_MIB_MAXIMUM, JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM, HEAP_DOES_NOT_RAISE, javaScriptWorkerHeapRemediation, JAVASCRIPT_PARENT_HEAP_NODE_OPTIONS, JAVASCRIPT_PARENT_RESULT_BUDGET_REMEDIATION, JAVASCRIPT_PARENT_CHECKPOINT_HEAP_REMEDIATION, javaScriptWorkerHeapExhaustionRecovery, semanticControl, semanticAdjustment, semanticCeilingControl, javaScriptSemanticCeilingCoverage, javaScriptAnalysisCoverageLimits, javaScriptAnalysisResourceControlsSchema;
function init_javascriptAnalysisResourceControls() {
	return (init_javascriptAnalysisResourceControls = __esmMin((() => {
		init_analysisResourceLimits();
		init_javascriptSemanticPrecision();
		JAVASCRIPT_STATIC_FACT_BYTES = 8 * 1024 * 1024;
		JAVASCRIPT_ANALYSIS_TRANSFER_RECORD_BYTES = 8 * 1024 * 1024;
		JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS = {
			heapMb: 1024,
			timeoutMs: 3e5,
			semanticNodes: 1e5,
			semanticNodesPerFile: 2e4,
			semanticUnknowns: 1e5,
			semanticUnknownsPerFile: 2e4
		};
		JAVASCRIPT_WORKER_HEAP_MIB_MINIMUM = 128;
		JAVASCRIPT_WORKER_HEAP_MIB_MAXIMUM = 16384;
		JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM = 1e6;
		HEAP_DOES_NOT_RAISE = "Raising max_heap_mb does not raise the parent result budget, transfer record or transfer file byte ceilings, the CLI/MCP process heap, or fixed parser limits.";
		javaScriptWorkerHeapRemediation = (heapMb) => {
			const bounds = `an integer from ${String(128)} to ${String(JAVASCRIPT_WORKER_HEAP_MIB_MAXIMUM)} (default ${String(JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.heapMb)} MiB)`;
			const adjustment = heapMb >= 16384 ? `max_heap_mb is already ${String(heapMb)} MiB, the maximum ${String(JAVASCRIPT_WORKER_HEAP_MIB_MAXIMUM)}. Do not increase it further.` : `Increase max_heap_mb, ${bounds}.`;
			return `${adjustment} The effective worker heap for this analysis is ${String(heapMb)} MiB. A changed max_heap_mb applies on the next analysis, which starts a new worker. It does not change a worker that is already running, and it does not require restarting the REA server. ${HEAP_DOES_NOT_RAISE} On Bun, V8 heap flags are ignored: Windows limits the analyzer's committed memory to max_heap_mb plus a 512 MiB reserve, and other Bun hosts enforce no analyzer heap limit.`;
		};
		JAVASCRIPT_PARENT_HEAP_NODE_OPTIONS = "On Node, set NODE_OPTIONS (for example --max-old-space-size=<MiB>) in the environment that starts the CLI or MCP server, then restart that process,";
		JAVASCRIPT_PARENT_RESULT_BUDGET_REMEDIATION = `This limit belongs to the parent result budget. That budget follows the parent V8 heap limit. Increasing max_heap_mb does not raise it. ${JAVASCRIPT_PARENT_HEAP_NODE_OPTIONS} to raise the parent heap and this budget. Use the retained static facts or analyze fewer source files.`;
		JAVASCRIPT_PARENT_CHECKPOINT_HEAP_REMEDIATION = `This limit belongs to the parent process heap. Increasing max_heap_mb does not raise it. max_heap_mb changes only the isolated analyzer, on the next analysis, by starting a new worker. ${JAVASCRIPT_PARENT_HEAP_NODE_OPTIONS} to raise the parent heap and admit this checkpoint.`;
		javaScriptWorkerHeapExhaustionRecovery = (input) => {
			if (input.heapFlagsEnforced) return {
				reason: `Owned JavaScript worker exhausted its ${String(input.heapMb)} MiB V8 old-space heap (max_heap_mb) while analyzing ${input.path} during ${input.phase}`,
				remediationAction: javaScriptWorkerHeapRemediation(input.heapMb)
			};
			return {
				reason: `Owned JavaScript worker ran out of memory while analyzing ${input.path} during ${input.phase}. Bun ignores the V8 old-space flag, so this exit is not the configured max_heap_mb limit of ${String(input.heapMb)} MiB.`,
				remediationAction: "Bun ignores V8 heap flags, so raising max_heap_mb does not change this exit. Windows limits the analyzer's committed memory to max_heap_mb plus a 512 MiB reserve and reports that separately as a process memory limit. Other Bun hosts enforce no analyzer heap limit. Reduce the analysis instead of increasing max_heap_mb."
			};
		};
		semanticControl = {
			nodes: {
				total: "max_semantic_nodes",
				perFile: "max_semantic_nodes_per_file",
				ceiling: "semantic_graph_node_ceiling",
				fileCeiling: "semantic_graph_file_node_ceiling",
				totalDefault: JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.semanticNodes,
				perFileDefault: JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.semanticNodesPerFile,
				doesNotRaise: "max_semantic_unknowns, max_heap_mb, transfer ceilings, or the parent result budget"
			},
			unknowns: {
				total: "max_semantic_unknowns",
				perFile: "max_semantic_unknowns_per_file",
				ceiling: "semantic_graph_unknown_ceiling",
				fileCeiling: "semantic_graph_file_unknown_ceiling",
				totalDefault: JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.semanticUnknowns,
				perFileDefault: JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.semanticUnknownsPerFile,
				doesNotRaise: "max_semantic_nodes, max_heap_mb, transfer ceilings, or the parent result budget"
			}
		};
		semanticAdjustment = (name, value, fallback) => value >= 1e6 ? `${name} is already ${String(value)}, the maximum ${String(JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM)}. Do not increase it further.` : `${name} is ${String(value)} (default ${String(fallback)}; an integer from 1 to ${String(JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM)})`;
		semanticCeilingControl = (parameter, value, fallback) => ({
			control_kind: "parameter",
			parameter,
			effective_value: value,
			unit: "count",
			minimum: 1,
			maximum: JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM,
			default_value: fallback,
			applies_at: "next_call"
		});
		javaScriptSemanticCeilingCoverage = (kind, total, perFile, reached) => {
			const control = semanticControl[kind];
			const limits = [
				{
					name: control.ceiling,
					value: total,
					unit: "items"
				},
				{
					name: control.fileCeiling,
					value: perFile,
					unit: "items"
				},
				{
					name: control.total,
					value: total,
					unit: "items"
				},
				{
					name: control.perFile,
					value: perFile,
					unit: "items"
				}
			];
			const reachedControls = [...reached.total ? [{
				name: control.total,
				value: total,
				fallback: control.totalDefault
			}] : [], ...reached.perFile ? [{
				name: control.perFile,
				value: perFile,
				fallback: control.perFileDefault
			}] : []];
			if (reachedControls.length === 0) throw new RangeError("Semantic ceiling coverage requires a ceiling that stopped retention");
			const reachedText = reachedControls.map((item) => semanticAdjustment(item.name, item.value, item.fallback)).join(" and ");
			const names = reachedControls.map((item) => item.name).join(" and ");
			const raising = reachedControls.length === 1 ? "Raising it" : "Raising them";
			const limitation = `Semantic ${kind === "nodes" ? "node" : "unknown"} retention reached ${reachedText}. Set ${names} on the next analyze_javascript_application call; coverage.controls records ${reachedControls.length === 1 ? "it" : "them"}. The change applies to that next analysis and does not restart the worker or the REA server. ${raising} does not raise ${control.doesNotRaise}. Coverage reports the same effective values as ${control.ceiling} and ${control.fileCeiling}.`;
			const controls = reachedControls.map((item) => semanticCeilingControl(item.name, item.value, item.fallback));
			return {
				limits,
				controls,
				limitation
			};
		};
		javaScriptAnalysisCoverageLimits = (limits) => {
			const result = [];
			for (const key of [
				"worker_heap_limit_bytes",
				"worker_process_memory_limit_bytes",
				"worker_timeout_ms",
				"parent_result_budget_bytes",
				"parent_available_result_budget_bytes",
				"semantic_result_budget_bytes",
				"transfer_record_bytes",
				"transfer_file_bytes"
			]) {
				const value = limits?.[key];
				if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) continue;
				result.push({
					name: `javascript_analysis_${key}`,
					value,
					unit: key.endsWith("_ms") ? "milliseconds" : "bytes"
				});
			}
			return result;
		};
		javaScriptAnalysisResourceControlsSchema = z.strictObject({
			semantic_analysis: z.enum(["complete", "structure-only"]).optional().describe("complete (default) parses, static-analyzes and semantic-analyzes every selected source. structure-only returns static and application-graph facts without semantic analysis: no semantic IR, semantic graph or semantic traces are produced, which bounds large-application analysis time and retention; request complete analysis of selected sources afterwards for semantic detail."),
			semantic_precision: javaScriptSemanticPrecisionSchema.optional().describe(`Per-source evaluator budgets. Omitted fields preserve defaults: ${Object.entries(JAVASCRIPT_SEMANTIC_PRECISION_DEFAULTS).map(([name, value]) => `${name} ${String(value)}`).join(", ")}. Raising these does not raise graph retention, worker memory, transfer or parent result budgets; cyclic and unsupported values remain unknown.`),
			max_semantic_nodes: z.number().int().min(1).max(JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM).optional().describe("Maximum retained semantic nodes across the application; defaults to 100000. Worker heap and parent result admission remain enforced."),
			max_semantic_nodes_per_file: z.number().int().min(1).max(JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM).optional().describe("Maximum retained semantic nodes per source file; defaults to 20000, additionally bounded by max_semantic_nodes and memory/transfer limits."),
			max_semantic_unknowns: z.number().int().min(1).max(JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM).optional().describe("Maximum retained semantic unknown records across the application; defaults to 100000. Omitted emission occurrences are counted by family and reason."),
			max_semantic_unknowns_per_file: z.number().int().min(1).max(JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM).optional().describe("Maximum retained semantic unknown records per source file; defaults to 20000, additionally bounded by max_semantic_unknowns and memory/transfer limits."),
			max_heap_mb: z.number().int().min(128).max(JAVASCRIPT_WORKER_HEAP_MIB_MAXIMUM).optional().describe("Maximum V8 old-space heap in MiB for the isolated JavaScript source analyzer; defaults to 1024. This does not change the CLI/MCP process heap. When REA runs on Bun, which ignores V8 heap flags, Windows instead limits the analyzer's committed memory to this budget plus a 512 MiB runtime reserve; other Bun hosts enforce no limit."),
			analysis_timeout_ms: timerDurationMsSchema.optional().describe("Maximum startup, analysis and transfer time per JavaScript source, in milliseconds; defaults to 300000. On timeout, return collected partial Evidence and stop the analysis.")
		});
	})))();
}

// dist/domain/parameterBudget.js
var parameterBudgetSchema, parameterBudgetLimit, parameterBudgetLimitFor, parameterBudgetDefaultsFor;
function init_parameterBudget() {
	return (init_parameterBudget = __esmMin((() => {
		parameterBudgetSchema = (budget) => z.number().int().min(budget.minimum).max(budget.maximum).default(budget.default_value);
		parameterBudgetLimit = (parameter, budget, effectiveValue, requiredValue) => ({
			control_kind: "parameter",
			parameter,
			effective_value: effectiveValue,
			unit: budget.unit,
			minimum: budget.minimum,
			maximum: budget.maximum,
			default_value: budget.default_value,
			applies_at: "next_call",
			...typeof requiredValue === "number" ? { required_value: requiredValue } : {}
		});
		parameterBudgetLimitFor = (budgets) => (parameter, effectiveValue, requiredValue) => parameterBudgetLimit(parameter, budgets[parameter], effectiveValue, requiredValue);
		parameterBudgetDefaultsFor = (budgets) => (selected) => {
			const resolved = {};
			for (const key of Object.keys(budgets)) resolved[key] = selected?.[key] ?? budgets[key].default_value;
			return resolved;
		};
	})))();
}

// dist/domain/wasm/wasmInterface.js
var kind, valueType, limit, signature, wasmInterfaceSchema, DEFAULT_WASM_INTERFACE_REPRESENTATION_BYTES, MAX_WASM_INTERFACE_REPRESENTATION_BYTES, WASM_INTERFACE_BYTE_BUDGET, wasmInterfaceByteBudgetLimit, wasmInterfaceByteBudgetSchema, wasmInterfaceEntryRepresentationBytes;
function init_wasmInterface() {
	return (init_wasmInterface = __esmMin((() => {
		init_coverage();
		init_parameterBudget();
		kind = z.enum([
			"func",
			"table",
			"memory",
			"global",
			"tag",
			"unknown"
		]);
		valueType = z.enum([
			"i32",
			"i64",
			"f32",
			"f64",
			"v128",
			"funcref",
			"externref"
		]);
		limit = z.string().regex(/^(?:0|[1-9][0-9]*)$/u);
		signature = z.discriminatedUnion("kind", [
			z.object({
				kind: z.literal("func"),
				params: z.array(valueType),
				results: z.array(valueType)
			}),
			z.object({
				kind: z.literal("tag"),
				params: z.array(valueType),
				results: z.array(valueType)
			}),
			z.object({
				kind: z.literal("table"),
				element: z.enum(["funcref", "externref"]),
				address_type: z.enum(["i32", "i64"]),
				minimum: limit,
				maximum: limit.nullable(),
				shared: z.boolean()
			}),
			z.object({
				kind: z.literal("memory"),
				page_size: limit,
				address_type: z.enum(["i32", "i64"]),
				minimum: limit,
				maximum: limit.nullable(),
				shared: z.boolean()
			}),
			z.object({
				kind: z.literal("global"),
				value_type: valueType,
				mutable: z.boolean()
			})
		]);
		wasmInterfaceSchema = z.object({
			state: knownCoverageStatusSchema,
			entries: z.array(z.object({
				direction: z.enum(["import", "export"]),
				module: z.string().nullable(),
				name: z.string(),
				kind,
				index: z.int().nonnegative().max(0xffffffff).nullable(),
				signature: signature.nullable(),
				wat_form: z.string(),
				issue: z.string().nullable()
			}).superRefine((entry, context) => {
				if (entry.direction === "export" && entry.module !== null || entry.direction === "import" && entry.module === null) context.addIssue({
					code: "custom",
					message: "Interface direction does not match module-name presence"
				});
				if (entry.signature !== null && entry.signature.kind !== entry.kind) context.addIssue({
					code: "custom",
					message: "Interface kind does not match its typed signature"
				});
			})),
			issues: z.array(z.string())
		});
		DEFAULT_WASM_INTERFACE_REPRESENTATION_BYTES = 32 * 1024 * 1024;
		MAX_WASM_INTERFACE_REPRESENTATION_BYTES = constants.MAX_STRING_LENGTH;
		WASM_INTERFACE_BYTE_BUDGET = {
			minimum: 1,
			maximum: MAX_WASM_INTERFACE_REPRESENTATION_BYTES,
			default_value: DEFAULT_WASM_INTERFACE_REPRESENTATION_BYTES,
			unit: "bytes"
		};
		wasmInterfaceByteBudgetLimit = (effectiveValue) => parameterBudgetLimit("max_interface_bytes", WASM_INTERFACE_BYTE_BUDGET, effectiveValue);
		wasmInterfaceByteBudgetSchema = z.number().int().min(WASM_INTERFACE_BYTE_BUDGET.minimum).max(WASM_INTERFACE_BYTE_BUDGET.maximum).exactOptional().describe(`Typed interface representation admission in bytes (default ${String(WASM_INTERFACE_BYTE_BUDGET.default_value)}, range ${String(WASM_INTERFACE_BYTE_BUDGET.minimum)}..${String(WASM_INTERFACE_BYTE_BUDGET.maximum)}; maximum follows the runtime string ceiling). Applies on the next inspection or comparison without restart. Raising this does not restore facts omitted from previously produced partial Evidence; inspect again with a larger producer budget first.`);
		wasmInterfaceEntryRepresentationBytes = (entry) => {
			let bytes = 1024 + [
				entry.module,
				entry.name,
				entry.wat_form,
				entry.issue
			].reduce((sum, value) => sum + (value?.length ?? 0) * 6, 0);
			const signature = entry.signature;
			if (signature?.kind === "func" || signature?.kind === "tag") bytes += (signature.params.length + signature.results.length) * 16;
			else if (signature !== null) {
				for (const value of Object.values(signature)) if (typeof value === "string") bytes += value.length * 6;
			}
			return bytes;
		};
	})))();
}

// dist/domain/wasm/wasmArtifact.js
var WABT_VERSION, WABT_ACCEPTED_RANGE, WABT_RELEASE_LINE, WABT_MINIMUM_PATCH, WABT_SOURCE_COMMIT, wabtReleaseBanner, digest, artifact, DEFAULT_WASM_COMMAND_TIMEOUT_MS, DEFAULT_WASM_ARTIFACT_PATHS, MAX_WASM_ARTIFACT_PATHS, WASM_RESOURCE_DEFAULTS, WASM_RESOURCE_MAXIMUMS, byteBudget, wasmArtifactPathsSchema, inspectWasmArtifactInputSchema, wasmResourceLimits, wasmArtifactSchema, wasmArtifactMatchesSubject;
function init_wasmArtifact() {
	return (init_wasmArtifact = __esmMin((() => {
		init_analysisResourceLimits();
		init_wasmInterface();
		init_coverage();
		init_localPath();
		init_sha256Hex();
		WABT_VERSION = "1.0.42";
		WABT_ACCEPTED_RANGE = `>=${WABT_VERSION} <1.1.0`;
		WABT_RELEASE_LINE = `WABT ${WABT_ACCEPTED_RANGE} (verified with ${WABT_VERSION})`;
		WABT_MINIMUM_PATCH = Number(WABT_VERSION.split(".")[2]);
		WABT_SOURCE_COMMIT = "ff0ef7e0009402740c805a9744c09b05be063e48";
		wabtReleaseBanner = z.string().regex(/^1\.0\.\d+$/u).refine((release) => Number(release.split(".")[2]) >= WABT_MINIMUM_PATCH, { message: `Expected one admitted WABT banner (^1.0.${String(WABT_MINIMUM_PATCH)})` });
		digest = z.string().regex(/^[a-f0-9]{64}$/);
		artifact = z.strictObject({
			path: z.string().min(1),
			sha256: digest,
			bytes: z.int().nonnegative()
		});
		DEFAULT_WASM_COMMAND_TIMEOUT_MS = 3e4;
		DEFAULT_WASM_ARTIFACT_PATHS = 16;
		MAX_WASM_ARTIFACT_PATHS = 0xffffffff;
		WASM_RESOURCE_DEFAULTS = {
			inputBytes: 8 * 1024 * 1024,
			toolBytes: 64 * 1024 * 1024,
			outputBytes: 32 * 1024 * 1024
		};
		WASM_RESOURCE_MAXIMUMS = {
			inputBytes: Math.min(constants.MAX_LENGTH, constants.MAX_STRING_LENGTH),
			toolBytes: constants.MAX_LENGTH,
			outputBytes: constants.MAX_STRING_LENGTH
		};
		byteBudget = (name, defaultValue, maximum) => z.number().int().min(1).max(maximum).exactOptional().describe(`${name} in bytes (default ${String(defaultValue)}; maximum ${String(maximum)}, the runtime representation limit). Applies to the next inspection; no restart. Does not raise the other byte budgets, command deadline, client receive budget or available host memory.`);
		wasmArtifactPathsSchema = (pathSchema = absoluteLocalPathStringSchema) => z.array(pathSchema);
		inspectWasmArtifactInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute selected local WASM artifact path"),
			glue_paths: wasmArtifactPathsSchema().default([]),
			candidate_paths: wasmArtifactPathsSchema().default([]),
			max_artifact_paths: z.number().int().min(1).max(MAX_WASM_ARTIFACT_PATHS).exactOptional().describe(`Maximum paths in each auxiliary glue/candidate selection (default ${String(16)}, range 1..${String(MAX_WASM_ARTIFACT_PATHS)}, the runtime Array-length ceiling). Admission occurs before reading files or starting WABT. Applies to the next inspection without restart; byte budgets remain independent.`),
			max_interface_bytes: wasmInterfaceByteBudgetSchema,
			max_input_bytes: byteBudget("Maximum bytes per selected module, candidate or glue file", WASM_RESOURCE_DEFAULTS.inputBytes, WASM_RESOURCE_MAXIMUMS.inputBytes),
			max_tool_bytes: byteBudget("Maximum bytes per caller-supplied WABT executable", WASM_RESOURCE_DEFAULTS.toolBytes, WASM_RESOURCE_MAXIMUMS.toolBytes),
			max_output_bytes: byteBudget("Combined retained stdout/stderr per WABT command", WASM_RESOURCE_DEFAULTS.outputBytes, WASM_RESOURCE_MAXIMUMS.outputBytes),
			command_timeout_ms: timerDurationMsSchema.exactOptional().describe(`Deadline in milliseconds for each WABT version/analysis command (default ${String(DEFAULT_WASM_COMMAND_TIMEOUT_MS)}), not the whole inspection. Allow additional client time for all commands, file checks and cleanup. Does not raise max_input_bytes, max_tool_bytes or max_output_bytes.`)
		});
		wasmResourceLimits = (input) => ({
			inputBytes: input.max_input_bytes ?? WASM_RESOURCE_DEFAULTS.inputBytes,
			toolBytes: input.max_tool_bytes ?? WASM_RESOURCE_DEFAULTS.toolBytes,
			outputBytes: input.max_output_bytes ?? WASM_RESOURCE_DEFAULTS.outputBytes
		});
		wasmArtifactSchema = z.strictObject({
			artifact,
			validation: z.literal("valid"),
			sections: z.array(z.strictObject({
				kind: z.string().min(1),
				start: z.int().nonnegative(),
				end: z.int().nonnegative(),
				bytes: z.int().nonnegative(),
				description: z.string()
			})),
			interface: wasmInterfaceSchema.exactOptional(),
			imports: z.array(z.string()),
			exports: z.array(z.string()),
			debug_name_metadata: z.enum([
				"unknown",
				"not-present",
				"complete",
				"uninterpretable"
			]).default("unknown"),
			custom_section_warnings: z.array(z.strictObject({
				tool: z.enum([
					"wasm-validate",
					"wasm-objdump",
					"wasm2wat"
				]),
				text: z.string().min(1)
			})).nullable().default(null),
			headers: z.string(),
			details: z.string(),
			wat: z.strictObject({
				text: z.string().min(1),
				sha256: digest,
				representation: z.literal("decoded-wat")
			}),
			tool_profile: z.strictObject({
				source: z.literal("https://github.com/WebAssembly/wabt"),
				release: wabtReleaseBanner,
				/**
				* Names the verified upstream revision only when that release is what
				* ran; a caller-supplied newer 1.0.x build has no revision REA knows, so
				* the field is null rather than a claim about a build that did not run.
				*/
				source_commit: z.literal(WABT_SOURCE_COMMIT).nullable(),
				commands: z.array(z.strictObject({
					tool: z.enum([
						"wasm-validate",
						"wasm-objdump",
						"wasm2wat"
					]),
					path: z.string().min(1),
					sha256: digest,
					version_banner: z.string(),
					arguments: z.array(z.string())
				})).length(3),
				timeout_ms: z.int().positive(),
				output_budget_bytes: z.int().positive()
			}),
			candidates: z.array(artifact),
			glue: z.array(z.strictObject({
				artifact,
				parse_status: z.enum([...knownCoverageStatusSchema.options, "failed"]),
				references: z.array(z.strictObject({
					value: z.string(),
					line: z.int().positive(),
					column: z.int().nonnegative(),
					candidate_paths: z.array(z.string()),
					association: z.enum([
						"local-path-candidate",
						"basename-candidates",
						"unresolved"
					]),
					evidence_kind: z.literal("static-literal")
				}))
			})),
			runtime_execution: z.literal("not-performed"),
			network_fetch: z.literal("not-performed"),
			limitations: z.array(z.string())
		}).superRefine((value, context) => {
			if (sha256Hex(value.wat.text) !== value.wat.sha256) context.addIssue({
				code: "custom",
				path: ["wat", "sha256"],
				message: "Decoded WAT digest does not match its UTF-8 text."
			});
			const selected = value.candidates[0];
			if (selected?.path !== value.artifact.path || selected.sha256 !== value.artifact.sha256 || selected.bytes !== value.artifact.bytes) context.addIssue({
				code: "custom",
				path: ["candidates"],
				message: "Selected candidate does not match artifact identity."
			});
			const tolerantCustomSections = value.tool_profile.commands[0]?.arguments.includes("--ignore-custom-section-errors");
			const releaseVersion = value.tool_profile.release;
			if (value.tool_profile.source_commit !== null && releaseVersion !== "1.0.42") context.addIssue({
				code: "custom",
				path: ["tool_profile", "source_commit"],
				message: "The known WABT source revision applies only to its verified release; other releases require an unknown source commit."
			});
			for (const [index, command] of value.tool_profile.commands.entries()) {
				const expected = [
					"wasm-validate",
					"wasm-objdump",
					"wasm2wat"
				][index];
				const argumentsExpected = command.tool === "wasm-objdump" ? [
					"-h",
					"-x",
					"module.wasm"
				] : tolerantCustomSections ? [
					"--enable-all",
					"--ignore-custom-section-errors",
					"module.wasm"
				] : ["--enable-all", "module.wasm"];
				if (command.tool !== expected || command.version_banner.trim() !== releaseVersion || JSON.stringify(command.arguments) !== JSON.stringify(argumentsExpected)) context.addIssue({
					code: "custom",
					path: [
						"tool_profile",
						"commands",
						index
					],
					message: "Unexpected WABT command profile."
				});
			}
			for (const [index, section] of value.sections.entries()) if (section.end > value.artifact.bytes || section.end - section.start !== section.bytes) context.addIssue({
				code: "custom",
				path: ["sections", index],
				message: "Section range does not match selected artifact bytes."
			});
		});
		wasmArtifactMatchesSubject = (artifact, subject) => subject != null && subject.sha256 === artifact.sha256 && subject.format === "file";
	})))();
}

// dist/domain/artifactReportSource.js
var artifactReportSourceSchema;
function init_artifactReportSource() {
	return (init_artifactReportSource = __esmMin((() => {
		init_digests();
		artifactReportSourceSchema = (bytes) => z.strictObject({
			path: z.string().min(1),
			sha256: digestSchema,
			bytes
		});
	})))();
}

// dist/domain/yara/yaraMatches.js
var INSPECT_YARA_MATCHES_OPERATION, YARA_SETTING_BOUNDS, YARA_FILE_BYTES, MAX_YARA_RULE_FILES, yaraFileBytesLimit, settingParameter, inspectYaraMatchesInputSchema, nonnegativeSafeInteger, fileIdentity, yaraMetaSchema, yaraStringMatchSchema, yaraRuleMatchSchema, settingSource, effectiveLimit, yaraMatchesSchema;
function init_yaraMatches() {
	return (init_yaraMatches = __esmMin((() => {
		init_analysisResourceLimits();
		init_coverage();
		init_artifactReportSource();
		init_localPath();
		INSPECT_YARA_MATCHES_OPERATION = "inspect_yara_matches";
		YARA_SETTING_BOUNDS = {
			command_timeout_ms: {
				minimum: 1,
				maximum: MAX_NODE_TIMER_DELAY_MS,
				default_value: 6e4
			},
			max_output_bytes: {
				minimum: 4096,
				maximum: 1024 * 1024 * 1024,
				default_value: 64 * 1024 * 1024
			},
			max_matches: {
				minimum: 1,
				maximum: 1e5,
				default_value: 256
			}
		};
		YARA_FILE_BYTES = {
			minimum: 1,
			maximum: 64 * 1024 * 1024 * 1024,
			default_value: 2 * 1024 * 1024 * 1024
		};
		MAX_YARA_RULE_FILES = 64;
		yaraFileBytesLimit = (effectiveValue, requiredValue) => ({
			control_kind: "parameter",
			parameter: "max_file_bytes",
			effective_value: effectiveValue,
			unit: "bytes",
			...YARA_FILE_BYTES,
			applies_at: "next_call",
			...requiredValue === undefined ? {} : { required_value: requiredValue }
		});
		settingParameter = (name, description) => z.number().int().min(YARA_SETTING_BOUNDS[name].minimum).max(YARA_SETTING_BOUNDS[name].maximum).exactOptional().describe(`${description} (default ${String(YARA_SETTING_BOUNDS[name].default_value)}, range ${String(YARA_SETTING_BOUNDS[name].minimum)}..${String(YARA_SETTING_BOUNDS[name].maximum)}). Overrides yara.${name} for this call.`);
		inspectYaraMatchesInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute path to the local file to scan; it is read, never executed"),
			rule_paths: z.array(absoluteLocalPathStringSchema).min(1).max(64).describe(`Absolute paths to YARA rule source files, compiled together in this order (at most ${String(64)})`),
			fast_scan: z.boolean().exactOptional().describe("Pass yara --fast-scan: stop at the first match of each string, so string match counts are lower bounds"),
			max_matches: settingParameter("max_matches", "String matches retained inline across all rules; later matches are counted but not listed"),
			max_output_bytes: settingParameter("max_output_bytes", "Bytes of yara stdout parsed, and of stderr retained; exceeding it stops the scan"),
			command_timeout_ms: settingParameter("command_timeout_ms", "Deadline in milliseconds for the yara command"),
			max_file_bytes: z.number().int().min(YARA_FILE_BYTES.minimum).max(YARA_FILE_BYTES.maximum).exactOptional().describe(`Largest scanned file or rule file admitted (default ${String(YARA_FILE_BYTES.default_value)} bytes)`)
		});
		nonnegativeSafeInteger = z.int().nonnegative();
		fileIdentity = artifactReportSourceSchema(nonnegativeSafeInteger);
		yaraMetaSchema = z.discriminatedUnion("type", [
			z.strictObject({
				identifier: z.string().min(1),
				type: z.literal("string"),
				value: z.string()
			}),
			z.strictObject({
				identifier: z.string().min(1),
				type: z.literal("bytes").describe("A string value that is not valid UTF-8, as lowercase hex"),
				value: z.string().regex(/^(?:[0-9a-f]{2})*$/u)
			}),
			z.strictObject({
				identifier: z.string().min(1),
				type: z.literal("integer"),
				value: z.union([z.int(), z.string().regex(/^-?\d+$/u)]).describe("A number, or decimal text beyond the safe integer range")
			}),
			z.strictObject({
				identifier: z.string().min(1),
				type: z.literal("boolean"),
				value: z.boolean()
			})
		]);
		yaraStringMatchSchema = z.strictObject({
			identifier: z.string().regex(/^\$[A-Za-z0-9_]*$/u),
			file_offset: nonnegativeSafeInteger,
			length: nonnegativeSafeInteger,
			data: z.string().describe("Matched bytes as yara displays them: printable ASCII, \\xNN escapes for other bytes of text and regex strings, spaced hex for hex strings; yara may shorten long matches")
		});
		yaraRuleMatchSchema = z.strictObject({
			rule: z.string().min(1),
			tags: z.array(z.string().min(1)),
			meta: z.array(yaraMetaSchema),
			string_match_count: nonnegativeSafeInteger.describe("Every string match yara reported for this rule, including unlisted ones"),
			strings: z.array(yaraStringMatchSchema)
		});
		settingSource = z.enum([
			"default",
			"setting",
			"runtime",
			"request"
		]);
		effectiveLimit = z.strictObject({
			value: nonnegativeSafeInteger,
			source: settingSource
		});
		yaraMatchesSchema = z.strictObject({
			artifact: fileIdentity,
			rule_files: z.array(fileIdentity).min(1),
			fast_scan: z.boolean(),
			matches: z.array(yaraRuleMatchSchema),
			coverage: z.strictObject({
				status: knownCoverageStatusSchema.describe("partial when string matches beyond max_matches are unlisted"),
				matched_rules: nonnegativeSafeInteger,
				string_matches: nonnegativeSafeInteger,
				listed_string_matches: nonnegativeSafeInteger
			}),
			limits: z.strictObject({
				max_matches: effectiveLimit,
				max_output_bytes: effectiveLimit,
				command_timeout_ms: effectiveLimit,
				max_file_bytes: nonnegativeSafeInteger
			}),
			warnings: z.array(z.string().min(1)).describe("Compiler and scan warnings yara printed, verbatim"),
			limitations: z.array(z.string().min(1)).min(1)
		});
	})))();
}

// dist/domain/producerResourceLimits.js
var producerResourceLimitsSchema, BOUNDED_PRODUCER_LIMITS, resolveProducerLimits, producerLimitControl, boundedProducerLimitsSchema, boundedProducerLimitsResultSchema;
function init_producerResourceLimits() {
	return (init_producerResourceLimits = __esmMin((() => {
		init_analysisResourceLimits();
		producerResourceLimitsSchema = z.strictObject({
			input_bytes: z.int().positive().optional(),
			output_bytes: z.int().positive().optional(),
			diagnostic_bytes: z.int().positive().optional(),
			command_timeout_ms: timerDurationMsSchema.optional(),
			address_space_bytes: z.int().positive().optional(),
			file_bytes: z.int().positive().optional(),
			cpu_seconds: z.int().positive().optional()
		});
		BOUNDED_PRODUCER_LIMITS = {
			input_bytes: 32 * 1024 * 1024,
			output_bytes: 4 * 1024 * 1024,
			command_timeout_ms: 3e4,
			address_space_bytes: 1024 * 1024 * 1024,
			file_bytes: 64 * 1024 * 1024,
			cpu_seconds: 30
		};
		resolveProducerLimits = (defaults, selected) => Object.fromEntries(Object.entries(defaults).map(([key, value]) => [key, selected?.[key] ?? value]));
		producerLimitControl = (field, effectiveValue, defaultValue) => ({
			control_kind: "parameter",
			parameter: `producer_limits.${field}`,
			effective_value: effectiveValue,
			unit: field === "cpu_seconds" ? "seconds" : "bytes",
			minimum: 1,
			maximum: Number.MAX_SAFE_INTEGER,
			default_value: defaultValue,
			applies_at: "next_call"
		});
		boundedProducerLimitsSchema = producerResourceLimitsSchema.omit({ diagnostic_bytes: true }).optional().describe("Per-call producer limits in bytes, CPU seconds and wall-clock milliseconds. Omitted fields preserve defaults (32 MiB input, 4 MiB combined output, 30000 ms command, 1 GiB address space, 64 MiB per file, 30 CPU seconds); changes apply on the next call without restart. Tighter inherited OS limits remain enforced. These controls do not raise parser, protocol or transport limits.");
		boundedProducerLimitsResultSchema = producerResourceLimitsSchema.omit({ diagnostic_bytes: true }).required().extend({
			address_space_bytes: z.int().nonnegative(),
			file_bytes: z.int().nonnegative(),
			cpu_seconds: z.int().nonnegative()
		});
	})))();
}

// dist/domain/artifactReaderLimits.js
var bytes, MAXIMUM_ARTIFACT_READER_COUNT, ARTIFACT_MEMBER_COUNT_SETTING, DEFAULT_ARTIFACT_MEMBER_COUNT, count, representedBytes, DEFAULT_BUN_READER_LIMITS, bunReaderLimitsSchema, DEFAULT_DOTNET_BUNDLE_READER_LIMITS, dotnetBundleReaderLimitsSchema, DEFAULT_NODE_SEA_READER_LIMITS, nodeSeaReaderLimitsSchema, DEFAULT_GODOT_READER_LIMITS, godotReaderLimitsSchema, DEFAULT_ANDROID_VBMETA_READER_LIMITS, androidVbmetaReaderLimitsSchema, DEFAULT_ANDROID_SPARSE_IMAGE_READER_LIMITS, androidSparseImageReaderLimitsSchema, DEFAULT_ANDROID_SUPER_IMAGE_READER_LIMITS, androidSuperImageReaderLimitsSchema, DEFAULT_MEDIA_ASSET_READER_LIMITS, mediaAssetReaderLimitsSchema, DEFAULT_SWF_READER_LIMITS, swfReaderLimitsSchema, DEFAULT_ISO9660_READER_LIMITS, iso9660ReaderLimitsSchema, DEFAULT_ANDROID_DTBO_READER_LIMITS, androidDtboReaderLimitsSchema, DEFAULT_DENO_READER_LIMITS, denoReaderLimitsSchema, DEFAULT_WXAPKG_READER_LIMITS, wxapkgReaderLimitsSchema, DEFAULT_ZIP_READER_LIMITS, zipReaderLimitsSchema, DEFAULT_AR_READER_LIMITS, arReaderLimitsSchema, DEFAULT_DOTNET_ASSEMBLY_READER_LIMITS, dotnetAssemblyReaderLimitsSchema, DEFAULT_DOTNET_RESOURCES_READER_LIMITS, dotnetResourcesReaderLimitsSchema, DEFAULT_TAR_READER_LIMITS, tarReaderLimitsSchema, DEFAULT_KUBERNETES_AUDIT_LOG_READER_LIMITS, MAX_KUBERNETES_AUDIT_LINE_BYTES, kubernetesAuditLogReaderLimitsSchema, artifactReaderLimitsInputSchema, readerLimitGroups, resolvedArtifactReaderLimitsSchema, artifactReaderLimitsSchema, ARTIFACT_MEMBER_COUNT_PARAMETERS, resolveArtifactReaderLimits, artifactMemberCountSelected, artifactReaderLimitMaximum;
function init_artifactReaderLimits() {
	return (init_artifactReaderLimits = __esmMin((() => {
		bytes = z.int().min(1).max(Number.MAX_SAFE_INTEGER);
		MAXIMUM_ARTIFACT_READER_COUNT = 0x7fffffff;
		ARTIFACT_MEMBER_COUNT_SETTING = "artifact.member_count";
		DEFAULT_ARTIFACT_MEMBER_COUNT = 1e5;
		count = z.int().min(1).max(MAXIMUM_ARTIFACT_READER_COUNT);
		representedBytes = bytes.max(constants.MAX_STRING_LENGTH);
		DEFAULT_BUN_READER_LIMITS = {
			payload_bytes: 256 * 1024 * 1024,
			module_count: DEFAULT_ARTIFACT_MEMBER_COUNT,
			representation_bytes: 256 * 1024 * 1024,
			metadata_read_bytes: 256 * 1024 * 1024,
			recognition_table_bytes: 1024 * 1024,
			recognition_load_command_bytes: 16 * 1024 * 1024,
			path_parts: 256,
			path_nodes: 25e4
		};
		bunReaderLimitsSchema = z.strictObject({
			payload_bytes: bytes,
			module_count: count,
			representation_bytes: representedBytes,
			metadata_read_bytes: bytes,
			recognition_table_bytes: bytes,
			recognition_load_command_bytes: bytes,
			path_parts: count,
			path_nodes: count
		});
		DEFAULT_DOTNET_BUNDLE_READER_LIMITS = {
			metadata_bytes: 16 * 1024 * 1024,
			entry_count: DEFAULT_ARTIFACT_MEMBER_COUNT,
			string_bytes: 64 * 1024,
			path_parts: 256,
			path_nodes: 25e4,
			member_bytes: 512 * 1024 * 1024,
			expanded_bytes: 2 * 1024 * 1024 * 1024
		};
		dotnetBundleReaderLimitsSchema = z.strictObject({
			metadata_bytes: bytes,
			entry_count: count,
			string_bytes: representedBytes,
			path_parts: count,
			path_nodes: count,
			member_bytes: bytes,
			expanded_bytes: bytes
		});
		DEFAULT_NODE_SEA_READER_LIMITS = {
			blob_bytes: 256 * 1024 * 1024,
			asset_count: DEFAULT_ARTIFACT_MEMBER_COUNT,
			asset_name_bytes: 8 * 1024 * 1024,
			argument_count: 4096,
			argument_bytes: 1024 * 1024,
			recognition_header_count: 4096,
			recognition_load_command_bytes: 8 * 1024 * 1024
		};
		nodeSeaReaderLimitsSchema = z.strictObject({
			blob_bytes: bytes,
			asset_count: count,
			asset_name_bytes: bytes,
			argument_count: count,
			argument_bytes: bytes,
			recognition_header_count: count,
			recognition_load_command_bytes: bytes
		});
		DEFAULT_GODOT_READER_LIMITS = { directory_bytes: 64 * 1024 * 1024 };
		godotReaderLimitsSchema = z.strictObject({ directory_bytes: representedBytes });
		DEFAULT_ANDROID_VBMETA_READER_LIMITS = {
			authentication_block_bytes: 64 * 1024,
			auxiliary_block_bytes: 2 * 1024 * 1024,
			descriptor_bytes: 1024 * 1024,
			descriptor_count: 4096
		};
		androidVbmetaReaderLimitsSchema = z.strictObject({
			authentication_block_bytes: bytes,
			auxiliary_block_bytes: bytes,
			descriptor_bytes: bytes,
			descriptor_count: count
		});
		DEFAULT_ANDROID_SPARSE_IMAGE_READER_LIMITS = { chunk_count: 1048576 };
		androidSparseImageReaderLimitsSchema = z.strictObject({ chunk_count: count });
		DEFAULT_ANDROID_SUPER_IMAGE_READER_LIMITS = {
			slot_count: 4,
			metadata_bytes: 2 * 1024 * 1024,
			record_count: 8192
		};
		androidSuperImageReaderLimitsSchema = z.strictObject({
			slot_count: count.max(8),
			metadata_bytes: bytes.max(8 * 1024 * 1024),
			record_count: count.max(32768)
		});
		DEFAULT_MEDIA_ASSET_READER_LIMITS = { region_count: DEFAULT_ARTIFACT_MEMBER_COUNT };
		mediaAssetReaderLimitsSchema = z.strictObject({ region_count: count });
		DEFAULT_SWF_READER_LIMITS = {
			movie_bytes: 64 * 1024 * 1024,
			tag_count: 1e5,
			binary_data_count: 8192,
			symbol_bytes: 1024 * 1024
		};
		swfReaderLimitsSchema = z.strictObject({
			movie_bytes: bytes.max(128 * 1024 * 1024),
			tag_count: count.max(2e5),
			binary_data_count: count.max(16384),
			symbol_bytes: bytes.max(4 * 1024 * 1024)
		});
		DEFAULT_ISO9660_READER_LIMITS = {
			descriptor_count: 64,
			directory_depth: 64,
			record_count: 262144,
			directory_bytes: 64 * 1024 * 1024,
			path_bytes: 64 * 1024 * 1024
		};
		iso9660ReaderLimitsSchema = z.strictObject({
			descriptor_count: count,
			directory_depth: count,
			record_count: count,
			directory_bytes: bytes,
			path_bytes: bytes
		});
		DEFAULT_ANDROID_DTBO_READER_LIMITS = {
			entry_count: 4096,
			entry_table_bytes: 16 * 1024 * 1024
		};
		androidDtboReaderLimitsSchema = z.strictObject({
			entry_count: count,
			entry_table_bytes: representedBytes
		});
		DEFAULT_DENO_READER_LIMITS = {
			metadata_json_bytes: 8 * 1024 * 1024,
			vfs_header_json_bytes: 32 * 1024 * 1024,
			table_records: 1e5,
			specifier_text_bytes: 8 * 1024 * 1024,
			remote_body_bytes: 256 * 1024 * 1024,
			vfs_entries: DEFAULT_ARTIFACT_MEMBER_COUNT,
			vfs_name_units: 32 * 1024 * 1024,
			retained_bytes: 256 * 1024 * 1024,
			path_parts: 256,
			path_nodes: 25e4
		};
		denoReaderLimitsSchema = z.strictObject({
			metadata_json_bytes: representedBytes,
			vfs_header_json_bytes: representedBytes,
			table_records: count,
			specifier_text_bytes: bytes,
			remote_body_bytes: bytes,
			vfs_entries: count,
			vfs_name_units: count,
			retained_bytes: bytes,
			/**
			* Indexed fallbacks live under a reserved top-level namespace directory
			* (`deno-vfs/<index>`, `deno-remote/<index>`) that keeps them collision-free,
			* so the smallest representable logical path has two parts.
			*/
			path_parts: count.min(2),
			path_nodes: count
		});
		DEFAULT_WXAPKG_READER_LIMITS = {
			table_bytes: 16 * 1024 * 1024,
			directory_bytes: 64 * 1024 * 1024
		};
		wxapkgReaderLimitsSchema = z.strictObject({
			table_bytes: bytes,
			directory_bytes: bytes
		});
		DEFAULT_ZIP_READER_LIMITS = { member_count: DEFAULT_ARTIFACT_MEMBER_COUNT };
		zipReaderLimitsSchema = z.strictObject({ member_count: count });
		DEFAULT_AR_READER_LIMITS = {
			header_count: DEFAULT_ARTIFACT_MEMBER_COUNT,
			name_bytes: 4096,
			name_table_bytes: 4 * 1024 * 1024,
			retained_name_bytes: 8 * 1024 * 1024
		};
		arReaderLimitsSchema = z.strictObject({
			header_count: count,
			name_bytes: representedBytes,
			name_table_bytes: representedBytes,
			retained_name_bytes: bytes
		});
		DEFAULT_DOTNET_ASSEMBLY_READER_LIMITS = {
			resource_count: DEFAULT_ARTIFACT_MEMBER_COUNT,
			metadata_bytes: 64 * 1024 * 1024,
			representation_bytes: 64 * 1024 * 1024,
			retained_name_bytes: 16 * 1024 * 1024
		};
		dotnetAssemblyReaderLimitsSchema = z.strictObject({
			resource_count: count,
			metadata_bytes: representedBytes,
			representation_bytes: representedBytes,
			retained_name_bytes: bytes
		});
		DEFAULT_DOTNET_RESOURCES_READER_LIMITS = {
			resource_count: DEFAULT_ARTIFACT_MEMBER_COUNT,
			type_count: 4096,
			header_bytes: 16 * 1024 * 1024,
			retained_name_bytes: 16 * 1024 * 1024
		};
		dotnetResourcesReaderLimitsSchema = z.strictObject({
			resource_count: count,
			type_count: count,
			header_bytes: representedBytes,
			retained_name_bytes: bytes
		});
		DEFAULT_TAR_READER_LIMITS = {
			extended_header_bytes: 1024 * 1024,
			metadata_bytes: 64 * 1024 * 1024
		};
		tarReaderLimitsSchema = z.strictObject({
			extended_header_bytes: representedBytes,
			metadata_bytes: bytes
		});
		DEFAULT_KUBERNETES_AUDIT_LOG_READER_LIMITS = { line_bytes: 4 * 1024 * 1024 };
		MAX_KUBERNETES_AUDIT_LINE_BYTES = 16 * 1024 * 1024;
		kubernetesAuditLogReaderLimitsSchema = z.strictObject({ line_bytes: bytes.max(MAX_KUBERNETES_AUDIT_LINE_BYTES) });
		artifactReaderLimitsInputSchema = z.strictObject({
			bun: z.strictObject({
				payload_bytes: bunReaderLimitsSchema.shape.payload_bytes.exactOptional(),
				module_count: bunReaderLimitsSchema.shape.module_count.exactOptional(),
				representation_bytes: bunReaderLimitsSchema.shape.representation_bytes.exactOptional(),
				metadata_read_bytes: bunReaderLimitsSchema.shape.metadata_read_bytes.exactOptional(),
				recognition_table_bytes: bunReaderLimitsSchema.shape.recognition_table_bytes.exactOptional(),
				recognition_load_command_bytes: bunReaderLimitsSchema.shape.recognition_load_command_bytes.exactOptional(),
				path_parts: bunReaderLimitsSchema.shape.path_parts.exactOptional(),
				path_nodes: bunReaderLimitsSchema.shape.path_nodes.exactOptional()
			}).exactOptional().describe(`Bun admission; omitted fields use ${JSON.stringify(DEFAULT_BUN_READER_LIMITS)}. Recognition limits precede graph decoding; payload, retained representation and physical metadata-read work are independent.`),
			dotnet_bundle: z.strictObject({
				metadata_bytes: dotnetBundleReaderLimitsSchema.shape.metadata_bytes.exactOptional(),
				entry_count: dotnetBundleReaderLimitsSchema.shape.entry_count.exactOptional(),
				string_bytes: dotnetBundleReaderLimitsSchema.shape.string_bytes.exactOptional(),
				path_parts: dotnetBundleReaderLimitsSchema.shape.path_parts.exactOptional(),
				path_nodes: dotnetBundleReaderLimitsSchema.shape.path_nodes.exactOptional(),
				member_bytes: dotnetBundleReaderLimitsSchema.shape.member_bytes.exactOptional(),
				expanded_bytes: dotnetBundleReaderLimitsSchema.shape.expanded_bytes.exactOptional()
			}).exactOptional().describe(`.NET bundle admission; omitted fields use ${JSON.stringify(DEFAULT_DOTNET_BUNDLE_READER_LIMITS)}. String bytes apply to paths and bundle IDs; member bytes bound stored and expanded members; expanded bytes bound aggregate work.`),
			node_sea: z.strictObject({
				blob_bytes: nodeSeaReaderLimitsSchema.shape.blob_bytes.exactOptional(),
				asset_count: nodeSeaReaderLimitsSchema.shape.asset_count.exactOptional(),
				asset_name_bytes: nodeSeaReaderLimitsSchema.shape.asset_name_bytes.exactOptional(),
				argument_count: nodeSeaReaderLimitsSchema.shape.argument_count.exactOptional(),
				argument_bytes: nodeSeaReaderLimitsSchema.shape.argument_bytes.exactOptional(),
				recognition_header_count: nodeSeaReaderLimitsSchema.shape.recognition_header_count.exactOptional(),
				recognition_load_command_bytes: nodeSeaReaderLimitsSchema.shape.recognition_load_command_bytes.exactOptional()
			}).exactOptional().describe(`Node SEA admission; omitted fields use ${JSON.stringify(DEFAULT_NODE_SEA_READER_LIMITS)}. Asset-name and argument bytes are aggregate decoded text budgets. Recognition limits apply before blob decoding.`),
			godot: z.strictObject({ directory_bytes: godotReaderLimitsSchema.shape.directory_bytes.exactOptional() }).exactOptional().describe(`Godot directory representation admission; omitted fields use ${JSON.stringify(DEFAULT_GODOT_READER_LIMITS)}. Applies before path allocation and again to retained metadata.`),
			android_vbmeta: z.strictObject({
				authentication_block_bytes: androidVbmetaReaderLimitsSchema.shape.authentication_block_bytes.exactOptional(),
				auxiliary_block_bytes: androidVbmetaReaderLimitsSchema.shape.auxiliary_block_bytes.exactOptional(),
				descriptor_bytes: androidVbmetaReaderLimitsSchema.shape.descriptor_bytes.exactOptional(),
				descriptor_count: androidVbmetaReaderLimitsSchema.shape.descriptor_count.exactOptional()
			}).exactOptional().describe(`Android vbmeta admission; omitted fields use ${JSON.stringify(DEFAULT_ANDROID_VBMETA_READER_LIMITS)}. Header-declared block and descriptor-table sizes are admitted before the image is read; the descriptor count bounds the descriptor walk.`),
			android_sparse_image: z.strictObject({ chunk_count: androidSparseImageReaderLimitsSchema.shape.chunk_count.exactOptional() }).exactOptional().describe(`Android sparse image admission; omitted fields use ${JSON.stringify(DEFAULT_ANDROID_SPARSE_IMAGE_READER_LIMITS)}. The declared total_chunks is admitted before the chunk walk; it bounds walked chunk headers and the retained expansion plan.`),
			android_super_image: z.strictObject({
				slot_count: androidSuperImageReaderLimitsSchema.shape.slot_count.exactOptional(),
				metadata_bytes: androidSuperImageReaderLimitsSchema.shape.metadata_bytes.exactOptional(),
				record_count: androidSuperImageReaderLimitsSchema.shape.record_count.exactOptional()
			}).exactOptional().describe(`Android super image admission; omitted fields use ${JSON.stringify(DEFAULT_ANDROID_SUPER_IMAGE_READER_LIMITS)}. Metadata bytes bound the declared reservation, including raw backup slots. Record count bounds total table records examined across copies.`),
			swf: z.strictObject({
				movie_bytes: swfReaderLimitsSchema.shape.movie_bytes.exactOptional(),
				tag_count: swfReaderLimitsSchema.shape.tag_count.exactOptional(),
				binary_data_count: swfReaderLimitsSchema.shape.binary_data_count.exactOptional(),
				symbol_bytes: swfReaderLimitsSchema.shape.symbol_bytes.exactOptional()
			}).exactOptional().describe(`SWF admission; omitted fields use ${JSON.stringify(DEFAULT_SWF_READER_LIMITS)}. Movie bytes bound the source and normalized SWF individually. Tag count bounds top-level traversal, binary-data count bounds entry rows, and symbol bytes bound aggregate SymbolClass tag contents.`),
			media_asset: z.strictObject({ region_count: mediaAssetReaderLimitsSchema.shape.region_count.exactOptional() }).exactOptional().describe(`Ogg Opus, RIFF/XMA2, Bink 2 and Vulkan pipeline-cache admission; omitted fields use ${JSON.stringify(DEFAULT_MEDIA_ASSET_READER_LIMITS)}. Region count bounds the Ogg header pages and RIFF chunks walked and listed.`),
			iso9660: z.strictObject({
				descriptor_count: iso9660ReaderLimitsSchema.shape.descriptor_count.exactOptional(),
				directory_depth: iso9660ReaderLimitsSchema.shape.directory_depth.exactOptional(),
				record_count: iso9660ReaderLimitsSchema.shape.record_count.exactOptional(),
				directory_bytes: iso9660ReaderLimitsSchema.shape.directory_bytes.exactOptional(),
				path_bytes: iso9660ReaderLimitsSchema.shape.path_bytes.exactOptional()
			}).exactOptional().describe(`ISO 9660 admission; omitted fields use ${JSON.stringify(DEFAULT_ISO9660_READER_LIMITS)}. Descriptor count bounds the volume descriptor set; directory depth, record count, directory bytes and path bytes bound directory-tree traversal.`),
			android_dtbo: z.strictObject({
				entry_count: androidDtboReaderLimitsSchema.shape.entry_count.exactOptional(),
				entry_table_bytes: androidDtboReaderLimitsSchema.shape.entry_table_bytes.exactOptional()
			}).exactOptional().describe(`Android DTBO admission; omitted fields use ${JSON.stringify(DEFAULT_ANDROID_DTBO_READER_LIMITS)}. Entry count bounds parsed dt_table_entry rows and child entries; entry table bytes bound the buffered dt_table_entry table read.`),
			deno: z.strictObject({
				metadata_json_bytes: denoReaderLimitsSchema.shape.metadata_json_bytes.exactOptional(),
				vfs_header_json_bytes: denoReaderLimitsSchema.shape.vfs_header_json_bytes.exactOptional(),
				table_records: denoReaderLimitsSchema.shape.table_records.exactOptional(),
				specifier_text_bytes: denoReaderLimitsSchema.shape.specifier_text_bytes.exactOptional(),
				remote_body_bytes: denoReaderLimitsSchema.shape.remote_body_bytes.exactOptional(),
				vfs_entries: denoReaderLimitsSchema.shape.vfs_entries.exactOptional(),
				vfs_name_units: denoReaderLimitsSchema.shape.vfs_name_units.exactOptional(),
				retained_bytes: denoReaderLimitsSchema.shape.retained_bytes.exactOptional(),
				path_parts: denoReaderLimitsSchema.shape.path_parts.exactOptional(),
				path_nodes: denoReaderLimitsSchema.shape.path_nodes.exactOptional()
			}).exactOptional().describe(`Deno compile admission; omitted fields use ${JSON.stringify(DEFAULT_DENO_READER_LIMITS)}. Table records apply to each specifier, redirect and remote-module table; VFS name units are retained UTF-16 path units; path parts (at least 2, the depth of an indexed fallback path) also select indexed fallback paths.`),
			wxapkg: z.strictObject({
				table_bytes: wxapkgReaderLimitsSchema.shape.table_bytes.exactOptional(),
				directory_bytes: wxapkgReaderLimitsSchema.shape.directory_bytes.exactOptional()
			}).exactOptional().describe(`wxapkg admission; omitted fields use ${JSON.stringify(DEFAULT_WXAPKG_READER_LIMITS)}. Table bytes bound the member table read; directory bytes bound its retained representation.`),
			zip: z.strictObject({ member_count: zipReaderLimitsSchema.shape.member_count.exactOptional() }).exactOptional().describe(`ZIP admission; omitted fields use ${JSON.stringify(DEFAULT_ZIP_READER_LIMITS)}. Member count bounds central-directory records retained for one archive, including zero-byte members.`),
			ar: z.strictObject({
				header_count: arReaderLimitsSchema.shape.header_count.exactOptional(),
				name_bytes: arReaderLimitsSchema.shape.name_bytes.exactOptional(),
				name_table_bytes: arReaderLimitsSchema.shape.name_table_bytes.exactOptional(),
				retained_name_bytes: arReaderLimitsSchema.shape.retained_name_bytes.exactOptional()
			}).exactOptional().describe(`ar admission; omitted fields use ${JSON.stringify(DEFAULT_AR_READER_LIMITS)}. Header count includes name and symbol tables. Name bytes apply before decoding; retained bytes count source and logical names, including repeated references.`),
			dotnet_assembly: z.strictObject({
				resource_count: dotnetAssemblyReaderLimitsSchema.shape.resource_count.exactOptional(),
				metadata_bytes: dotnetAssemblyReaderLimitsSchema.shape.metadata_bytes.exactOptional(),
				representation_bytes: dotnetAssemblyReaderLimitsSchema.shape.representation_bytes.exactOptional(),
				retained_name_bytes: dotnetAssemblyReaderLimitsSchema.shape.retained_name_bytes.exactOptional()
			}).exactOptional().describe(`.NET assembly manifest resource admission; omitted fields use ${JSON.stringify(DEFAULT_DOTNET_ASSEMBLY_READER_LIMITS)}. Metadata bytes bound the CLI metadata read to list ManifestResource rows; representation bytes bound the decoded metadata rows and names; retained name bytes count every listed resource name, including names several rows share. Resource bytes are served from the file and not read into memory.`),
			dotnet_resources: z.strictObject({
				resource_count: dotnetResourcesReaderLimitsSchema.shape.resource_count.exactOptional(),
				type_count: dotnetResourcesReaderLimitsSchema.shape.type_count.exactOptional(),
				header_bytes: dotnetResourcesReaderLimitsSchema.shape.header_bytes.exactOptional(),
				retained_name_bytes: dotnetResourcesReaderLimitsSchema.shape.retained_name_bytes.exactOptional()
			}).exactOptional().describe(`.NET resource set admission; omitted fields use ${JSON.stringify(DEFAULT_DOTNET_RESOURCES_READER_LIMITS)}. Header bytes bound the headers, type table, hash and position tables and name section read before the data section; retained name bytes count every decoded UTF-16 name, including names several table entries share.`),
			tar: z.strictObject({
				extended_header_bytes: tarReaderLimitsSchema.shape.extended_header_bytes.exactOptional(),
				metadata_bytes: tarReaderLimitsSchema.shape.metadata_bytes.exactOptional()
			}).exactOptional().describe(`tar admission; omitted fields use ${JSON.stringify(DEFAULT_TAR_READER_LIMITS)}. Extended-header bytes bound one pax or GNU long-name record; metadata bytes bound retained member metadata.`),
			kubernetes_audit_log: z.strictObject({ line_bytes: kubernetesAuditLogReaderLimitsSchema.shape.line_bytes.exactOptional() }).exactOptional().describe(`Kubernetes audit log admission; omitted fields use ${JSON.stringify(DEFAULT_KUBERNETES_AUDIT_LOG_READER_LIMITS)}. Line bytes bound one JSON record before decoding.`),
			expanded_bytes: bytes.exactOptional().describe("Aggregate plaintext work for archive-backed readers; omitted retains the encoded-size-derived allowance. Includes repeated readable logical occurrences.")
		});
		readerLimitGroups = {
			bun: bunReaderLimitsSchema,
			dotnet_bundle: dotnetBundleReaderLimitsSchema,
			node_sea: nodeSeaReaderLimitsSchema,
			godot: godotReaderLimitsSchema,
			android_vbmeta: androidVbmetaReaderLimitsSchema,
			android_sparse_image: androidSparseImageReaderLimitsSchema,
			android_super_image: androidSuperImageReaderLimitsSchema,
			media_asset: mediaAssetReaderLimitsSchema,
			swf: swfReaderLimitsSchema,
			iso9660: iso9660ReaderLimitsSchema,
			android_dtbo: androidDtboReaderLimitsSchema,
			deno: denoReaderLimitsSchema,
			wxapkg: wxapkgReaderLimitsSchema,
			zip: zipReaderLimitsSchema,
			ar: arReaderLimitsSchema,
			dotnet_assembly: dotnetAssemblyReaderLimitsSchema,
			dotnet_resources: dotnetResourcesReaderLimitsSchema,
			tar: tarReaderLimitsSchema,
			kubernetes_audit_log: kubernetesAuditLogReaderLimitsSchema
		};
		resolvedArtifactReaderLimitsSchema = z.strictObject({
			...readerLimitGroups,
			expanded_bytes: bytes.exactOptional()
		});
		artifactReaderLimitsSchema = resolvedArtifactReaderLimitsSchema.extend({
			android_vbmeta: androidVbmetaReaderLimitsSchema.exactOptional(),
			android_sparse_image: androidSparseImageReaderLimitsSchema.exactOptional(),
			android_super_image: androidSuperImageReaderLimitsSchema.exactOptional(),
			media_asset: mediaAssetReaderLimitsSchema.exactOptional(),
			swf: swfReaderLimitsSchema.exactOptional(),
			android_dtbo: androidDtboReaderLimitsSchema.exactOptional(),
			ar: arReaderLimitsSchema.exactOptional(),
			dotnet_assembly: dotnetAssemblyReaderLimitsSchema.exactOptional(),
			dotnet_resources: dotnetResourcesReaderLimitsSchema.exactOptional(),
			zip: zipReaderLimitsSchema.exactOptional(),
			kubernetes_audit_log: kubernetesAuditLogReaderLimitsSchema.exactOptional()
		});
		ARTIFACT_MEMBER_COUNT_PARAMETERS = [
			"artifact_limits.bun.module_count",
			"artifact_limits.dotnet_bundle.entry_count",
			"artifact_limits.node_sea.asset_count",
			"artifact_limits.deno.vfs_entries",
			"artifact_limits.zip.member_count",
			"artifact_limits.ar.header_count",
			"artifact_limits.dotnet_resources.resource_count",
			"artifact_limits.dotnet_assembly.resource_count"
		];
		resolveArtifactReaderLimits = (selected, memberCount = DEFAULT_ARTIFACT_MEMBER_COUNT) => ({
			bun: {
				...DEFAULT_BUN_READER_LIMITS,
				module_count: memberCount,
				...selected?.bun
			},
			dotnet_bundle: {
				...DEFAULT_DOTNET_BUNDLE_READER_LIMITS,
				entry_count: memberCount,
				...selected?.dotnet_bundle
			},
			node_sea: {
				...DEFAULT_NODE_SEA_READER_LIMITS,
				asset_count: memberCount,
				...selected?.node_sea
			},
			godot: {
				...DEFAULT_GODOT_READER_LIMITS,
				...selected?.godot
			},
			android_vbmeta: {
				...DEFAULT_ANDROID_VBMETA_READER_LIMITS,
				...selected?.android_vbmeta
			},
			android_sparse_image: {
				...DEFAULT_ANDROID_SPARSE_IMAGE_READER_LIMITS,
				...selected?.android_sparse_image
			},
			android_super_image: {
				...DEFAULT_ANDROID_SUPER_IMAGE_READER_LIMITS,
				...selected?.android_super_image
			},
			media_asset: {
				...DEFAULT_MEDIA_ASSET_READER_LIMITS,
				...selected?.media_asset
			},
			swf: {
				...DEFAULT_SWF_READER_LIMITS,
				...selected?.swf
			},
			iso9660: {
				...DEFAULT_ISO9660_READER_LIMITS,
				...selected?.iso9660
			},
			android_dtbo: {
				...DEFAULT_ANDROID_DTBO_READER_LIMITS,
				...selected?.android_dtbo
			},
			deno: {
				...DEFAULT_DENO_READER_LIMITS,
				vfs_entries: memberCount,
				...selected?.deno
			},
			wxapkg: {
				...DEFAULT_WXAPKG_READER_LIMITS,
				...selected?.wxapkg
			},
			zip: {
				...DEFAULT_ZIP_READER_LIMITS,
				member_count: memberCount,
				...selected?.zip
			},
			ar: {
				...DEFAULT_AR_READER_LIMITS,
				header_count: memberCount,
				...selected?.ar
			},
			dotnet_assembly: {
				...DEFAULT_DOTNET_ASSEMBLY_READER_LIMITS,
				resource_count: memberCount,
				...selected?.dotnet_assembly
			},
			dotnet_resources: {
				...DEFAULT_DOTNET_RESOURCES_READER_LIMITS,
				resource_count: memberCount,
				...selected?.dotnet_resources
			},
			tar: {
				...DEFAULT_TAR_READER_LIMITS,
				...selected?.tar
			},
			kubernetes_audit_log: {
				...DEFAULT_KUBERNETES_AUDIT_LOG_READER_LIMITS,
				...selected?.kubernetes_audit_log
			},
			...selected?.expanded_bytes === undefined ? {} : { expanded_bytes: selected.expanded_bytes }
		});
		artifactMemberCountSelected = (selected, parameter) => {
			switch (parameter) {
				case "artifact_limits.bun.module_count": return selected?.bun?.module_count !== undefined;
				case "artifact_limits.dotnet_bundle.entry_count": return selected?.dotnet_bundle?.entry_count !== undefined;
				case "artifact_limits.node_sea.asset_count": return selected?.node_sea?.asset_count !== undefined;
				case "artifact_limits.deno.vfs_entries": return selected?.deno?.vfs_entries !== undefined;
				case "artifact_limits.ar.header_count": return selected?.ar?.header_count !== undefined;
				case "artifact_limits.dotnet_resources.resource_count": return selected?.dotnet_resources?.resource_count !== undefined;
				case "artifact_limits.dotnet_assembly.resource_count": return selected?.dotnet_assembly?.resource_count !== undefined;
				case "artifact_limits.zip.member_count": return selected?.zip?.member_count !== undefined;
			}
		};
		artifactReaderLimitMaximum = (parameter) => {
			const [, group, field] = parameter.split(".");
			const schema = field === undefined ? bytes : readerLimitGroups[group].shape[field];
			const maximum = schema?.maxValue;
			if (maximum === undefined || maximum === null || !Number.isFinite(maximum)) throw new TypeError(`${parameter} names no bounded reader admission`);
			return maximum;
		};
	})))();
}

// dist/domain/agentBudgetOperations.js
var AGENT_BUDGET_OPERATIONS, AGENT_BUDGET_OPERATION_NAMES, isAgentBudgetOperation;
function init_agentBudgetOperations() {
	return (init_agentBudgetOperations = __esmMin((() => {
		AGENT_BUDGET_OPERATIONS = [
			"analyze_javascript_application",
			"analyze_web_bundle",
			"batch_decompile",
			"capture_browser_scenario",
			"decode_android_resources",
			"decode_interface_builder",
			"extract_artifact",
			"frida_session_status",
			"gdb_console",
			"get_call_graph",
			"inspect_android_class",
			"inspect_android_method",
			"inspect_android_package",
			"inspect_artifact",
			"inspect_binary_layout",
			"inspect_byte_entropy",
			"inspect_dart_aot",
			"inspect_deb_package",
			"inspect_devicetree",
			"inspect_elf_dependencies",
			"inspect_erlang_beam",
			"inspect_esp_nvs",
			"inspect_evm_interface",
			"inspect_evtx_archive",
			"inspect_firmware_mmio",
			"inspect_firmware_vector_table",
			"inspect_go_binary",
			"inspect_labview_artifact",
			"inspect_macho",
			"inspect_managed_artifact",
			"inspect_managed_members",
			"inspect_native_exports",
			"inspect_native_load_image",
			"inspect_nuget_nupkg",
			"inspect_oci_image_layout",
			"inspect_pcap_capture",
			"inspect_pe_imports",
			"inspect_pe_resources",
			"inspect_python_pyc",
			"inspect_rust_binary",
			"inspect_vsix_package",
			"inspect_baml",
			"inspect_uniffi_library",
			"recover_protobuf_descriptors",
			"inventory_managed_features",
			"inspect_wasm_artifact",
			"inspect_web_network_capture",
			"inspect_web_page",
			"inspect_with_objdump",
			"list_names",
			"list_procedures",
			"list_strings",
			"observe_web_execution",
			"procedure_address",
			"procedure_callees",
			"procedure_callers",
			"procedure_pseudo_code",
			"procedure_references",
			"resolve_containing_procedure",
			"search_procedures",
			"search_strings",
			"trace_android_references",
			"trace_feature",
			"trace_web_source_location",
			"xrefs"
		];
		AGENT_BUDGET_OPERATION_NAMES = new Set(AGENT_BUDGET_OPERATIONS);
		isAgentBudgetOperation = (name) => AGENT_BUDGET_OPERATION_NAMES.has(name);
	})))();
}

// dist/domain/analysisSettingDefinitions.js
var timer, asarRelatedProviders, asarOperations, ghidraDecompileOperations, windowsChangeTimeOperations, hopperAndGhidraBridgeOperations, ANALYSIS_SETTINGS, analysisSettingIds, analysisSettingIdSchema, analysisSettingLimitSchema, analysisParameterLimitSchema, analysisResultLimitSchema, recordedControlSchemas, analysisSettingDefinition, analysisSettingValueSchema, selectedAnalysisSetting, analysisSettingLimit, invocationLimit, invocationSettingLimit;
function init_analysisSettingDefinitions() {
	return (init_analysisSettingDefinitions = __esmMin((() => {
		init_analysisResourceLimits();
		init_javascriptAnalysisResourceControls();
		init_wasmArtifact();
		init_yaraMatches();
		init_producerResourceLimits();
		init_artifactReaderLimits();
		init_agentBudgetOperations();
		timer = {
			minimum: 1,
			maximum: MAX_NODE_TIMER_DELAY_MS,
			unit: "ms",
			appliesAt: "next_operation"
		};
		asarRelatedProviders = [
			"rea-javascript-application",
			"rea-cdp-electron",
			"rea-v8-inspector"
		];
		asarOperations = [
			"open_binary",
			"inspect_artifact",
			"inventory_artifact",
			"extract_artifact",
			"analyze_javascript_application",
			"inspect_electron_page",
			"observe_javascript_runtime"
		];
		ghidraDecompileOperations = [
			"procedure_pseudo_code",
			"analyze_function",
			"inspect_native_api",
			"decompile_all",
			"trace_native_values"
		];
		windowsChangeTimeOperations = [
			"open_binary",
			"export_web_scripts",
			"capture_process_scenario",
			"compare_process_captures",
			"inspect_analysis_view",
			"compare_bundles",
			"import_evidence_bundle",
			"inspect_android_package",
			"search_android_classes",
			"inspect_android_class",
			"inspect_android_method",
			"trace_android_references",
			"inventory_artifact",
			"inspect_artifact",
			"extract_artifact",
			"inspect_binary_layout",
			"inspect_recorded_crash"
		];
		hopperAndGhidraBridgeOperations = [
			"open_binary",
			"address_name",
			"comment",
			"current_address",
			"current_procedure",
			"current_document",
			"goto_address",
			"inline_comment",
			"list_bookmarks",
			"list_documents",
			"list_names",
			"list_procedures",
			"list_segments",
			"list_strings",
			"next_address",
			"prev_address",
			"procedure_address",
			"procedure_assembly",
			"procedure_callees",
			"procedure_callers",
			"procedure_info",
			"read_function_instructions",
			"read_bytes",
			"address_to_file_offset",
			"procedure_references",
			"procedure_pseudo_code",
			"resolve_containing_procedure",
			"search_procedures",
			"search_strings",
			"set_address_name",
			"set_addresses_names",
			"set_bookmark",
			"set_comment",
			"set_inline_comment",
			"unset_bookmark",
			"xrefs",
			"analyze_function",
			"binary_overview",
			"inspect_native_load_image",
			"search_bytes",
			"search_instructions",
			"annotate_native_function",
			"define_native_data_types",
			"inspect_native_data_type",
			"inspect_native_instruction",
			"resolve_native_call_targets"
		];
		ANALYSIS_SETTINGS = {
			"ghidra.decompile_max_payload_mib": {
				updateMode: "runtime",
				environment: "REA_GHIDRA_DECOMPILE_MAX_PAYLOAD_MIB",
				defaultValue: null,
				minimum: 1,
				maximum: MAXIMUM_GHIDRA_DECOMPILE_PAYLOAD_MIB,
				unit: "MiB",
				appliesAt: "next_operation",
				provider: "ghidra",
				operations: ghidraDecompileOperations
			},
			"artifact.member_count": {
				updateMode: "runtime",
				environment: "REA_ARTIFACT_MEMBER_COUNT",
				defaultValue: DEFAULT_ARTIFACT_MEMBER_COUNT,
				minimum: 1,
				maximum: MAXIMUM_ARTIFACT_READER_COUNT,
				unit: "count",
				appliesAt: "next_operation",
				provider: "rea-artifact-graph",
				relatedProviders: [
					"flutter",
					"rea-playwright-trace",
					"web-network-capture",
					"jadx"
				],
				operations: [
					"inspect_artifact",
					"inventory_artifact",
					"extract_artifact",
					"identify_flutter_build",
					"inspect_dart_aot",
					"inspect_playwright_trace",
					"inspect_web_network_capture",
					"inspect_android_jni_bindings"
				]
			},
			"asar.max_listing_bytes": {
				updateMode: "runtime",
				environment: "REA_ASAR_MAX_LISTING_BYTES",
				defaultValue: DEFAULT_ASAR_MAX_LISTING_BYTES,
				minimum: 1,
				maximum: MAXIMUM_ASAR_MAX_LISTING_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "rea-artifact-graph",
				relatedProviders: [...asarRelatedProviders],
				operations: [...asarOperations]
			},
			"ghidra.value_flow_max_operations": {
				updateMode: "runtime",
				environment: "REA_GHIDRA_VALUE_FLOW_MAX_OPERATIONS",
				defaultValue: DEFAULT_GHIDRA_VALUE_FLOW_MAX_OPERATIONS,
				minimum: 1,
				maximum: MAXIMUM_GHIDRA_VALUE_FLOW_RECORDS,
				unit: "count",
				appliesAt: "next_operation",
				provider: "ghidra",
				operations: [
					"analyze_function",
					"inspect_native_api",
					"trace_native_values"
				]
			},
			"ghidra.value_flow_max_inputs_per_operation": {
				updateMode: "runtime",
				environment: "REA_GHIDRA_VALUE_FLOW_MAX_INPUTS_PER_OPERATION",
				defaultValue: 64,
				minimum: 1,
				maximum: MAXIMUM_GHIDRA_VALUE_FLOW_RECORDS,
				unit: "count",
				appliesAt: "next_operation",
				provider: "ghidra",
				operations: [
					"analyze_function",
					"inspect_native_api",
					"trace_native_values"
				]
			},
			"ghidra.value_flow_max_edges": {
				updateMode: "runtime",
				environment: "REA_GHIDRA_VALUE_FLOW_MAX_EDGES",
				defaultValue: DEFAULT_GHIDRA_VALUE_FLOW_MAX_EDGES,
				minimum: 1,
				maximum: MAXIMUM_GHIDRA_VALUE_FLOW_RECORDS,
				unit: "count",
				appliesAt: "next_operation",
				provider: "ghidra",
				operations: [
					"analyze_function",
					"inspect_native_api",
					"trace_native_values"
				]
			},
			"ghidra.instruction_search_max_instructions": {
				updateMode: "runtime",
				environment: "REA_GHIDRA_INSTRUCTION_SEARCH_MAX_INSTRUCTIONS",
				defaultValue: DEFAULT_GHIDRA_INSTRUCTION_SEARCH_MAX_INSTRUCTIONS,
				minimum: 1,
				maximum: MAXIMUM_GHIDRA_INSTRUCTION_SEARCH_MAX_INSTRUCTIONS,
				unit: "count",
				appliesAt: "next_operation",
				provider: "ghidra",
				operations: ["search_instructions"]
			},
			"asar.max_header_bytes": {
				updateMode: "runtime",
				environment: "REA_ASAR_MAX_HEADER_BYTES",
				defaultValue: DEFAULT_ASAR_MAX_HEADER_BYTES,
				minimum: 1,
				maximum: MAXIMUM_ASAR_MAX_HEADER_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "rea-artifact-graph",
				relatedProviders: [...asarRelatedProviders],
				operations: [...asarOperations]
			},
			"ghidra.startup_timeout_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_GHIDRA_STARTUP_TIMEOUT_MS",
				defaultValue: DEFAULT_GHIDRA_STARTUP_TIMEOUT_MS,
				appliesAt: "next_startup",
				provider: "ghidra",
				operations: [
					"open_binary",
					"binary_overview",
					"list_documents",
					"list_procedures",
					"search_procedures",
					"list_strings",
					"search_strings",
					"procedure_pseudo_code",
					"procedure_assembly",
					"analyze_function",
					"decompile_all",
					"trace_native_values"
				]
			},
			"hopper.startup_timeout_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_HOPPER_STARTUP_TIMEOUT_MS",
				defaultValue: DEFAULT_HOPPER_STARTUP_TIMEOUT_MS,
				appliesAt: "next_startup",
				provider: "hopper",
				operations: [
					"open_binary",
					"binary_overview",
					"list_documents",
					"list_procedures",
					"search_procedures",
					"list_strings",
					"search_strings",
					"procedure_pseudo_code",
					"procedure_assembly",
					"analyze_function",
					"decompile_all",
					"trace_native_values"
				]
			},
			"ghidra.decompile_timeout_seconds": {
				updateMode: "runtime",
				environment: "REA_GHIDRA_DECOMPILE_TIMEOUT_SECONDS",
				defaultValue: null,
				minimum: 1,
				maximum: MAX_GHIDRA_DECOMPILE_TIMEOUT_SECONDS,
				unit: "seconds",
				appliesAt: "next_operation",
				provider: "ghidra",
				operations: ghidraDecompileOperations
			},
			"jadx.operation_timeout_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_JADX_OPERATION_TIMEOUT_MS",
				defaultValue: DEFAULT_JADX_OPERATION_TIMEOUT_MS,
				provider: "jadx",
				operations: [
					"inspect_android_package",
					"search_android_classes",
					"inspect_android_class",
					"inspect_android_method",
					"trace_android_references"
				]
			},
			"regex.matching_deadline_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_REGEX_MATCHING_DEADLINE_MS",
				defaultValue: DEFAULT_REGEX_MATCHING_DEADLINE_MS,
				maximum: MAX_NODE_TIMER_DELAY_MS,
				provider: "regex",
				relatedProviders: [
					"ida",
					"hopper",
					"kuna"
				],
				operations: ["search_strings", "search_procedures"]
			},
			"regex.worker_heap_request_mib": {
				updateMode: "runtime",
				environment: "REA_REGEX_WORKER_HEAP_REQUEST_MIB",
				defaultValue: 128,
				minimum: 7,
				maximum: MAXIMUM_REGEX_WORKER_HEAP_REQUEST_MIB,
				unit: "MiB",
				appliesAt: "next_worker",
				provider: "regex",
				relatedProviders: [
					"ida",
					"hopper",
					"kuna"
				],
				operations: ["search_strings", "search_procedures"]
			},
			"capture.decoder_old_generation_mib": {
				updateMode: "runtime",
				environment: "REA_CAPTURE_DECODER_OLD_GENERATION_MIB",
				defaultValue: 192,
				minimum: 8,
				maximum: MAXIMUM_CAPTURE_DECODER_OLD_GENERATION_MIB,
				unit: "MiB",
				appliesAt: "next_worker",
				provider: "capture",
				operations: ["inspect_web_network_capture"]
			},
			"capture.packet_json_expansion_bytes": {
				updateMode: "runtime",
				environment: "REA_CAPTURE_PACKET_JSON_EXPANSION_BYTES",
				defaultValue: DEFAULT_CAPTURE_PACKET_JSON_EXPANSION_BYTES,
				minimum: MINIMUM_CAPTURE_PACKET_JSON_EXPANSION_BYTES,
				maximum: MAXIMUM_CAPTURE_PACKET_JSON_EXPANSION_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "tshark-capture",
				operations: ["inspect_packet_capture"]
			},
			"javascript.analysis_timeout_ms": {
				updateMode: "runtime",
				...timer,
				defaultValue: JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.timeoutMs,
				provider: "rea-javascript-application",
				operations: ["analyze_javascript_application"],
				parameter: "analysis_timeout_ms"
			},
			"javascript.max_heap_mb": {
				updateMode: "runtime",
				defaultValue: JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.heapMb,
				minimum: 128,
				maximum: JAVASCRIPT_WORKER_HEAP_MIB_MAXIMUM,
				unit: "MiB",
				appliesAt: "next_worker",
				provider: "rea-javascript-application",
				operations: ["analyze_javascript_application"],
				parameter: "max_heap_mb"
			},
			"javascript.member_mutation_alias_states": {
				updateMode: "runtime",
				environment: "REA_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES",
				defaultValue: DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES,
				minimum: 1,
				maximum: MAXIMUM_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES,
				unit: "count",
				appliesAt: "next_operation",
				provider: "rea-javascript-application",
				relatedProviders: ["web-bundle-static-analysis"],
				operations: ["analyze_javascript_application", "analyze_web_bundle"]
			},
			"wasm.command_timeout_ms": {
				updateMode: "runtime",
				...timer,
				defaultValue: DEFAULT_WASM_COMMAND_TIMEOUT_MS,
				maximum: MAX_NODE_TIMER_DELAY_MS,
				provider: "wabt-artifact",
				operations: ["inspect_wasm_artifact"],
				parameter: "command_timeout_ms"
			},
			"yara.command_timeout_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_YARA_COMMAND_TIMEOUT_MS",
				defaultValue: YARA_SETTING_BOUNDS.command_timeout_ms.default_value,
				minimum: YARA_SETTING_BOUNDS.command_timeout_ms.minimum,
				maximum: YARA_SETTING_BOUNDS.command_timeout_ms.maximum,
				provider: "yara.command",
				operations: ["inspect_yara_matches"],
				parameter: "command_timeout_ms"
			},
			"yara.max_output_bytes": {
				updateMode: "runtime",
				environment: "REA_YARA_MAX_OUTPUT_BYTES",
				defaultValue: YARA_SETTING_BOUNDS.max_output_bytes.default_value,
				minimum: YARA_SETTING_BOUNDS.max_output_bytes.minimum,
				maximum: YARA_SETTING_BOUNDS.max_output_bytes.maximum,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "yara.command",
				operations: ["inspect_yara_matches"],
				parameter: "max_output_bytes"
			},
			"yara.max_matches": {
				updateMode: "runtime",
				environment: "REA_YARA_MAX_MATCHES",
				defaultValue: YARA_SETTING_BOUNDS.max_matches.default_value,
				minimum: YARA_SETTING_BOUNDS.max_matches.minimum,
				maximum: YARA_SETTING_BOUNDS.max_matches.maximum,
				unit: "count",
				appliesAt: "next_operation",
				provider: "yara.command",
				operations: ["inspect_yara_matches"],
				parameter: "max_matches"
			},
			"browser.timeline_retained_bytes": {
				updateMode: "runtime",
				defaultValue: DEFAULT_BROWSER_TIMELINE_RETAINED_BYTES,
				minimum: 1,
				maximum: MAXIMUM_BROWSER_TIMELINE_RETAINED_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "rea-cdp-browser",
				operations: ["observe_web_session"],
				parameter: "timeline_retained_bytes"
			},
			"native.matching_representation_bytes": {
				updateMode: "runtime",
				environment: "REA_NATIVE_MATCHING_REPRESENTATION_BYTES",
				defaultValue: DEFAULT_NATIVE_MATCHING_REPRESENTATION_BYTES,
				minimum: 1,
				maximum: MAXIMUM_NATIVE_MATCHING_REPRESENTATION_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "rea-function-comparison",
				operations: ["match_native_functions"]
			},
			"bridge.max_request_bytes": {
				updateMode: "runtime",
				environment: "REA_BRIDGE_MAX_REQUEST_BYTES",
				defaultValue: DEFAULT_BRIDGE_MAX_REQUEST_BYTES,
				minimum: MINIMUM_BRIDGE_MAX_REQUEST_BYTES,
				maximum: MAXIMUM_BRIDGE_MAX_REQUEST_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "hopper",
				relatedProviders: ["ghidra", "cutter"],
				operations: [
					...hopperAndGhidraBridgeOperations,
					"list_cutter_sessions",
					"cutter_command"
				]
			},
			"bridge.max_reply_bytes": {
				updateMode: "runtime",
				environment: "REA_BRIDGE_MAX_REPLY_BYTES",
				defaultValue: DEFAULT_BRIDGE_MAX_REPLY_BYTES,
				minimum: MINIMUM_BRIDGE_MAX_REPLY_BYTES,
				maximum: MAXIMUM_BRIDGE_MAX_REPLY_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "hopper",
				relatedProviders: ["ghidra"],
				operations: hopperAndGhidraBridgeOperations
			},
			"debugger.command_deadline_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_DEBUGGER_COMMAND_DEADLINE_MS",
				defaultValue: DEFAULT_DEBUGGER_COMMAND_DEADLINE_MS,
				minimum: 1,
				maximum: MAX_NODE_TIMER_DELAY_MS,
				provider: "gdb",
				relatedProviders: ["rizin"],
				operations: [
					"start_gdb_session",
					"gdb_console",
					"close_gdb_session",
					"start_rizin_debug_session",
					"rizin_debug_command",
					"close_rizin_debug_session"
				]
			},
			"debugger.max_command_output_bytes": {
				updateMode: "runtime",
				environment: "REA_DEBUGGER_MAX_COMMAND_OUTPUT_BYTES",
				defaultValue: DEFAULT_DEBUGGER_MAX_COMMAND_OUTPUT_BYTES,
				minimum: 1,
				maximum: MAXIMUM_DEBUGGER_MAX_COMMAND_OUTPUT_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "gdb",
				relatedProviders: ["rizin"],
				operations: ["gdb_console", "rizin_debug_command"]
			},
			"hopper.caller_scan_budget_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_HOPPER_CALLER_SCAN_BUDGET_MS",
				defaultValue: DEFAULT_HOPPER_CALLER_SCAN_BUDGET_MS,
				minimum: 1,
				provider: "hopper",
				operations: [
					"procedure_callers",
					"analyze_function",
					"procedure_references"
				]
			},
			"jeb.mcp_timeout_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_JEB_MCP_TIMEOUT_MS",
				defaultValue: DEFAULT_JEB_MCP_TIMEOUT_MS,
				provider: "jeb",
				operations: [
					"inspect_jeb_client",
					"open_jeb_project",
					"list_jeb_units",
					"decompile_jeb_item"
				]
			},
			"kuna.project_timeout_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_KUNA_PROJECT_TIMEOUT_MS",
				defaultValue: DEFAULT_KUNA_PROJECT_TIMEOUT_MS,
				provider: "kuna",
				operations: [
					"list_strings",
					"search_strings",
					"list_procedures",
					"search_procedures",
					"xrefs",
					"procedure_callers",
					"procedure_callees",
					"procedure_pseudo_code",
					"procedure_assembly",
					"analyze_function"
				]
			},
			"kuna.function_timeout_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_KUNA_TIMEOUT_MS",
				defaultValue: DEFAULT_KUNA_FUNCTION_TIMEOUT_MS,
				provider: "kuna",
				operations: [
					"procedure_pseudo_code",
					"procedure_assembly",
					"analyze_function",
					"list_procedures"
				]
			},
			"pwntools.max_input_bytes": {
				updateMode: "runtime",
				environment: "REA_PWNTOOLS_MAX_INPUT_BYTES",
				defaultValue: DEFAULT_PWNTOOLS_MAX_INPUT_BYTES,
				minimum: 1,
				maximum: MAXIMUM_PWNTOOLS_MAX_INPUT_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "pwntools",
				operations: ["inspect_binary_layout", "inspect_recorded_crash"],
				parameter: "producer_limits.input_bytes"
			},
			"producer.output_bytes": {
				updateMode: "runtime",
				environment: "REA_PRODUCER_OUTPUT_BYTES",
				defaultValue: BOUNDED_PRODUCER_LIMITS.output_bytes,
				minimum: 1,
				maximum: Number.MAX_SAFE_INTEGER,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "producer",
				relatedProviders: [
					"tshark-capture",
					"sigrok-recording",
					"apktool",
					"rea-artifact-graph"
				],
				operations: [
					"inspect_packet_capture",
					"decode_signal_recording",
					"inspect_signal_decoders",
					"decode_android_resources",
					"inspect_asset_catalog"
				],
				parameter: "producer_limits.output_bytes"
			},
			"windows.change_time_drift_ms": {
				updateMode: "runtime",
				environment: "REA_WINDOWS_CHANGE_TIME_DRIFT_MS",
				defaultValue: DEFAULT_WINDOWS_CHANGE_TIME_DRIFT_MS,
				minimum: 1,
				maximum: MAXIMUM_WINDOWS_CHANGE_TIME_DRIFT_MS,
				unit: "ms",
				appliesAt: "next_operation",
				provider: "rea-artifact-graph",
				relatedProviders: ["jadx"],
				operations: windowsChangeTimeOperations
			},
			"windows.change_time_settle_poll_ms": {
				updateMode: "runtime",
				environment: "REA_WINDOWS_CHANGE_TIME_SETTLE_POLL_MS",
				defaultValue: 25,
				minimum: 1,
				maximum: MAXIMUM_WINDOWS_CHANGE_TIME_SETTLE_POLL_MS,
				unit: "ms",
				appliesAt: "next_operation",
				provider: "rea-artifact-graph",
				relatedProviders: ["jadx"],
				operations: windowsChangeTimeOperations
			},
			"windows.change_time_settle_max_polls": {
				updateMode: "runtime",
				environment: "REA_WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS",
				defaultValue: 40,
				minimum: 1,
				maximum: MAXIMUM_WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS,
				unit: "count",
				appliesAt: "next_operation",
				provider: "rea-artifact-graph",
				relatedProviders: ["jadx"],
				operations: windowsChangeTimeOperations
			},
			"zstd.max_frames": {
				updateMode: "runtime",
				environment: "REA_ZSTD_MAX_FRAMES",
				defaultValue: DEFAULT_ZSTD_MAX_FRAMES,
				minimum: 1,
				maximum: MAXIMUM_ZSTD_MAX_FRAMES,
				unit: "count",
				appliesAt: "next_operation",
				provider: "rea-artifact-graph",
				relatedProviders: [
					"gpu-code-objects",
					"rea-dwarf-units",
					"rea-native-toolchain",
					"rea-elf-notes",
					"rea-binary-hardening",
					"rea-elf-unwind-ranges",
					"rea-native-exports",
					"rea-native-initializers",
					"rea-kernel-module",
					"rea-elf-debug-link",
					"go-build-info",
					"rust-auditable",
					"il2cpp-metadata",
					"jadx"
				],
				operations: [
					"inspect_artifact",
					"extract_artifact",
					"inspect_gpu_code_objects",
					"inspect_dwarf_units",
					"identify_native_toolchain",
					"inspect_elf_notes",
					"inspect_binary_hardening",
					"inspect_elf_unwind_ranges",
					"inspect_native_exports",
					"inspect_native_initializers",
					"inspect_kernel_module",
					"inspect_elf_debug_link",
					"inspect_go_binary",
					"inspect_rust_binary",
					"inspect_il2cpp_metadata",
					"inspect_android_jni_bindings"
				]
			},
			"delivery.agent_result_budget_bytes": {
				updateMode: "runtime",
				environment: "REA_AGENT_RESULT_BUDGET_BYTES",
				defaultValue: DEFAULT_AGENT_RESULT_BUDGET_BYTES,
				minimum: MINIMUM_AGENT_RESULT_BUDGET_BYTES,
				maximum: MAXIMUM_AGENT_RESULT_BUDGET_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "rea-delivery",
				operations: AGENT_BUDGET_OPERATIONS
			},
			"delivery.cli_retained_evidence_bytes": {
				updateMode: "runtime",
				environment: "REA_CLI_RETAINED_EVIDENCE_BYTES",
				defaultValue: DEFAULT_CLI_RETAINED_EVIDENCE_BYTES,
				minimum: 0,
				maximum: MAXIMUM_CLI_RETAINED_EVIDENCE_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "rea-delivery",
				operations: AGENT_BUDGET_OPERATIONS
			}
		};
		analysisSettingIds = Object.keys(ANALYSIS_SETTINGS);
		analysisSettingIdSchema = z.enum(analysisSettingIds);
		analysisSettingLimitSchema = z.strictObject({
			setting: analysisSettingIdSchema,
			effective_value: z.number().nullable(),
			unit: z.enum([
				"bytes",
				"ms",
				"seconds",
				"MiB",
				"count"
			]),
			minimum: z.number(),
			maximum: z.number(),
			source: z.enum([
				"default",
				"setting",
				"runtime",
				"request"
			]).exactOptional(),
			applies_at: z.enum([
				"next_operation",
				"next_worker",
				"next_startup"
			]),
			agent_editable: z.literal(true),
			scope: z.literal("rea-runtime"),
			update_mode: z.enum([
				"runtime",
				"restart",
				"parameter"
			]),
			pending_restart: z.literal(false),
			required_value: z.number().exactOptional(),
			parameter: z.string().exactOptional()
		});
		analysisParameterLimitSchema = z.strictObject({
			control_kind: z.literal("parameter"),
			parameter: z.string(),
			effective_value: z.number(),
			unit: z.enum([
				"bytes",
				"ms",
				"seconds",
				"MiB",
				"count"
			]),
			minimum: z.number(),
			maximum: z.number(),
			default_value: z.number(),
			applies_at: z.literal("next_call"),
			required_value: z.number().exactOptional()
		});
		analysisResultLimitSchema = z.union([analysisSettingLimitSchema, analysisParameterLimitSchema]);
		recordedControlSchemas = z.registry();
		recordedControlSchemas.add(analysisSettingLimitSchema, { recordedControl: true });
		recordedControlSchemas.add(analysisParameterLimitSchema, { recordedControl: true });
		analysisSettingDefinition = (id) => ANALYSIS_SETTINGS[id];
		analysisSettingValueSchema = (id) => {
			const definition = analysisSettingDefinition(id);
			const number = z.number().int().min(definition.minimum).max(definition.maximum);
			return id === "ghidra.decompile_timeout_seconds" || id === "ghidra.decompile_max_payload_mib" ? number.nullable() : number;
		};
		selectedAnalysisSetting = (request, override, fallback) => {
			if (request !== undefined) return {
				value: request,
				source: "request"
			};
			if (override !== undefined) return {
				value: override,
				source: "runtime"
			};
			return {
				value: fallback,
				source: "default"
			};
		};
		analysisSettingLimit = (setting, effective_value, source) => {
			const definition = analysisSettingDefinition(setting);
			return {
				setting,
				effective_value,
				...source === undefined ? {} : { source },
				unit: definition.unit,
				minimum: definition.minimum,
				maximum: definition.maximum,
				applies_at: definition.appliesAt,
				agent_editable: true,
				scope: "rea-runtime",
				update_mode: source === "request" ? "parameter" : definition.updateMode,
				pending_restart: false,
				...definition.parameter === undefined ? {} : { parameter: definition.parameter }
			};
		};
		invocationLimit = (limit) => {
			if (!("control_kind" in limit)) return invocationSettingLimit(limit);
			return limit.control_kind === "environment" ? {
				...limit,
				applies_at: "next_invocation"
			} : { ...limit };
		};
		invocationSettingLimit = ({ applies_at: _appliesAt, scope: _scope, ...facts }) => {
			const environment = analysisSettingDefinition(facts.setting).environment;
			return {
				...facts,
				applies_at: "next_invocation",
				scope: "rea-invocation",
				...environment === undefined ? {} : { environment }
			};
		};
	})))();
}

// dist/domain/analysisOperationSnapshot.js
var snapshots, runWithAnalysisOperationSnapshot, currentAnalysisOperationSnapshot, currentAnalysisSettingOverride;
function init_analysisOperationSnapshot() {
	return (init_analysisOperationSnapshot = __esmMin((() => {
		snapshots = new AsyncLocalStorage();
		runWithAnalysisOperationSnapshot = (snapshot, operation) => snapshots.run(snapshot, operation);
		currentAnalysisOperationSnapshot = () => snapshots.getStore();
		currentAnalysisSettingOverride = (setting) => currentAnalysisOperationSnapshot()?.overrides[setting];
	})))();
}

// dist/domain/parseFailureAnalysisError.js
var isParseLimit, parseLimitConstraint, toolsListPageBudgetConstraint, parseFailureAnalysisError;
function init_parseFailureAnalysisError() {
	return (init_parseFailureAnalysisError = __esmMin((() => {
		init_analysisErrorCore();
		init_parseFailure();
		isParseLimit = (cause, format) => cause instanceof ParseFailureError && cause.failure.kind === "limit" && cause.failure.format === format;
		parseLimitConstraint = (operation, resource, cause, options) => {
			const { detail, limit } = cause.failure;
			const { path, legacyMaximumKey, reportedLimitContext, ...errorOptions } = options;
			const reportedLimit = legacyMaximumKey === undefined ? reportedParseLimit(limit) : { [legacyMaximumKey]: limit.maximum };
			return new AnalysisResourceConstraintError(operation, resource, path === undefined ? detail : `Selected artifact ${path}: ${detail}`, {
				...reportedLimitContext,
				...reportedLimit
			}, {
				...errorOptions,
				cause
			});
		};
		toolsListPageBudgetConstraint = (budget, toolName, options) => {
			return new AnalysisResourceConstraintError("tools/list", "transport", `Advertised tool ${toolName} is larger than the tools/list page budget.`, {
				setting: budget.setting,
				effective_bytes: budget.bytes,
				source: budget.source,
				default_bytes: budget.defaultBytes,
				floor_bytes: budget.floorBytes,
				maximum_bytes: budget.maximumBytes,
				tool_name: toolName
			}, options);
		};
		parseFailureAnalysisError = (operation, path, cause, options) => {
			if (!(cause instanceof ParseFailureError)) return undefined;
			const { failure } = cause;
			switch (failure.kind) {
				case "limit": return undefined;
				case "unrecognized":
				case "unsupported":
				case "malformed":
				case "truncated": return new AnalysisTargetFailureError(operation, path, failure, {
					...options,
					cause
				});
			}
		};
	})))();
}

// dist/domain/compression/zstandardFrameAllowance.js
var ZSTD_MAX_FRAMES_ENVIRONMENT, ZSTD_MAX_FRAMES_SETTING, constraint, decimalInteger, zstandardMaxFramesSchema, invalidSeed, resolveZstandardFrameAllowance, currentZstandardFrameAllowance, zstandardWorkLimitFacts, ZstandardFrameAllowanceError, zstandardFrameAllowanceCause, projectZstandardFrameAllowance;
function init_zstandardFrameAllowance() {
	return (init_zstandardFrameAllowance = __esmMin((() => {
		init_analysisResourceLimits();
		init_analysisSettingDefinitions();
		init_analysisErrorCore();
		init_analysisOperationSnapshot();
		init_configurationErrors();
		init_parseFailureAnalysisError();
		init_parseFailure();
		init_result();
		ZSTD_MAX_FRAMES_ENVIRONMENT = "REA_ZSTD_MAX_FRAMES";
		ZSTD_MAX_FRAMES_SETTING = "zstd.max_frames";
		constraint = `${ZSTD_MAX_FRAMES_ENVIRONMENT} must be a decimal integer from ${String(1)} to ${String(MAXIMUM_ZSTD_MAX_FRAMES)} frames; the default is ${String(DEFAULT_ZSTD_MAX_FRAMES)}.`;
		decimalInteger = /^[1-9]\d*$/u;
		zstandardMaxFramesSchema = z.string().regex(decimalInteger, { error: constraint }).refine((value) => {
			if (!decimalInteger.test(value)) return true;
			const parsed = BigInt(value);
			return parsed >= BigInt(1) && parsed <= BigInt(65536);
		}, { error: constraint }).transform(Number);
		invalidSeed = () => new ConfigurationError(constraint, {
			remediationAction: `On a running MCP session, call update_analysis_settings for ${ZSTD_MAX_FRAMES_SETTING}, then retry. For CLI or future REA processes, correct ${ZSTD_MAX_FRAMES_ENVIRONMENT} in the launch environment.`,
			settings: [{
				setting: ZSTD_MAX_FRAMES_ENVIRONMENT,
				constraint,
				update_mode: "runtime",
				pending_restart: false
			}]
		});
		resolveZstandardFrameAllowance = (environment, override = currentAnalysisSettingOverride(ZSTD_MAX_FRAMES_SETTING)) => {
			if (override !== undefined) return ok({
				maxFrames: override,
				source: "runtime"
			});
			const raw = environment[ZSTD_MAX_FRAMES_ENVIRONMENT];
			if (raw === undefined) return ok({
				maxFrames: DEFAULT_ZSTD_MAX_FRAMES,
				source: "default"
			});
			const parsed = zstandardMaxFramesSchema.safeParse(raw);
			return parsed.success ? ok({
				maxFrames: parsed.data,
				source: "setting"
			}) : err(invalidSeed());
		};
		currentZstandardFrameAllowance = () => resolveZstandardFrameAllowance(process.env);
		zstandardWorkLimitFacts = (allowance) => ({
			reason: "work_limit",
			setting: ZSTD_MAX_FRAMES_SETTING,
			value: allowance.maxFrames,
			source: allowance.source,
			minimum: 1,
			maximum: MAXIMUM_ZSTD_MAX_FRAMES
		});
		ZstandardFrameAllowanceError = class extends ParseFailureError {
			reason = "work_limit";
			setting = ZSTD_MAX_FRAMES_SETTING;
			value;
			source;
			minimum;
			maximum;
			offset;
			constructor(allowance, offset) {
				const facts = zstandardWorkLimitFacts(allowance);
				const detail = `${facts.setting} is ${String(facts.value)} (source ${facts.source}, range ${String(facts.minimum)}..${String(facts.maximum)})`;
				super({
					kind: "limit",
					format: "zstd",
					detail,
					offset,
					field: facts.reason,
					limit: {
						name: facts.setting,
						maximum: facts.value
					}
				});
				this.name = "ZstandardFrameAllowanceError";
				this.value = facts.value;
				this.source = facts.source;
				this.minimum = facts.minimum;
				this.maximum = facts.maximum;
				this.offset = offset;
			}
		};
		zstandardFrameAllowanceCause = (cause) => cause instanceof ZstandardFrameAllowanceError ? cause : cause instanceof AnalysisResourceConstraintError && cause.cause instanceof ZstandardFrameAllowanceError ? cause.cause : undefined;
		projectZstandardFrameAllowance = (operation, error) => parseLimitConstraint(operation, "cpu", error, {
			retryable: false,
			limit: analysisSettingLimit(error.setting, error.value, error.source),
			reportedLimitContext: {
				setting: error.setting,
				value: error.value,
				source: error.source,
				minimum: error.minimum,
				maximum: error.maximum
			}
		});
	})))();
}

// dist/domain/safeJson.js
var failedParse, safeParseUtf8Json, safeParseJson;
function init_safeJson() {
	return (init_safeJson = __esmMin((() => {
		init_strictUtf8();
		init_errorMessage();
		failedParse = (cause) => ({
			ok: false,
			error: errorMessage(cause),
			cause
		});
		safeParseUtf8Json = (bytes) => {
			let text;
			try {
				text = decodeStrictUtf8(bytes, "preserve");
			} catch (cause) {
				return failedParse(cause);
			}
			return safeParseJson(text);
		};
		safeParseJson = (value, reviver) => {
			try {
				return {
					ok: true,
					value: JSON.parse(value, reviver)
				};
			} catch (cause) {
				return failedParse(cause);
			}
		};
	})))();
}

// dist/domain/artifactIntegrity.js
var sha256, md5, crc32, artifactIntegrityClaimSchema, artifactSha256PairSchema, artifactMd5PairSchema, artifactDfuCrc32PairSchema, artifactCrc32PairSchema, artifactIntegrityPair, artifactIntegrityPairOf, signedAfterPackingExplanationSchema, artifactIntegrityDetails, artifactContainerIntegrityDetails, projectedDigests, projectArtifactIntegrityDetails;
function init_artifactIntegrity() {
	return (init_artifactIntegrity = __esmMin((() => {
		sha256 = z.string().regex(/^[a-f0-9]{64}$/u);
		md5 = z.string().regex(/^[a-f0-9]{32}$/u);
		crc32 = z.string().regex(/^[a-f0-9]{8}$/u);
		artifactIntegrityClaimSchema = z.discriminatedUnion("algorithm", [z.strictObject({
			algorithm: z.literal("sha256"),
			digest: sha256
		}), z.strictObject({
			algorithm: z.literal("md5"),
			digest: md5
		})]);
		artifactSha256PairSchema = z.object({
			declared_sha256: sha256,
			observed_sha256: sha256
		});
		artifactMd5PairSchema = z.object({
			algorithm: z.literal("md5"),
			declared_md5: md5,
			observed_md5: md5
		});
		artifactDfuCrc32PairSchema = z.object({
			algorithm: z.literal("dfu-crc32"),
			declared_crc32: crc32,
			observed_crc32: crc32
		});
		artifactCrc32PairSchema = z.object({
			algorithm: z.literal("crc32"),
			declared_crc32: crc32,
			observed_crc32: crc32
		});
		artifactIntegrityPair = (claim, observed) => claim.algorithm === "sha256" ? {
			declared_sha256: claim.digest,
			observed_sha256: observed
		} : {
			algorithm: "md5",
			declared_md5: claim.digest,
			observed_md5: observed
		};
		artifactIntegrityPairOf = (pair) => {
			if ("declared_sha256" in pair) return {
				declared_sha256: pair.declared_sha256,
				observed_sha256: pair.observed_sha256
			};
			return pair.algorithm === "md5" ? {
				algorithm: pair.algorithm,
				declared_md5: pair.declared_md5,
				observed_md5: pair.observed_md5
			} : {
				algorithm: pair.algorithm,
				declared_crc32: pair.declared_crc32,
				observed_crc32: pair.observed_crc32
			};
		};
		signedAfterPackingExplanationSchema = z.strictObject({
			kind: z.literal("signed-after-packing"),
			platform: z.literal("pe-authenticode"),
			unsigned_sha256: sha256,
			certificate_table_bytes: z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
			signer_subjects: z.array(z.string()),
			/** False when a signer identity or certificate table could not be resolved. */
			signer_subjects_complete: z.boolean()
		});
		artifactIntegrityDetails = (logicalPath, claim, observed, unpacked, signingExplanation) => ({
			logicalPath,
			unpacked,
			...claim?.algorithm === "md5" ? {
				algorithm: "md5",
				declaredMd5: claim.digest,
				calculatedMd5: observed
			} : {
				declaredSha256: claim?.digest ?? null,
				calculatedSha256: observed,
				...signingExplanation === undefined ? {} : { signingExplanation }
			}
		});
		artifactContainerIntegrityDetails = (logicalPath, pair) => ({
			logicalPath,
			unpacked: false,
			algorithm: pair.algorithm,
			declaredCrc32: pair.declared_crc32,
			calculatedCrc32: pair.observed_crc32
		});
		projectedDigests = (details) => {
			if ("declaredSha256" in details) return {
				declared_sha256: details.declaredSha256,
				calculated_sha256: details.calculatedSha256,
				...details.signingExplanation === undefined ? {} : { signing_explanation: details.signingExplanation }
			};
			return details.algorithm === "md5" ? {
				algorithm: details.algorithm,
				declared_md5: details.declaredMd5,
				calculated_md5: details.calculatedMd5
			} : {
				algorithm: details.algorithm,
				declared_crc32: details.declaredCrc32,
				calculated_crc32: details.calculatedCrc32
			};
		};
		projectArtifactIntegrityDetails = (details) => ({
			logical_path: details.logicalPath,
			...projectedDigests(details),
			unpacked: details.unpacked
		});
	})))();
}

// dist/domain/analysisErrorRecovery.js
var analysisCleanupRetrySchema, cleanupRetryRecovery, cleanupRetryRemediation, analysisErrorRecoverySchema;
function init_analysisErrorRecovery() {
	return (init_analysisErrorRecovery = __esmMin((() => {
		analysisCleanupRetrySchema = z.object({ operation: z.literal("close_binary") }).strict();
		cleanupRetryRecovery = (retry) => ({
			kind: "retry_cleanup",
			operation: retry.operation
		});
		cleanupRetryRemediation = (retry) => `This connection retains that cleanup. Keep it open; after the reported condition settles or is resolved, call ${retry.operation} without snapshot_path and check its result. That call retries the retained cleanup without rerunning the failed analysis, preserves investigation Evidence and Unknown history, and can report cleanup_incomplete again.`;
		analysisErrorRecoverySchema = z.discriminatedUnion("kind", [
			z.object({
				kind: z.literal("inspect_input_contract"),
				operation: z.string().min(1)
			}).strict(),
			z.object({
				kind: z.literal("inspect_timeout_state"),
				operation: z.string().min(1),
				timeout_ms: z.number().int().positive()
			}).strict(),
			z.object({
				kind: z.literal("retry_cleanup"),
				operation: z.string().min(1)
			}).strict()
		]);
	})))();
}

// dist/domain/artifactOperationError.js
var ARTIFACT_INTEGRITY_CHECKS, INTEGRITY_CHECK_MEANS_CHANGED, integrityCheckMeansChanged, ArtifactOperationError, artifactDetailsMessage;
function init_artifactOperationError() {
	return (init_artifactOperationError = __esmMin((() => {
		init_artifactIntegrity();
		init_analysisErrorBase();
		ARTIFACT_INTEGRITY_CHECKS = [
			"foreign-entry",
			"entry-metadata",
			"container-identity",
			"admitted-identity",
			"unpacked-entry-identity",
			"member-identity",
			"image-checksum",
			"read-coverage",
			"declared-size",
			"reader-ownership",
			"declared-digest",
			"layout-consistency",
			"reconstruction",
			"inventory-node",
			"output-readback",
			"output-lifecycle",
			"traversal-coverage"
		];
		INTEGRITY_CHECK_MEANS_CHANGED = {
			"foreign-entry": false,
			"entry-metadata": false,
			"container-identity": true,
			"admitted-identity": false,
			"unpacked-entry-identity": true,
			"member-identity": true,
			"image-checksum": false,
			"read-coverage": true,
			"declared-size": false,
			"reader-ownership": false,
			"declared-digest": false,
			"layout-consistency": false,
			reconstruction: false,
			"inventory-node": false,
			"output-readback": false,
			"output-lifecycle": false,
			"traversal-coverage": true
		};
		integrityCheckMeansChanged = (check) => check !== undefined && INTEGRITY_CHECK_MEANS_CHANGED[check];
		ArtifactOperationError = class extends AnalysisError {
			operation;
			reason;
			artifactDetails;
			detail;
			_tag = "ArtifactOperationError";
			userMessage;
			remediationAction;
			admission;
			boundary;
			readerLimit;
			parserLimit;
			/** For a `limit` reason, the release-fixed allowance that refused the input. */
			fixedAllowance;
			/** For an `integrity` reason, the check the producing reader named. */
			integrityCheck;
			constructor(operation, reason, artifactDetails, detail, options) {
				super(artifactDetails === undefined ? `Artifact ${operation} failed: ${reason}` : artifactDetailsMessage(operation, reason, artifactDetails), options);
				this.operation = operation;
				this.reason = reason;
				this.artifactDetails = artifactDetails;
				this.detail = detail;
				this.admission = options?.admission;
				this.boundary = options?.boundary;
				this.readerLimit = options?.readerLimit;
				this.parserLimit = options?.parserLimit;
				this.fixedAllowance = options?.fixedAllowance;
				this.integrityCheck = options?.integrityCheck;
				this.remediationAction = options?.remediationAction;
				this.userMessage = options?.userMessage ?? (options?.admission === undefined ? undefined : detail);
			}
		};
		artifactDetailsMessage = (operation, reason, details) => {
			const { logical_path, ...facts } = projectArtifactIntegrityDetails(details);
			const description = Object.entries(facts).map(([key, value]) => `${key}=${String(value ?? "unavailable")}`).join(", ");
			return `Artifact ${operation} failed: ${reason} at ${logical_path} (${description})`;
		};
	})))();
}

// dist/domain/apple/appleBundleTypes.js
var APPLE_BUNDLE_EXTENSION, OPENABLE_APPLE_BUNDLE_EXTENSIONS, openableAppleBundleExtension, UNOPENED_APPLE_BUNDLE_EXTENSIONS, isUnopenedAppleBundleExtension, OPENABLE_APPLE_BUNDLE_TYPES_TEXT, INFO_PLIST_DECODE_MIB;
function init_appleBundleTypes() {
	return (init_appleBundleTypes = __esmMin((() => {
		APPLE_BUNDLE_EXTENSION = /\.(?:app|appex|xpc|framework|systemextension|dext|bundle|plugin|qlgenerator|mdimporter)$/iu;
		OPENABLE_APPLE_BUNDLE_EXTENSIONS = [
			".app",
			".appex",
			".framework",
			".xpc",
			".systemextension",
			".bundle",
			".plugin"
		];
		openableAppleBundleExtension = (extension) => {
			const lower = extension.toLowerCase();
			return OPENABLE_APPLE_BUNDLE_EXTENSIONS.find((candidate) => candidate === lower);
		};
		UNOPENED_APPLE_BUNDLE_EXTENSIONS = [
			".dext",
			".kext",
			".qlgenerator",
			".mdimporter"
		];
		isUnopenedAppleBundleExtension = (extension) => UNOPENED_APPLE_BUNDLE_EXTENSIONS.includes(extension.toLowerCase());
		OPENABLE_APPLE_BUNDLE_TYPES_TEXT = OPENABLE_APPLE_BUNDLE_EXTENSIONS.join(", ");
		INFO_PLIST_DECODE_MIB = 16;
	})))();
}

// dist/domain/symlinkTarget.js
var observedSymlinkTarget;
function init_symlinkTarget() {
	return (init_symlinkTarget = __esmMin((() => {
		init_strictUtf8();
		observedSymlinkTarget = (raw) => {
			return {
				text: isStrictUtf8(raw) ? raw.toString("utf8") : null,
				hex: raw.toString("hex")
			};
		};
	})))();
}

// dist/domain/jsonDuplicateMember.js
function parseJsonWithDuplicatePolicy(text, policy, read) {
	const reviver = typeof read === "function" ? read : undefined;
	const observation = typeof read === "object" ? read : undefined;
	let value;
	try {
		value = JSON.parse(text, reviver);
	} catch (cause) {
		return {
			ok: false,
			cause
		};
	}
	if (policy === "last-wins") return {
		ok: true,
		value
	};
	const members = observeJsonMembers(text, observation === undefined ? undefined : {
		...observation,
		root: value
	});
	if (members.duplicate !== undefined) return {
		ok: false,
		duplicate: members.duplicate
	};
	return members.firstObjectMember === undefined ? {
		ok: true,
		value
	} : {
		ok: true,
		value,
		firstObjectMember: members.firstObjectMember
	};
}
var QUOTE, BACKSLASH, parseJsonStringLiteral, parseLastWinsJson, decimalMemberPrefix, mayHaveDecimalMember, decimalMemberValue, JsonNumberSourceCursor, findDuplicateJsonMember, observeJsonMembers;
function init_jsonDuplicateMember() {
	return (init_jsonDuplicateMember = __esmMin((() => {
		init_isRecord();
		QUOTE = 34;
		BACKSLASH = 92;
		parseJsonStringLiteral = (raw) => JSON.parse(raw);
		parseLastWinsJson = (text, reviver) => JSON.parse(text, reviver);
		decimalMemberPrefix = String.raw`:[\t\r\n ]*-?\d+[.Ee]`;
		mayHaveDecimalMember = new RegExp(decimalMemberPrefix, "u");
		decimalMemberValue = /[\t\r\n ]*:[\t\r\n ]*(-?\d+(?:\.\d+(?:[Ee][+-]?\d+)?|[Ee][+-]?\d+))/y;
		JsonNumberSourceCursor = class {
			observation;
			#objects = [];
			#next;
			constructor(observation) {
				this.observation = observation;
				this.#next = asRecord(observation.root);
			}
			enter(object) {
				this.#objects.push(object ? this.#next : undefined);
				this.#next = undefined;
			}
			leave() {
				this.#objects.pop();
			}
			member(name, source, end) {
				const owner = this.#objects.at(-1);
				if (owner === undefined) return;
				const value = owner[name];
				this.#next = asRecord(value);
				if (name !== this.observation.name || typeof value !== "number") return;
				decimalMemberValue.lastIndex = end;
				const raw = decimalMemberValue.exec(source)?.[1];
				if (raw !== undefined) this.observation.read(owner, value, raw);
			}
		};
		findDuplicateJsonMember = (text) => observeJsonMembers(text).duplicate;
		observeJsonMembers = (text, observation) => {
			const cursor = observation !== undefined && mayHaveDecimalMember.test(text) ? new JsonNumberSourceCursor(observation) : undefined;
			const open = [];
			let expectName = false;
			let firstObjectMember;
			for (let index = 0; index < text.length; index++) {
				const code = text.charCodeAt(index);
				if (code === QUOTE) {
					const start = index;
					const shortEnd = start + 32;
					for (index++; index < shortEnd && text.charCodeAt(index) !== QUOTE; index++) if (text.charCodeAt(index) === BACKSLASH) index++;
					if (index >= shortEnd) {
						let quote = text.indexOf("\"", index);
						while (quote >= 0) {
							let escapeStart = quote;
							while (escapeStart > index && text.charCodeAt(escapeStart - 1) === BACKSLASH) escapeStart--;
							if ((quote - escapeStart) % 2 === 0) break;
							index = quote + 1;
							quote = text.indexOf("\"", index);
						}
						index = quote < 0 ? text.length : quote;
					}
					if (!expectName) continue;
					expectName = false;
					const names = open.at(-1);
					if (names === null || names === undefined) continue;
					const raw = text.slice(start, index + 1);
					const name = raw.includes("\\") ? JSON.parse(raw) : raw.slice(1, -1);
					if (open.length === 1) firstObjectMember ??= name;
					if (names.has(name)) return {
						firstObjectMember,
						duplicate: {
							name,
							offset: start
						}
					};
					names.add(name);
					cursor?.member(name, text, index + 1);
					continue;
				}
				switch (text[index]) {
					case "{":
						cursor?.enter(true);
						open.push(new Set());
						expectName = true;
						break;
					case "[":
						cursor?.enter(false);
						open.push(null);
						break;
					case "}":
					case "]":
						cursor?.leave();
						open.pop();
						expectName = false;
						break;
					case ",":
						expectName = open.at(-1) instanceof Set;
						break;
					default: break;
				}
			}
			return {
				firstObjectMember,
				duplicate: undefined
			};
		};
	})))();
}

// dist/domain/exactJsonNumber.js
var recordedJsonNumber, isExactJsonNumber, parseExactJson;
function init_exactJsonNumber() {
	return (init_exactJsonNumber = __esmMin((() => {
		init_jsonValue();
		init_safeJson();
		recordedJsonNumber = (source) => {
			const value = Number(source);
			if (isSafeNumber(source)) return value;
			return Number.isFinite(value) && Number.isInteger(value) && !isInteger(source) && compareNumber(source, String(value)) === 0 ? value : null;
		};
		isExactJsonNumber = (value, source) => {
			if (source === undefined || Object.is(value, -0) || recordedJsonNumber(source) === null) return false;
			const serialized = String(value);
			return source === serialized || recordedJsonNumber(serialized) !== null;
		};
		parseExactJson = (text) => {
			const parsed = safeParseJson(text, (_key, value, context) => {
				if (typeof value === "number" && !isExactJsonNumber(value, context?.source)) throw new RangeError("JSON numeric conversion would lose recorded data");
				return value;
			});
			if (!parsed.ok) return undefined;
			const value = ownedJsonValueSchema.safeParse(parsed.value);
			return value.success ? value.data : undefined;
		};
	})))();
}

// dist/domain/excerpt.js
var excerptText, ellipsisExcerpt, formattedEllipsisExcerpt, quotedExcerpt, excerptEnd;
function init_excerpt() {
	return (init_excerpt = __esmMin((() => {
		excerptText = (text) => text;
		ellipsisExcerpt = (text, maximum) => formattedEllipsisExcerpt(text, maximum);
		formattedEllipsisExcerpt = (text, maximum, format = (prefix) => prefix) => text.length <= maximum ? excerptText(format(text)) : excerptText(`${format(text.slice(0, excerptEnd(text, maximum)))}…`);
		quotedExcerpt = (text, maximum) => text.length <= maximum ? excerptText(JSON.stringify(text)) : excerptText(`${JSON.stringify(text.slice(0, excerptEnd(text, maximum)))}… (${String(text.length)} UTF-16 code units)`);
		excerptEnd = (text, maximum) => maximum > 0 && /[\uD800-\uDBFF]/u.test(text.charAt(maximum - 1)) ? maximum - 1 : Math.max(0, maximum);
	})))();
}

// dist/domain/artifactIdentity.js
var logicalPathNfc, normalizeJoinedLogicalPath, logicalPathEscapesRoot, artifactIdForContent, artifactIdForNode, occurrenceIdForLocation, artifactGraphDigest, artifactManifestId, artifactContradictionId, artifactEdgeId;
function init_artifactIdentity() {
	return (init_artifactIdentity = __esmMin((() => {
		init_artifactIntegrity();
		init_canonicalDigest();
		logicalPathNfc = (value) => value.normalize("NFC");
		normalizeJoinedLogicalPath = (value) => {
			if (value.includes("\0")) return value;
			return logicalPathNfc(posix.normalize(value).replace(/^\.\//u, ""));
		};
		logicalPathEscapesRoot = (path) => path.includes("\0") || path === ".." || path.startsWith("../") || path.startsWith("/");
		artifactIdForContent = (sha256) => `art_${digestCanonicalValue({ sha256 }, "Artifact")}`;
		artifactIdForNode = (node) => node.content_state === "virtual" ? `art_${digestCanonicalValue({
			sha256: node.sha256,
			content_state: "virtual"
		}, "Artifact")}` : artifactIdForContent(node.sha256);
		occurrenceIdForLocation = (input) => input.logicalPath === "." ? `occ_${digestCanonicalValue({ root: input.rootArtifactId }, "Artifact")}` : `occ_${digestCanonicalValue({
			root_artifact_id: input.rootArtifactId,
			logical_path: input.logicalPath,
			entry_kind: input.entryKind,
			...input.duplicateOrdinal === undefined ? {} : { duplicate_ordinal: input.duplicateOrdinal }
		}, "Artifact")}`;
		artifactGraphDigest = (input) => digestCanonicalValue({
			nodes: input.nodes,
			occurrences: input.occurrences,
			edges: input.edges,
			integrity_contradictions: input.contradictions
		}, "Artifact");
		artifactManifestId = (rootArtifactId, graphSha256) => `agm_${digestCanonicalValue({
			root_artifact_id: rootArtifactId,
			graph_sha256: graphSha256
		}, "Artifact")}`;
		artifactContradictionId = (input) => `ic_${digestCanonicalValue({
			root_artifact_id: input.rootArtifactId,
			logical_path: input.logicalPath,
			...artifactIntegrityPairOf(input.integrity)
		}, "Artifact")}`;
		artifactEdgeId = (edge, occurrence) => `edge_${digestCanonicalValue({
			parent_artifact_id: edge.parent_artifact_id,
			child_artifact_id: occurrence.artifact_id,
			relation: edge.relation,
			occurrence_id: edge.occurrence_id,
			logical_path: occurrence.logical_path
		}, "Artifact")}`;
	})))();
}

// dist/domain/portablePathSegment.js
var windowsDestinationPathIssue, WINDOWS_RESERVED_FILENAME_CHARACTER, hasWindowsReservedFilenameCharacter, hasWindowsTrailingDotOrSpace, isWindowsNullDeviceName, WINDOWS_DEVICE_NAME_STEMS, WINDOWS_RESERVED_DEVICE_NAME, isPortablePathSegment;
function init_portablePathSegment() {
	return (init_portablePathSegment = __esmMin((() => {
		windowsDestinationPathIssue = (path) => {
			if (path.includes("\\")) return "backslash";
			if (path.includes(":")) return "colon";
			if (/[\u0001-\u001f]/u.test(path)) return "control";
			return undefined;
		};
		WINDOWS_RESERVED_FILENAME_CHARACTER = /[*?"<>|]/u;
		hasWindowsReservedFilenameCharacter = (name) => WINDOWS_RESERVED_FILENAME_CHARACTER.test(name);
		hasWindowsTrailingDotOrSpace = (name) => /[. ]$/u.test(name);
		isWindowsNullDeviceName = (name) => /^nul$/iu.test(name);
		WINDOWS_DEVICE_NAME_STEMS = "con|conin\\$|conout\\$|prn|aux|nul|com[0-9¹²³]|lpt[0-9¹²³]";
		WINDOWS_RESERVED_DEVICE_NAME = new RegExp(`^(?:${WINDOWS_DEVICE_NAME_STEMS})(?: *\\.|$)`, "iu");
		isPortablePathSegment = (segment) => segment.length > 0 && segment !== "." && segment !== ".." && !segment.includes("/") && !segment.includes("\0") && windowsDestinationPathIssue(segment) === undefined && !WINDOWS_RESERVED_FILENAME_CHARACTER.test(segment) && !WINDOWS_RESERVED_DEVICE_NAME.test(segment) && !hasWindowsTrailingDotOrSpace(segment);
	})))();
}

// dist/domain/artifactExpansionBudget.js
var ARTIFACT_EXPANSION_RATIO, MINIMUM_ARTIFACT_EXPANDED_BYTES, artifactExpansionBudgetBytes;
function init_artifactExpansionBudget() {
	return (init_artifactExpansionBudget = __esmMin((() => {
		ARTIFACT_EXPANSION_RATIO = 500;
		MINIMUM_ARTIFACT_EXPANDED_BYTES = 256 * 1024 * 1024;
		artifactExpansionBudgetBytes = (archiveBytes) => Math.max(MINIMUM_ARTIFACT_EXPANDED_BYTES, Math.min(Number.MAX_SAFE_INTEGER, Math.floor(archiveBytes) * ARTIFACT_EXPANSION_RATIO));
	})))();
}

// dist/domain/compression/zstandardFrameWire.js
/**
* RFC 8878 §3.1 frame extent after its magic. The caller supplies inspected
* fields and skips opaque bytes, which remain the native decoder's concern.
*/
function* zstandardFrameReads(kind, offset) {
	let cursor = offset + 4;
	const header = (length, inspect) => frameRead(length, inspect, "truncated_frame_header", offset);
	if (kind === "skippable") {
		const userSize = yield header(4, true);
		yield frameRead(u32(userSize, 0), false, "truncated_block", cursor + 4);
		return undefined;
	}
	const descriptor = (yield header(1, true))[0] ?? 0;
	if (descriptor & 8) return {
		code: "reserved_frame_descriptor",
		offset
	};
	const singleSegment = (descriptor & 32) !== 0;
	const dictionaryFlag = descriptor & 3;
	const dictionaryBytes = dictionaryFlag === 3 ? 4 : dictionaryFlag;
	const contentSizeFlag = descriptor >>> 6;
	const contentSizeBytes = contentSizeFlag === 0 ? Number(singleSegment) : 2 ** contentSizeFlag;
	const headerRest = Number(!singleSegment) + dictionaryBytes + contentSizeBytes;
	yield header(headerRest, false);
	cursor += 1 + headerRest;
	for (;;) {
		const block = u24(yield frameRead(3, true, "truncated_block", cursor), 0);
		const type = block >>> 1 & 3;
		if (type === 3) return {
			code: "reserved_block",
			offset: cursor
		};
		cursor += 3;
		const length = type === 1 ? 1 : block >>> 3;
		yield frameRead(length, false, "truncated_block", cursor);
		cursor += length;
		if (block & 1) break;
	}
	if (descriptor & 4) yield frameRead(4, false, "truncated_checksum", cursor);
	return undefined;
}
var ZSTD_MAGIC, ZSTD_MAGIC_BYTES, SKIPPABLE_MAGIC_MIN, SKIPPABLE_MAGIC_MAX, SKIPPABLE_MAGIC_REST, ZSTANDARD_MAGIC_BYTES, ZSTANDARD_TRUNCATION_REASONS, u24, u32, zstandardFrameMagicStatus, zstandardFrameKind, frameRead;
function init_zstandardFrameWire() {
	return (init_zstandardFrameWire = __esmMin((() => {
		ZSTD_MAGIC = 0xfd2fb528;
		ZSTD_MAGIC_BYTES = [
			40,
			181,
			47,
			253
		];
		SKIPPABLE_MAGIC_MIN = 407710288;
		SKIPPABLE_MAGIC_MAX = 407710303;
		SKIPPABLE_MAGIC_REST = [
			42,
			77,
			24
		];
		ZSTANDARD_MAGIC_BYTES = 4;
		ZSTANDARD_TRUNCATION_REASONS = [
			"truncated_frame_header",
			"truncated_block",
			"truncated_checksum"
		];
		u24 = (bytes, offset) => (bytes[offset] ?? 0) | (bytes[offset + 1] ?? 0) << 8 | (bytes[offset + 2] ?? 0) << 16;
		u32 = (bytes, offset) => (u24(bytes, offset) | (bytes[offset + 3] ?? 0) << 24) >>> 0;
		zstandardFrameMagicStatus = (bytes, offset) => {
			const remaining = bytes.length - offset;
			if (remaining <= 0) return "incomplete";
			if (remaining >= 4) {
				const magic = u32(bytes, offset);
				if (magic === ZSTD_MAGIC) return "zstd";
				if (magic >= SKIPPABLE_MAGIC_MIN && magic <= SKIPPABLE_MAGIC_MAX) return "skippable";
				return "none";
			}
			let matchesZstd = true;
			for (let index = 0; index < remaining; index += 1) if (bytes[offset + index] !== ZSTD_MAGIC_BYTES[index]) {
				matchesZstd = false;
				break;
			}
			if (matchesZstd) return "incomplete";
			const first = bytes[offset];
			if (first < 80 || first > 95) return "none";
			for (let index = 1; index < remaining; index += 1) if (bytes[offset + index] !== SKIPPABLE_MAGIC_REST[index - 1]) return "none";
			return "incomplete";
		};
		zstandardFrameKind = (bytes, offset) => {
			const status = zstandardFrameMagicStatus(bytes, offset);
			return status === "zstd" || status === "skippable" ? status : undefined;
		};
		frameRead = (length, inspect, eof, failureOffset) => ({
			length,
			inspect,
			eof,
			failureOffset
		});
	})))();
}

export { analysisErrorRecoverySchema as $, MAX_WASM_INTERFACE_REPRESENTATION_BYTES as $n, DEFAULT_ARTIFACT_MEMBER_COUNT as $t, init_excerpt as A, INSPECT_YARA_MATCHES_OPERATION as An, currentAnalysisOperationSnapshot as At, parseLastWinsJson as B, MAX_WASM_ARTIFACT_PATHS as Bn, analysisSettingLimit as Bt, logicalPathNfc as C, BOUNDED_PRODUCER_LIMITS as Cn, javaScriptWorkerHeapRemediation as Cr, zstandardMaxFramesSchema as Ct, excerptEnd as D, producerLimitControl as Dn, resolveJavaScriptSemanticPrecision as Dr, parseFailureAnalysisError as Dt, ellipsisExcerpt as E, init_producerResourceLimits as En, javaScriptSemanticPrecisionSchema as Er, isParseLimit as Et, recordedJsonNumber as F, yaraFileBytesLimit as Fn, analysisParameterLimitSchema as Ft, init_appleBundleTypes as G, WASM_RESOURCE_DEFAULTS as Gn, init_agentBudgetOperations as Gt, observedSymlinkTarget as H, WABT_RELEASE_LINE as Hn, init_analysisSettingDefinitions as Ht, findDuplicateJsonMember as I, yaraMatchesSchema as In, analysisResultLimitSchema as It, ARTIFACT_INTEGRITY_CHECKS as J, inspectWasmArtifactInputSchema as Jn, ARTIFACT_MEMBER_COUNT_SETTING as Jt, isUnopenedAppleBundleExtension as K, WASM_RESOURCE_MAXIMUMS as Kn, isAgentBudgetOperation as Kt, init_jsonDuplicateMember as L, artifactReportSourceSchema as Ln, analysisSettingDefinition as Lt, init_exactJsonNumber as M, YARA_SETTING_BOUNDS as Mn, init_analysisOperationSnapshot as Mt, isExactJsonNumber as N, init_yaraMatches as Nn, runWithAnalysisOperationSnapshot as Nt, excerptText as O, producerResourceLimitsSchema as On, parseLimitConstraint as Ot, parseExactJson as P, inspectYaraMatchesInputSchema as Pn, ANALYSIS_SETTINGS as Pt, analysisCleanupRetrySchema as Q, DEFAULT_WASM_INTERFACE_REPRESENTATION_BYTES as Qn, DEFAULT_ANDROID_VBMETA_READER_LIMITS as Qt, parseJsonStringLiteral as R, init_artifactReportSource as Rn, analysisSettingIdSchema as Rt, logicalPathEscapesRoot as S, resolveArtifactReaderLimits as Sn, javaScriptWorkerHeapExhaustionRecovery as Sr, zstandardFrameAllowanceCause as St, occurrenceIdForLocation as T, boundedProducerLimitsSchema as Tn, init_javascriptSemanticPrecision as Tr, init_parseFailureAnalysisError as Tt, APPLE_BUNDLE_EXTENSION as U, WABT_SOURCE_COMMIT as Un, invocationLimit as Ut, init_symlinkTarget as V, WABT_ACCEPTED_RANGE as Vn, analysisSettingValueSchema as Vt, OPENABLE_APPLE_BUNDLE_TYPES_TEXT as W, WABT_VERSION as Wn, selectedAnalysisSetting as Wt, init_artifactOperationError as X, wasmArtifactSchema as Xn, DEFAULT_ANDROID_SPARSE_IMAGE_READER_LIMITS as Xt, ArtifactOperationError as Y, wasmArtifactMatchesSubject as Yn, DEFAULT_ANDROID_DTBO_READER_LIMITS as Yt, integrityCheckMeansChanged as Z, wasmResourceLimits as Zn, DEFAULT_ANDROID_SUPER_IMAGE_READER_LIMITS as Zt, artifactGraphDigest as _, artifactMemberCountSelected as _n, JAVASCRIPT_WORKER_HEAP_MIB_MAXIMUM as _r, safeParseUtf8Json as _t, zstandardFrameReads as a, DEFAULT_DOTNET_RESOURCES_READER_LIMITS as an, init_parameterBudget as ar, artifactDfuCrc32PairSchema as at, artifactManifestId as b, artifactReaderLimitsSchema as bn, javaScriptAnalysisResourceControlsSchema as br, init_zstandardFrameAllowance as bt, WINDOWS_DEVICE_NAME_STEMS as c, DEFAULT_KUBERNETES_AUDIT_LOG_READER_LIMITS as cn, parameterBudgetLimitFor as cr, artifactIntegrityPair as ct, init_portablePathSegment as d, DEFAULT_SWF_READER_LIMITS as dn, JAVASCRIPT_ANALYSIS_TRANSFER_RECORD_BYTES as dr, artifactSha256PairSchema as dt, DEFAULT_AR_READER_LIMITS as en, init_wasmInterface as er, cleanupRetryRecovery as et, isPortablePathSegment as f, DEFAULT_TAR_READER_LIMITS as fn, JAVASCRIPT_PARENT_CHECKPOINT_HEAP_REMEDIATION as fr, init_artifactIntegrity as ft, artifactEdgeId as g, MAX_KUBERNETES_AUDIT_LINE_BYTES as gn, JAVASCRIPT_STATIC_FACT_BYTES as gr, safeParseJson as gt, artifactContradictionId as h, MAXIMUM_ARTIFACT_READER_COUNT as hn, JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM as hr, init_safeJson as ht, zstandardFrameMagicStatus as i, DEFAULT_DOTNET_BUNDLE_READER_LIMITS as in, wasmInterfaceSchema as ir, artifactCrc32PairSchema as it, quotedExcerpt as j, YARA_FILE_BYTES as jn, currentAnalysisSettingOverride as jt, formattedEllipsisExcerpt as k, resolveProducerLimits as kn, toolsListPageBudgetConstraint as kt, hasWindowsReservedFilenameCharacter as l, DEFAULT_MEDIA_ASSET_READER_LIMITS as ln, parameterBudgetSchema as lr, artifactIntegrityPairOf as lt, windowsDestinationPathIssue as m, DEFAULT_ZIP_READER_LIMITS as mn, JAVASCRIPT_PARENT_RESULT_BUDGET_REMEDIATION as mr, signedAfterPackingExplanationSchema as mt, init_zstandardFrameWire as n, DEFAULT_DENO_READER_LIMITS as nn, wasmInterfaceByteBudgetSchema as nr, init_analysisErrorRecovery as nt, artifactExpansionBudgetBytes as o, DEFAULT_GODOT_READER_LIMITS as on, parameterBudgetDefaultsFor as or, artifactIntegrityClaimSchema as ot, isWindowsNullDeviceName as p, DEFAULT_WXAPKG_READER_LIMITS as pn, JAVASCRIPT_PARENT_HEAP_NODE_OPTIONS as pr, projectArtifactIntegrityDetails as pt, openableAppleBundleExtension as q, init_wasmArtifact as qn, ARTIFACT_MEMBER_COUNT_PARAMETERS as qt, zstandardFrameKind as r, DEFAULT_DOTNET_ASSEMBLY_READER_LIMITS as rn, wasmInterfaceEntryRepresentationBytes as rr, artifactContainerIntegrityDetails as rt, init_artifactExpansionBudget as s, DEFAULT_ISO9660_READER_LIMITS as sn, parameterBudgetLimit as sr, artifactIntegrityDetails as st, ZSTANDARD_TRUNCATION_REASONS as t, DEFAULT_BUN_READER_LIMITS as tn, wasmInterfaceByteBudgetLimit as tr, cleanupRetryRemediation as tt, hasWindowsTrailingDotOrSpace as u, DEFAULT_NODE_SEA_READER_LIMITS as un, JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS as ur, artifactMd5PairSchema as ut, artifactIdForContent as v, artifactReaderLimitMaximum as vn, init_javascriptAnalysisResourceControls as vr, ZstandardFrameAllowanceError as vt, normalizeJoinedLogicalPath as w, boundedProducerLimitsResultSchema as wn, JAVASCRIPT_SEMANTIC_PRECISION_DEFAULTS as wr, zstandardWorkLimitFacts as wt, init_artifactIdentity as x, init_artifactReaderLimits as xn, javaScriptSemanticCeilingCoverage as xr, projectZstandardFrameAllowance as xt, artifactIdForNode as y, artifactReaderLimitsInputSchema as yn, javaScriptAnalysisCoverageLimits as yr, currentZstandardFrameAllowance as yt, parseJsonWithDuplicatePolicy as z, DEFAULT_WASM_COMMAND_TIMEOUT_MS as zn, analysisSettingIds as zt };
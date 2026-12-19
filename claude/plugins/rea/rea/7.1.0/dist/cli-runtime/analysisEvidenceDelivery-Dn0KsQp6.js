import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { EvidenceFileError, errorMessage, explicitValuesOccurIn, init_analysisErrorProjection, init_errorMessage, init_evidenceErrors, init_explicitSensitiveValues, init_isRecord, init_jsonValueByteLength, isRecord, jsonValueByteLength, projectAnalysisError, redactExplicitText } from "./cliOutput-BndVLmI3.js";
import { absoluteCallerPath, init_callerPath } from "./zstandardFrameWire-n8duz34s.js";
import { err, init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { FAILURE_DELIVERY, OMITTED_FAILURE_DETAILS, PARTIAL_OBSERVATION_DELIVERY, TRUNCATED_FAILURE_FIELDS, agentBudgetDelivery, budgetedSummaryBytes, currentAgentResultBudget, failureEnvelopeBytes, init_agentResultBudget } from "./agentResultBudget-DEMGCA1t.js";
import { clearCliEvidencePublication, cliPublicationInvocation, init_cliEvidencePublication, recordCliEvidencePublication } from "./cliEvidencePublication-CMY_Dofa.js";
import { analysisErrorProjectionSchema, init_analysisErrorProjectionSchema } from "./analysisErrorProjectionSchema-BW12-W-7.js";
import { init_errorSchemas, splitCliErrorEnvelope } from "./cliLogging-CxxiLp94.js";
import { init_projectCliAnalysisResult, projectCliAnalysisResult } from "./projectCliAnalysisResult-5xsUNhVV.js";
import { init_cliResultControls, recordCliDeliveredEvidence } from "./cliResultControls-B7TbRIVE.js";
import { cliEvidenceDeliveryInputError, init_analysisEvidenceDeliveryOptions } from "./contractCliSchemaProjection-ByKm54W2.js";
import { init_targetIdentity, unknownTarget } from "./targetIdentity-DhOsZKU1.js";
import { createEvidence, indexEvidenceById, init_evidence, isImmutableEvidence, parseEvidence, withEvidenceCallerInputPath } from "./evidence-rvhIqNF9.js";
import { init_explicitSensitiveFailure, redactExplicitFailure } from "./explicitSensitiveFailure-BwjgDr2t.js";
import { finishAnalysisCommand, init_finishAnalysisCommand } from "./finishAnalysisCommand-Bnc53NKQ.js";
import { bindCliEvidenceCallerPath, init_cliEvidenceCallerPath } from "./cliEvidenceCallerPath-aV2ZgCsb.js";

// dist/domain/agentBudgetFailure.js
var FAILURE_EVIDENCE, failureEvidence, ELLIPSIS, shortened, boundedFailureSummary;
function init_agentBudgetFailure() {
	return (init_agentBudgetFailure = __esmMin((() => {
		init_agentResultBudget();
		init_analysisErrorProjectionSchema();
		init_evidence();
		init_jsonValueByteLength();
		init_targetIdentity();
		FAILURE_EVIDENCE = {
			mcp: {
				operation: "mcp_tool_error",
				provider: {
					id: "rea-mcp",
					name: "REA MCP delivery",
					version: "1"
				}
			},
			cli: {
				operation: "cli_command_error",
				provider: {
					id: "rea-cli",
					name: "REA CLI delivery",
					version: "1"
				}
			}
		};
		failureEvidence = (adapter, tool, result, rawResult) => {
			const { operation, provider } = FAILURE_EVIDENCE[adapter];
			return createEvidence(unknownTarget("unsupported-subject"), provider, {
				operation,
				parameters: { tool_name: tool },
				result,
				...rawResult === undefined ? {} : { rawResult }
			});
		};
		ELLIPSIS = "…";
		shortened = (text, bytes) => {
			let low = 0;
			let high = text.length;
			while (low < high) {
				const length = Math.ceil((low + high) / 2);
				if (jsonValueByteLength(text.slice(0, length) + ELLIPSIS) <= bytes) low = length;
				else high = length - 1;
			}
			const end = low > 0 && /[\uD800-\uDBFF]/u.test(text.charAt(low - 1)) ? low - 1 : low;
			return text.slice(0, end) + ELLIPSIS;
		};
		boundedFailureSummary = (failure, limitBytes, delivery) => {
			const { details = {}, ...core } = failure;
			const keys = Object.keys(details);
			const build = (head, kept, truncated) => ({
				...head,
				details: {
					...Object.fromEntries(keys.filter((key) => kept.has(key)).map((key) => [key, details[key]])),
					[OMITTED_FAILURE_DETAILS]: keys.filter((key) => !kept.has(key)),
					...truncated.length === 0 ? {} : { [TRUNCATED_FAILURE_FIELDS]: truncated },
					[FAILURE_DELIVERY]: delivery
				}
			});
			const size = (value) => jsonValueByteLength(value, limitBytes + 1);
			let head = core;
			let truncated = [];
			const bare = build(head, new Set(), truncated);
			if (size(bare) > limitBytes) {
				truncated = ["message", "remediation.action"];
				const fixed = size(build({
					...core,
					message: ELLIPSIS,
					remediation: { action: ELLIPSIS }
				}, new Set(), truncated));
				const share = Math.max(jsonValueByteLength(ELLIPSIS), Math.floor((limitBytes - fixed) / 2) + jsonValueByteLength(ELLIPSIS));
				head = {
					...core,
					message: shortened(core.message, share),
					remediation: { action: shortened(core.remediation.action, share) }
				};
			}
			const kept = new Set();
			const candidates = keys.map((key) => ({
				key,
				bytes: jsonValueByteLength(details[key], limitBytes + 1)
			})).filter(({ bytes }) => bytes <= limitBytes).sort((left, right) => left.bytes - right.bytes);
			for (const { key } of candidates) {
				kept.add(key);
				if (size(build(head, kept, truncated)) > limitBytes) kept.delete(key);
			}
			const conforms = () => analysisErrorProjectionSchema.safeParse(build(head, kept, truncated)).success;
			const restored = [];
			const omitted = keys.filter((key) => !kept.has(key)).map((key) => ({
				key,
				bytes: jsonValueByteLength(details[key])
			})).sort((left, right) => left.bytes - right.bytes);
			for (const { key } of omitted) {
				if (conforms()) break;
				kept.add(key);
				restored.push(key);
			}
			for (const key of restored.reverse()) {
				kept.delete(key);
				if (!conforms()) kept.add(key);
			}
			return build(head, kept, truncated);
		};
	})))();
}

// dist/cli/analysisEvidenceDelivery.js
var deliverCliAnalysisEvidence, withUndeliveredSourceClosure, publishCliAnalysisEvidence, deliverRetainedSummary, budgetedSummaryAnswer, cacheFileDelivery, notRetainedDelivery, retainOverBudgetEvidence, deliveryJson, budgetDelivery, failurePartialEvidence, budgetFailurePartialEvidence, retainOverBudgetFailure, overBudgetSummary, prepareDeliveredEvidence, publishPreparedEvidence, publishDeliveredEvidence, revealsSensitiveValue, safeCallerInputPaths, bundleReceipt, publishFailurePartialEvidence, refusedPartialPublication, committedReceipt, publicationCleanupDetails;
function init_analysisEvidenceDelivery() {
	return (init_analysisEvidenceDelivery = __esmMin((() => {
		init_explicitSensitiveValues();
		init_cliEvidencePublication();
		init_cliResultControls();
		init_evidence();
		init_errorMessage();
		init_analysisErrorProjection();
		init_explicitSensitiveFailure();
		init_result();
		init_evidenceErrors();
		init_callerPath();
		init_analysisEvidenceDeliveryOptions();
		init_agentResultBudget();
		init_finishAnalysisCommand();
		init_agentBudgetFailure();
		init_analysisErrorProjectionSchema();
		init_errorSchemas();
		init_jsonValueByteLength();
		init_isRecord();
		init_projectCliAnalysisResult();
		init_cliEvidenceCallerPath();
		deliverCliAnalysisEvidence = async (input) => {
			const { run, service, providerId, operation, signal, detail, evidenceOutput } = input;
			const redactFailure = (error) => redactExplicitFailure(error, input.sensitiveValues ?? []);
			const inputError = cliEvidenceDeliveryInputError(input);
			if (inputError !== undefined) return finishAnalysisCommand(async () => ({
				ok: false,
				error: inputError
			}), service, providerId, operation, signal, undefined, { redactFailure }).then(projectCliAnalysisResult);
			const callerInputPath = input.callerInputPath === undefined || revealsSensitiveValue(input.callerInputPath, input) ? undefined : input.callerInputPath;
			const callerInputPaths = safeCallerInputPaths(input);
			const complete = await finishAnalysisCommand(callerInputPath === undefined && callerInputPaths === undefined ? run : bindCliEvidenceCallerPath(callerInputPath, run, callerInputPaths), service, providerId, operation, signal, undefined, { redactFailure });
			return publishCliAnalysisEvidence(complete, {
				operation,
				signal,
				detail,
				evidenceOutput,
				...input.sensitiveValues === undefined ? {} : { sensitiveValues: input.sensitiveValues },
				...input.view === undefined ? {} : { view: input.view },
				...input.sourceEvidence === undefined ? {} : { sourceEvidence: input.sourceEvidence }
			});
		};
		withUndeliveredSourceClosure = async (failure, input) => {
			if (input.evidenceOutput === undefined || !isRecord(failure)) return failure;
			const { details } = failure;
			if (!isRecord(details) || details.partial_observation === undefined) return failure;
			const { undeliveredSourceClosure } = await import("./application__AnalysisEvidenceSources-Dn1QE8Sf.js");
			const closure = undeliveredSourceClosure(details.partial_observation, input.sourceEvidence ?? [], { inlineRecords: (input.sensitiveValues?.length ?? 0) === 0 });
			return closure === undefined ? failure : {
				...failure,
				details: {
					...details,
					source_closure: closure
				}
			};
		};
		publishCliAnalysisEvidence = async (result, input) => {
			const { detail, evidenceOutput } = input;
			const capturedSources = [...input.sourceEvidence ?? [], ...result.sourceEvidence ?? []];
			const closureInput = capturedSources.length === 0 ? input : {
				...input,
				sourceEvidence: capturedSources
			};
			const projectFailure = (error) => projectAnalysisError(redactExplicitFailure(error, input.sensitiveValues ?? []));
			if (!result.ok) return evidenceOutput === undefined ? retainOverBudgetFailure(await budgetFailurePartialEvidence(result.error, closureInput), closureInput, result.error) : publishFailurePartialEvidence(result.error, evidenceOutput, closureInput);
			const complete = parseEvidence(result.value);
			recordCliDeliveredEvidence(complete);
			const inputError = cliEvidenceDeliveryInputError(input);
			if (inputError !== undefined) {
				inputError.retainPartialObservation(complete);
				return projectFailure(inputError);
			}
			const overBudget = budgetDelivery(complete, input);
			if (evidenceOutput === undefined) return overBudget === undefined ? complete : deliverRetainedSummary(complete, closureInput, overBudget, projectFailure);
			const outputPath = absoluteCallerPath(evidenceOutput);
			const published = await publishDeliveredEvidence(complete, evidenceOutput, closureInput, overBudget !== undefined);
			if (!published.ok) {
				const failure = projectFailure(published.error.error);
				return published.error.committed ? failure : withUndeliveredSourceClosure(failure, closureInput);
			}
			if (!published.value.summarized) return published.value.delivered;
			const answer = {
				summary: published.value.delivered,
				evidence_bundle: published.value.receipt
			};
			return published.value.budgeted && overBudget !== undefined ? budgetedSummaryAnswer(answer, (withheld) => overBudget({
				kind: "evidence-file",
				path: revealsSensitiveValue(outputPath, input) ? undefined : outputPath
			}, withheld)) : answer;
		};
		deliverRetainedSummary = async (complete, input, overBudget, projectFailure) => {
			const summary = await overBudgetSummary(complete);
			if (summary === undefined) return complete;
			const retained = await retainOverBudgetEvidence(complete, input, overBudget({ kind: "not-retained" }).complete_bytes);
			if (retained?.ok === false && retained.error.reportError !== undefined) return projectFailure(retained.error.reportError);
			if (retained?.ok !== true && input.rerunRecoversResult === false) return complete;
			return retained?.ok === true ? budgetedSummaryAnswer({
				summary,
				evidence_bundle: retained.value.receipt
			}, (withheld) => cacheFileDelivery(overBudget, retained.value, withheld)) : budgetedSummaryAnswer({ summary }, (withheld) => notRetainedDelivery(overBudget, retained?.error.reason, input, withheld));
		};
		budgetedSummaryAnswer = (answer, delivery) => {
			const delivered = delivery(false);
			const complete = {
				...answer,
				delivery: delivered
			};
			if (jsonValueByteLength(complete, delivered.budget_bytes + 1) <= delivered.budget_bytes) return complete;
			const { summary: _withheld, ...rest } = answer;
			return {
				...rest,
				delivery: delivery(true)
			};
		};
		cacheFileDelivery = (overBudget, retained, withheld = false) => overBudget({
			kind: "cache-file",
			path: retained.path,
			...retained.retentionFailure === undefined ? {} : { reason: retained.retentionFailure }
		}, withheld);
		notRetainedDelivery = (overBudget, reason, input, withheld = false) => overBudget({
			kind: "not-retained",
			...reason === undefined ? {} : { reason: redactExplicitText(reason, input.sensitiveValues ?? []) }
		}, withheld);
		retainOverBudgetEvidence = async (complete, input, completeBytes) => {
			const { retention } = cliPublicationInvocation();
			if (retention === undefined) return undefined;
			const sensitiveCachePathReason = "The retained-Evidence cache path contains a value marked sensitive, so nothing was retained.";
			if (revealsSensitiveValue(retention.directory, input)) return err({ reason: sensitiveCachePathReason });
			const { retainCliEvidence, retainedEvidenceDigest, retainedEvidenceBundleDigest } = await import("./cliEvidenceRetention-Ds4Iezq5.js").then((n) => (n.init_cliEvidenceRetention(), n.cliEvidenceRetention_exports));
			let prepared;
			let recordSha256;
			let cacheKey;
			try {
				const projected = await prepareDeliveredEvidence(complete, input, true);
				if (!projected.ok) {
					return err({ reason: redactExplicitText(projected.error.error.message, input.sensitiveValues ?? []) });
				}
				prepared = projected.value;
				recordSha256 = retainedEvidenceDigest(complete);
				cacheKey = retainedEvidenceBundleDigest(prepared.bundle);
			} catch (cause) {
				return err({ reason: redactExplicitText("The retained-Evidence cache could not be used: " + errorMessage(cause), input.sensitiveValues ?? []) });
			}
			let attemptedPath;
			let publishedReceipt;
			const kept = await retainCliEvidence({
				cacheKey,
				completeBytes,
				retention,
				rejectResolvedDirectory: (resolved) => revealsSensitiveValue(resolved, input) ? sensitiveCachePathReason : undefined,
				write: async (path) => {
					attemptedPath = path;
					const published = await publishPreparedEvidence(prepared, path, input);
					if (published.ok) {
						publishedReceipt = published.value.receipt;
						const { bytes } = published.value.receipt;
						return ok({ bytes });
					}
					const { error, committed } = published.error;
					if (error instanceof EvidenceFileError && error.reason === "exists" && !error.cleanupIncomplete) return err("exists");
					return err({
						reason: redactExplicitText(error.message, input.sensitiveValues ?? []),
						...committed ? { committed: error } : error.cleanupIncomplete ? { cleanupIncomplete: error } : {}
					});
				}
			});
			const cacheReceipt = (path, bytes) => ({
				...bundleReceipt(path, bytes, input),
				record_sha256: recordSha256
			});
			if (!kept.ok) {
				const redactedReason = redactExplicitText(kept.error.reason, input.sensitiveValues ?? []);
				if (kept.error.fileRemains === true && kept.error.remainingFile !== undefined) {
					const receipt = cacheReceipt(kept.error.remainingFile.path, kept.error.remainingFile.bytes);
					recordCliEvidencePublication(receipt);
					return ok({
						path: receipt.path,
						receipt,
						retentionFailure: redactedReason
					});
				}
				if (kept.error.committed === undefined && kept.error.fileRemains !== true && publishedReceipt !== undefined) clearCliEvidencePublication(publishedReceipt);
				if (kept.error.committed !== undefined) return err({
					reason: redactedReason,
					reportError: kept.error.committed,
					committed: true,
					...attemptedPath === undefined ? {} : { committedPath: attemptedPath },
					recordSha256
				});
				if (kept.error.cleanupIncomplete !== undefined) return err({
					reason: redactedReason,
					reportError: kept.error.cleanupIncomplete,
					committed: false
				});
				return err({ reason: redactedReason });
			}
			const receipt = cacheReceipt(kept.value.path, kept.value.bytes);
			recordCliEvidencePublication(receipt);
			return ok({
				path: receipt.path,
				receipt
			});
		};
		deliveryJson = (delivery) => delivery;
		budgetDelivery = (complete, input, envelopeBytes) => {
			const invocation = cliPublicationInvocation();
			if (invocation.hasFilterOutput === true) return undefined;
			const budget = currentAgentResultBudget(invocation.agentBudgetSeed);
			const completeBytes = budgetedSummaryBytes({
				detail: input.detail,
				evidence: complete,
				budget,
				retained: true,
				pageable: true,
				...envelopeBytes === undefined ? {} : { envelopeBytes }
			});
			return completeBytes === undefined || budget === undefined ? undefined : (recovery, withheld = false) => agentBudgetDelivery({
				operation: complete.operation,
				evidenceId: complete.evidence_id,
				completeBytes,
				budget,
				recovery,
				...withheld ? { withheld: true } : {}
			});
		};
		failurePartialEvidence = (failure) => {
			if (!isRecord(failure) || !isRecord(failure.details) || failure.details.partial_observation === undefined) return undefined;
			try {
				return {
					failure,
					partial: parseEvidence(failure.details.partial_observation)
				};
			} catch {
				return undefined;
			}
		};
		budgetFailurePartialEvidence = async (failure, input) => {
			const found = failurePartialEvidence(failure);
			if (found === undefined) return failure;
			if (found.partial.operation === input.operation) recordCliDeliveredEvidence(found.partial);
			const overBudget = budgetDelivery(found.partial, input, failureEnvelopeBytes(found.failure));
			if (overBudget === undefined) return failure;
			const summary = await overBudgetSummary(found.partial);
			if (summary === undefined) return failure;
			const details = found.failure.details;
			const retained = input.signal.aborted || found.failure.code === "cancelled" ? undefined : await retainOverBudgetEvidence(found.partial, input, overBudget({ kind: "not-retained" }).complete_bytes);
			if (retained?.ok === false && retained.error.reportError !== undefined) {
				const committedPath = retained.error.committed === true && retained.error.committedPath !== undefined && !revealsSensitiveValue(retained.error.committedPath, input) ? retained.error.committedPath : undefined;
				return refusedPartialPublication(found.failure, details, {
					error: retained.error.reportError,
					delivered: summary
				}, input, retained.error.committed === true ? deliveryJson(overBudget({
					kind: "cache-file",
					path: committedPath
				})) : undefined, {
					target: "retained-cache",
					recordSha256: retained.error.recordSha256
				});
			}
			if (retained?.ok === true) {
				const diagnostics = isRecord(details.diagnostics) ? details.diagnostics : {};
				return {
					...found.failure,
					details: {
						...details,
						partial_observation: summary,
						[PARTIAL_OBSERVATION_DELIVERY]: deliveryJson(cacheFileDelivery(overBudget, retained.value)),
						diagnostics: {
							...diagnostics,
							evidence_bundle: retained.value.receipt
						}
					}
				};
			}
			return {
				...found.failure,
				details: {
					...details,
					partial_observation: summary,
					[PARTIAL_OBSERVATION_DELIVERY]: deliveryJson(notRetainedDelivery(overBudget, retained?.error.reason, input))
				}
			};
		};
		retainOverBudgetFailure = async (failure, input, complete) => {
			const invocation = cliPublicationInvocation();
			if (invocation.hasFilterOutput === true || input.detail === "complete" || input.signal.aborted) return failure;
			const split = splitCliErrorEnvelope(failure);
			const projection = analysisErrorProjectionSchema.safeParse(split?.projection ?? failure);
			if (!projection.success || projection.data.code === "cancelled") return failure;
			const enveloped = (delivered) => split === undefined || !isRecord(delivered) ? delivered : {
				...split.envelope,
				...delivered
			};
			const budget = currentAgentResultBudget(invocation.agentBudgetSeed);
			if (budget === undefined || jsonValueByteLength(failure, budget.bytes + 1) <= budget.bytes) return failure;
			const completePartial = isRecord(complete) && isRecord(complete.details) ? complete.details.partial_observation : undefined;
			const retainedFailure = completePartial === undefined || !isRecord(failure) || !isRecord(failure.details) ? failure : {
				...failure,
				details: {
					...failure.details,
					partial_observation: completePartial
				}
			};
			const evidence = failureEvidence("cli", input.operation, retainedFailure);
			const retained = await retainOverBudgetEvidence(evidence, input, jsonValueByteLength(evidence));
			if (retained?.ok === false && retained.error.reportError !== undefined) return enveloped(refusedPartialPublication(projection.data, projection.data.details ?? {}, { error: retained.error.reportError }, input, undefined, {
				target: "retained-cache",
				recordSha256: retained.error.recordSha256
			}));
			if (retained?.ok !== true || retained.value.path === undefined) return failure;
			const envelopeBytes = split === undefined ? 0 : jsonValueByteLength(split.envelope) - 1;
			const summary = boundedFailureSummary(projection.data, budget.bytes - envelopeBytes, agentBudgetDelivery({
				operation: evidence.operation,
				evidenceId: evidence.evidence_id,
				completeBytes: jsonValueByteLength(retainedFailure),
				budget,
				recovery: {
					kind: "cache-file",
					path: retained.value.path,
					...retained.value.retentionFailure === undefined ? {} : { reason: retained.value.retentionFailure }
				},
				failure: { tool: input.operation }
			}));
			return enveloped(summary);
		};
		overBudgetSummary = async (complete) => {
			const { summarizeOverBudgetEvidence } = await import("./AnalysisViewService-BVeyJbAw.js").then((n) => (n.init_AnalysisViewService(), n.AnalysisViewService_exports));
			const summary = summarizeOverBudgetEvidence(complete);
			if (!summary.ok) return undefined;
			return complete.caller_input_path !== undefined || complete.caller_input_paths !== undefined ? withEvidenceCallerInputPath(summary.value, complete.caller_input_path, complete.caller_input_paths) : summary.value;
		};
		prepareDeliveredEvidence = async (complete, input, overBudget = false) => {
			const budgeted = overBudget ? await overBudgetSummary(complete) : undefined;
			const summarized = input.detail === "summary" || budgeted !== undefined;
			const delivered = input.detail === "summary" ? (await import("./AnalysisViewService-BVeyJbAw.js").then((n) => (n.init_AnalysisViewService(), n.AnalysisViewService_exports))).inspectAnalysisViewValidated({
				source: {
					kind: "inline",
					evidence: complete
				},
				view: input.view ?? { kind: "summary" }
			}, undefined, cliPublicationInvocation().agentBudgetSeed) : ok(budgeted ?? complete);
			if (!delivered.ok) return err({
				error: delivered.error.retainPartialObservation(complete),
				committed: false
			});
			const selected = input.detail === "summary" && (complete.caller_input_path !== undefined || complete.caller_input_paths !== undefined) ? withEvidenceCallerInputPath(delivered.value, complete.caller_input_path, complete.caller_input_paths) : delivered.value;
			const [{ analysisEvidenceSources }, { createEvidenceBundle, createImmutableEvidenceBundle }] = await Promise.all([import("./application__AnalysisEvidenceSources-Dn1QE8Sf.js"), import("./evidenceBundle-Czbowq39.js").then((n) => (n.init_evidenceBundle(), n.evidenceBundle_exports))]);
			const inspectionSources = analysisEvidenceSources(complete);
			if (!inspectionSources.ok) return err({
				error: inspectionSources.error,
				committed: false,
				delivered: selected
			});
			const records = [...indexEvidenceById([...input.sourceEvidence ?? [], ...inspectionSources.value]).values()];
			const bundle = records.every(isImmutableEvidence) ? createImmutableEvidenceBundle(records) : createEvidenceBundle(records);
			return ok({
				complete,
				delivered: selected,
				bundle,
				summarized,
				budgeted: budgeted !== undefined
			});
		};
		publishPreparedEvidence = async (prepared, evidenceOutput, input) => {
			const { evidenceDeliveryCommitted, publishEvidenceDelivery } = await import("./EvidenceBundleCommands-asry1iSF.js").then((n) => (n.init_EvidenceBundleCommands(), n.EvidenceBundleCommands_exports));
			const published = await publishEvidenceDelivery({
				bundle: prepared.bundle,
				complete: prepared.complete,
				delivered: prepared.delivered,
				outputPath: absoluteCallerPath(evidenceOutput),
				operation: input.operation,
				signal: input.signal
			});
			if (!published.ok) return err({
				error: published.error,
				committed: evidenceDeliveryCommitted(published.error),
				delivered: prepared.delivered
			});
			const { path, bytes } = published.value.evidenceBundle;
			const receipt = bundleReceipt(path, bytes, input);
			recordCliEvidencePublication(receipt);
			return ok({
				delivered: published.value.delivered,
				receipt,
				summarized: prepared.summarized,
				budgeted: prepared.budgeted
			});
		};
		publishDeliveredEvidence = async (complete, evidenceOutput, input, overBudget = false) => {
			const prepared = await prepareDeliveredEvidence(complete, input, overBudget);
			return prepared.ok ? publishPreparedEvidence(prepared.value, evidenceOutput, input) : prepared;
		};
		revealsSensitiveValue = (path, input) => explicitValuesOccurIn(path, input.sensitiveValues ?? []);
		safeCallerInputPaths = (input) => {
			if (input.callerInputPaths === undefined) return undefined;
			const kept = Object.entries(input.callerInputPaths).filter(([, value]) => (typeof value === "string" ? [value] : value).every((path) => !revealsSensitiveValue(path, input)));
			return kept.length === 0 ? undefined : Object.fromEntries(kept);
		};
		bundleReceipt = (path, bytes, input) => ({
			...path === undefined || revealsSensitiveValue(path, input) ? {} : { path },
			bytes
		});
		publishFailurePartialEvidence = async (failure, evidenceOutput, input) => {
			if (input.signal.aborted || !isRecord(failure) || failure.code === "cancelled" || !isRecord(failure.details) || failure.details.partial_observation === undefined) return withUndeliveredSourceClosure(failure, input);
			const details = failure.details;
			const diagnostics = isRecord(details.diagnostics) ? details.diagnostics : {};
			let partial;
			try {
				partial = parseEvidence(details.partial_observation);
			} catch {
				return withUndeliveredSourceClosure(failure, input);
			}
			if (partial.operation === input.operation) recordCliDeliveredEvidence(partial);
			const overBudget = budgetDelivery(partial, input, failureEnvelopeBytes(failure));
			const published = await publishDeliveredEvidence(partial, evidenceOutput, input, overBudget !== undefined);
			const outputPath = absoluteCallerPath(evidenceOutput);
			const bundleDelivery = () => overBudget === undefined ? undefined : deliveryJson(overBudget({
				kind: "evidence-file",
				path: revealsSensitiveValue(outputPath, input) ? undefined : outputPath
			}));
			if (!published.ok) {
				const summarized = published.error.delivered !== undefined && published.error.delivered.evidence_id !== partial.evidence_id;
				const refusal = refusedPartialPublication(failure, details, published.error, input, summarized ? bundleDelivery() : undefined);
				return published.error.committed ? refusal : withUndeliveredSourceClosure(refusal, input);
			}
			const delivery = published.value.budgeted ? bundleDelivery() : undefined;
			return {
				...failure,
				details: {
					...details,
					partial_observation: published.value.delivered,
					...delivery === undefined ? {} : { [PARTIAL_OBSERVATION_DELIVERY]: delivery },
					diagnostics: {
						...diagnostics,
						evidence_bundle: published.value.receipt
					}
				}
			};
		};
		refusedPartialPublication = (failure, details, refused, input, delivery, options = {}) => {
			const diagnostics = isRecord(details.diagnostics) ? details.diagnostics : {};
			const refusal = projectAnalysisError(redactExplicitFailure(refused.error, input.sensitiveValues ?? []));
			const refusalDetails = isRecord(refusal.details) ? refusal.details : {};
			const receipt = committedReceipt(refusalDetails, input, options.recordSha256);
			const cleanupIncomplete = refusalDetails.cleanup === "incomplete";
			const destination = options.target === "retained-cache" ? "the retained-Evidence cache" : "--evidence_output";
			return {
				...failure,
				...cleanupIncomplete ? {
					code: "cleanup_incomplete",
					retryable: refusal.retryable,
					...refusal.retry_class === undefined ? {} : { retry_class: refusal.retry_class },
					remediation: refusal.remediation
				} : {},
				details: {
					...details,
					...cleanupIncomplete ? {
						...publicationCleanupDetails(details, refusalDetails),
						execution_failure: details.execution_failure ?? failure.code
					} : {},
					...receipt === undefined || refused.delivered === undefined ? {} : {
						partial_observation: refused.delivered,
						...delivery === undefined ? {} : { [PARTIAL_OBSERVATION_DELIVERY]: delivery }
					},
					diagnostics: {
						...diagnostics,
						...receipt === undefined ? {} : { evidence_bundle: receipt },
						evidence_bundle_error: {
							code: refusal.code,
							message: refusal.message,
							limitation: receipt === undefined ? cleanupIncomplete ? `The partial Evidence was not published to ${destination} and its staging cleanup remains incomplete; details.resources lists what remains, and it remains complete in details.partial_observation.` : `The partial Evidence was not published to ${destination}; it remains complete in details.partial_observation.` : cleanupIncomplete ? `The partial Evidence was published to ${destination}, but its staging cleanup remains incomplete; details.resources lists what remains.` : `The partial Evidence was published to ${destination} before delivery stopped.`
						}
					}
				}
			};
		};
		committedReceipt = (refusalDetails, input, recordSha256) => {
			const withDigest = (receipt) => ({
				...receipt,
				...recordSha256 === undefined ? {} : { record_sha256: recordSha256 }
			});
			if (refusalDetails.published === true && refusalDetails.bytes !== undefined) return withDigest(bundleReceipt(typeof refusalDetails.published_path === "string" ? refusalDetails.published_path : undefined, refusalDetails.bytes, input));
			const later = isRecord(refusalDetails.diagnostics) ? refusalDetails.diagnostics.evidence_bundle : undefined;
			return isRecord(later) ? withDigest(bundleReceipt(typeof later.path === "string" ? later.path : undefined, later.bytes ?? null, input)) : undefined;
		};
		publicationCleanupDetails = (details, refusalDetails) => {
			const keep = (key) => refusalDetails[key] === undefined || details[key] !== undefined ? {} : { [key]: refusalDetails[key] };
			const resources = [...Array.isArray(details.resources) ? details.resources : [], ...Array.isArray(refusalDetails.resources) ? refusalDetails.resources : []];
			return {
				...keep("published"),
				...keep("published_path"),
				...keep("bytes"),
				...keep("cleanup_reason"),
				...keep("cleanup_report"),
				cleanup: "incomplete",
				resources
			};
		};
	})))();
}

export { deliverCliAnalysisEvidence, init_analysisEvidenceDelivery, publishCliAnalysisEvidence };
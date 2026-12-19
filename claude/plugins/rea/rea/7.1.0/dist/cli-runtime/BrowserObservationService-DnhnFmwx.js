import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { constants, inflateSync } from "node:zlib";
import { AnalysisCapabilityUnavailableError, AnalysisInputError, AnalysisOutputError, AnalysisResourceConstraintError, BrowserObservationError, ProviderAdapterError, cancelledBy, fixedAllowanceOptions, init_analysisErrorBase, init_analysisErrorCore, init_browserObservationError, init_fixedAllowanceRemediation, init_isRecord, init_jsonValue, init_providerAdapterError, isRecord, jsonValueSchema, unsupportedTarget } from "./cliOutput-BndVLmI3.js";
import { BinaryReader, digestCanonicalValue, init_binaryContainer, init_canonicalDigest } from "./zstandardFrameWire-n8duz34s.js";
import { err, init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { init_targetIdentity, unknownTarget } from "./targetIdentity-DhOsZKU1.js";
import { isDeepStrictEqual } from "node:util";
import { createEvidence, init_evidence } from "./evidence-rvhIqNF9.js";
import { CDP_BROWSER_PROVIDER_IDENTITY, init_comparisonEvidenceIdentity } from "./comparisonEvidenceIdentity-C772TgWJ.js";
import { browserTargetListSchema, init_browserObservationSchemas, webPageInspectionSchema } from "./browserObservationSchemas-D6ojlwpF.js";
import { browserUrlTargetIdentity, init_browserObservation, sanitizeBrowserUrl } from "./browserObservation-iUdE7vh4.js";
import { init_webBundleAnalysis, webBundleAcquisitionPartialObservationSchema, webBundleAnalysisSchema } from "./webBundleAnalysis-CCM3krLj.js";
import { classifyProviderFailure, init_classifyProviderFailure } from "./classifyProviderFailure-pgAj0KlB.js";
import { completeProviderEvidence, init_ProviderOperationExecution, keepIncompleteObservation } from "./ProviderOperationExecution-CoEuWitF.js";
import { decodeCanonicalBase64, init_webScreenshot, webScreenshotDiffSchema, webScreenshotSchema } from "./webScreenshot-DRCxGa7U.js";
import { createPngChunkReader, hasPngSignature, init_pngHeader, readPngIhdrFacts } from "./pngHeader-Bwbxh5bn.js";
import { init_AnalysisInput, parseAnalysisInput } from "./AnalysisInput-DMhhSLy-.js";
import { init_EvidenceInputResolver, resolveEvidenceInput } from "./EvidenceInputResolver-BuStrxR5.js";
import { init_browserSession, init_webMcpDiscovery, webMcpDiscoverySchema, webObservationSessionSchema } from "./webInventory-v-I740_m.js";
import { browserCaptureComparisonInputSchema, browserCaptureComparisonRequestSchema, browserCaptureComparisonSchema, commitBrowserScenarioNormalization, compareBrowserCaptures, init_browserCaptureComparison, init_browserScenarioNormalization } from "./browserToolContracts-D7mN3uLf.js";

// dist/domain/pngVisualDiff.js
var PNG_COMPARISON_WORKING_MEMORY_BYTES, PNG_INFLATE_CHUNK_BYTES, comparePngScreenshots, isOneColourPng, parsePng, decodePng, admitEncodedInputPair, admitPngPair, inflateBufferAllowance, pngWorkingMemoryError, inflatePng, unfilter, expandRgba, paeth, dimensions, limitations;
function init_pngVisualDiff() {
	return (init_pngVisualDiff = __esmMin((() => {
		init_analysisErrorCore();
		init_webScreenshot();
		init_pngHeader();
		init_binaryContainer();
		init_fixedAllowanceRemediation();
		PNG_COMPARISON_WORKING_MEMORY_BYTES = 256 * 1024 * 1024;
		PNG_INFLATE_CHUNK_BYTES = constants.Z_DEFAULT_CHUNK;
		comparePngScreenshots = (input) => {
			admitEncodedInputPair(input.before, input.after);
			const beforePlan = parsePng(input.before, "before");
			const afterPlan = parsePng(input.after, "after");
			admitPngPair(beforePlan, afterPlan);
			const before = decodePng(beforePlan, "retained");
			const after = decodePng(afterPlan, "temporary");
			if (before.width !== after.width || before.height !== after.height) return {
				status: "dimension_mismatch",
				before: dimensions(before),
				after: dimensions(after),
				channel_threshold: input.channel_threshold,
				compared_pixels: 0,
				changed_pixels: null,
				changed_ratio: null,
				maximum_channel_delta: null,
				mean_absolute_channel_delta: null,
				limitations: limitations()
			};
			let changedPixels = 0;
			let maximumDelta = 0;
			let totalDelta = 0;
			for (let offset = 0; offset < before.rgba.length; offset += 4) {
				let changed = false;
				for (let channel = 0; channel < 4; channel += 1) {
					const delta = Math.abs((before.rgba[offset + channel] ?? 0) - (after.rgba[offset + channel] ?? 0));
					totalDelta += delta;
					maximumDelta = Math.max(maximumDelta, delta);
					if (delta > input.channel_threshold) changed = true;
				}
				if (changed) changedPixels += 1;
			}
			const pixels = before.width * before.height;
			const context = {
				before: dimensions(before),
				after: dimensions(after),
				channel_threshold: input.channel_threshold,
				compared_pixels: pixels,
				maximum_channel_delta: maximumDelta,
				mean_absolute_channel_delta: totalDelta / (pixels * 4),
				limitations: limitations()
			};
			if (changedPixels === 0) return {
				...context,
				status: "identical",
				changed_pixels: 0,
				changed_ratio: 0
			};
			return {
				...context,
				status: "different",
				changed_pixels: changedPixels,
				changed_ratio: changedPixels / pixels
			};
		};
		isOneColourPng = (dataBase64) => {
			let rgba;
			try {
				const plan = parsePng({ data_base64: dataBase64 }, "image");
				admitPngPair(plan, plan);
				rgba = decodePng(plan, "temporary").rgba;
			} catch {
				return undefined;
			}
			return rgba.subarray(4).equals(rgba.subarray(0, -4));
		};
		parsePng = (artifact, field) => {
			const bytes = decodeCanonicalBase64(artifact.data_base64);
			if (bytes === undefined || !hasPngSignature(bytes)) throw new TypeError("Invalid PNG signature");
			const readChunk = createPngChunkReader(bytes);
			let offset = 8;
			let header;
			const compressed = [];
			let sawEnd = false;
			let sawPalette = false;
			let imageDataEnded = false;
			let paletteEntries = 0;
			let transparentColor;
			let sawTransparency = false;
			let unsupportedReason;
			while (offset < bytes.length) {
				const chunk = readChunk(offset);
				if (!chunk.ok) throw new TypeError(chunk.error);
				const { type, data, nextOffset } = chunk.value;
				const length = data.length;
				if (type !== "IDAT" && compressed.length > 0) imageDataEnded = true;
				if (type === "IHDR") {
					if (offset !== 8 || header !== undefined) throw new TypeError("Invalid PNG header order");
					const parsed = readPngIhdrFacts(data);
					if (!parsed.ok) throw new TypeError(parsed.error);
					header = parsed.value;
				} else if (header === undefined) throw new TypeError("Invalid PNG header order");
				else if (type === "tRNS") {
					if (sawTransparency || compressed.length > 0) throw new TypeError("Invalid PNG transparency order");
					sawTransparency = true;
					if (header.colorType === 2 && data.length === 6) {
						const sampleMask = (1 << header.bitDepth) - 1;
						const transparency = new BinaryReader(data, false, "png");
						transparentColor = [
							transparency.u16(0),
							transparency.u16(2),
							transparency.u16(4)
						].map((value) => value & sampleMask);
					} else if (header.colorType === 0 && data.length === 2 || header.colorType === 3 && sawPalette && data.length > 0 && data.length <= paletteEntries) {
						unsupportedReason ??= "PNG transparency for this color type is not supported.";
					} else {
						throw new TypeError("Unsupported PNG transparency");
					}
				} else if (type === "PLTE") {
					if (sawPalette || sawTransparency || compressed.length > 0 || length === 0 || length > 768 || length % 3 !== 0 || header.colorType === 3 && length / 3 > 2 ** header.bitDepth || header.colorType !== 2 && header.colorType !== 3 && header.colorType !== 6) throw new TypeError("Invalid PNG palette");
					sawPalette = true;
					paletteEntries = length / 3;
				} else if (type === "IDAT") {
					if (imageDataEnded) throw new TypeError("Nonconsecutive PNG image data");
					compressed.push(data);
				} else if (type === "IEND") {
					if (length !== 0 || nextOffset !== bytes.length) throw new TypeError("Invalid PNG end chunk");
					sawEnd = true;
					break;
				} else if (/^[A-Z]/u.test(type)) {
					unsupportedReason ??= `Unsupported critical PNG chunk ${type}.`;
				}
				offset = nextOffset;
			}
			if (header === undefined || !sawEnd || compressed.length === 0) throw new TypeError("Incomplete PNG");
			if (header.colorType === 3 && !sawPalette) throw new TypeError("Missing PNG palette");
			if (unsupportedReason !== undefined) throw unsupportedTarget("compare_web_screenshots", field, "png", unsupportedReason);
			if (header.bitDepth !== 8 || header.colorType !== 2 && header.colorType !== 6 || header.interlaceMethod !== 0) throw unsupportedTarget("compare_web_screenshots", field, "png", "PNG encoding is not supported for pixel comparison.");
			const pixels = BigInt(header.width) * BigInt(header.height);
			const channels = header.colorType === 6 ? 4 : 3;
			const expectedRawBytes = (BigInt(header.width) * BigInt(channels) + 1n) * BigInt(header.height);
			return {
				bytes,
				width: header.width,
				height: header.height,
				channels,
				compressed,
				transparentColor,
				expectedRawBytes,
				rgbaBytes: pixels * 4n
			};
		};
		decodePng = (plan, lifetime) => {
			const expected = Number(plan.expectedRawBytes);
			const raw = inflatePng(Buffer.concat(plan.compressed), expected + 1);
			if (raw.byteLength !== expected) throw new TypeError("Unexpected PNG size");
			const samples = plan.channels === 4 && lifetime === "retained" ? Buffer.alloc(Number(plan.rgbaBytes)) : raw.subarray(0, raw.length - plan.height);
			unfilter(raw, samples, plan.width, plan.height, plan.channels);
			return {
				width: plan.width,
				height: plan.height,
				rgba: expandRgba(samples, plan.channels, plan.transparentColor)
			};
		};
		admitEncodedInputPair = (before, after) => {
			const sourceBytes = BigInt(before.bytes) + BigInt(after.bytes);
			if (sourceBytes > BigInt(PNG_COMPARISON_WORKING_MEMORY_BYTES)) throw pngWorkingMemoryError(sourceBytes, null, null);
		};
		admitPngPair = (before, after) => {
			const inputBytes = BigInt(before.bytes.byteLength + after.bytes.byteLength);
			const estimate = (current, retained) => {
				const compressedBytes = current.compressed.reduce((total, chunk) => total + BigInt(chunk.byteLength), 0n);
				const separateRgba = current.channels === 3 || retained === undefined ? current.rgbaBytes : 0n;
				return inputBytes + (retained?.rgbaBytes ?? 0n) + compressedBytes + inflateBufferAllowance(current.expectedRawBytes) + separateRgba;
			};
			const estimateBytes = [estimate(before, undefined), estimate(after, before)].reduce((maximum, value) => value > maximum ? value : maximum, 0n);
			if (estimateBytes > BigInt(PNG_COMPARISON_WORKING_MEMORY_BYTES)) throw pngWorkingMemoryError(estimateBytes, before, after);
		};
		inflateBufferAllowance = (expectedRawBytes) => {
			const chunkBytes = BigInt(PNG_INFLATE_CHUNK_BYTES);
			const maximumOutputBytes = expectedRawBytes + 1n;
			const roundUpToChunk = (bytes) => (bytes + chunkBytes - 1n) / chunkBytes * chunkBytes;
			const rejectedOutputChunks = roundUpToChunk(maximumOutputBytes + chunkBytes - 1n);
			const returnedOutputChunks = roundUpToChunk(maximumOutputBytes);
			const scratchChunk = expectedRawBytes % chunkBytes === 0n || maximumOutputBytes % chunkBytes === 0n ? chunkBytes : 0n;
			const concatenatedOutput = maximumOutputBytes > chunkBytes ? maximumOutputBytes : 0n;
			const returnedOutput = returnedOutputChunks + scratchChunk + concatenatedOutput;
			return rejectedOutputChunks > returnedOutput ? rejectedOutputChunks : returnedOutput;
		};
		pngWorkingMemoryError = (estimateBytes, before, after) => new AnalysisResourceConstraintError("compare_web_screenshots", "memory", "Screenshot comparison exceeds REA's 256 MiB estimated working-memory budget.", {
			boundary: "png-screenshot-comparison",
			estimated_working_memory_bytes: estimateBytes.toString(),
			maximum_working_memory_bytes: PNG_COMPARISON_WORKING_MEMORY_BYTES,
			before_dimensions: before === null ? null : {
				width: before.width,
				height: before.height
			},
			after_dimensions: after === null ? null : {
				width: after.width,
				height: after.height
			}
		}, fixedAllowanceOptions("The screenshot comparison working-memory allowance", "bytes", {
			limit: PNG_COMPARISON_WORKING_MEMORY_BYTES,
			unit: "bytes",
			narrowing: "Capture smaller screenshots or reduce their viewport dimensions."
		}));
		inflatePng = (compressed, maxOutputLength) => {
			try {
				return inflateSync(compressed, {
					maxOutputLength,
					chunkSize: PNG_INFLATE_CHUNK_BYTES
				});
			} catch (cause) {
				if (cause instanceof Error && "code" in cause && (cause.code === "Z_DATA_ERROR" || cause.code === "Z_BUF_ERROR" || cause.code === "Z_NEED_DICT" || cause.code === "ERR_BUFFER_TOO_LARGE")) throw new TypeError("Invalid PNG image data", { cause });
				throw cause;
			}
		};
		unfilter = (raw, decoded, width, height, channels) => {
			const rowBytes = width * channels;
			for (let row = 0; row < height; row += 1) {
				const rawOffset = row * (rowBytes + 1);
				const sourceOffset = rawOffset + 1;
				const outputOffset = row * rowBytes;
				const filter = raw[rawOffset];
				switch (filter) {
					case 0:
						raw.copy(decoded, outputOffset, sourceOffset, sourceOffset + rowBytes);
						break;
					case 1:
						for (let column = 0; column < rowBytes; column += 1) {
							const left = column >= channels ? decoded[outputOffset + column - channels] ?? 0 : 0;
							decoded[outputOffset + column] = (raw[sourceOffset + column] ?? 0) + left & 255;
						}
						break;
					case 2:
						for (let column = 0; column < rowBytes; column += 1) {
							const above = row > 0 ? decoded[outputOffset + column - rowBytes] ?? 0 : 0;
							decoded[outputOffset + column] = (raw[sourceOffset + column] ?? 0) + above & 255;
						}
						break;
					case 3:
						for (let column = 0; column < rowBytes; column += 1) {
							const left = column >= channels ? decoded[outputOffset + column - channels] ?? 0 : 0;
							const above = row > 0 ? decoded[outputOffset + column - rowBytes] ?? 0 : 0;
							decoded[outputOffset + column] = (raw[sourceOffset + column] ?? 0) + Math.floor((left + above) / 2) & 255;
						}
						break;
					case 4:
						for (let column = 0; column < rowBytes; column += 1) {
							const left = column >= channels ? decoded[outputOffset + column - channels] ?? 0 : 0;
							const above = row > 0 ? decoded[outputOffset + column - rowBytes] ?? 0 : 0;
							const upperLeft = row > 0 && column >= channels ? decoded[outputOffset + column - rowBytes - channels] ?? 0 : 0;
							decoded[outputOffset + column] = (raw[sourceOffset + column] ?? 0) + paeth(left, above, upperLeft) & 255;
						}
						break;
					default: throw new TypeError("Unsupported PNG filter");
				}
			}
		};
		expandRgba = (decoded, channels, transparentColor) => {
			if (channels === 4) return decoded;
			const rgba = Buffer.alloc(decoded.length / channels * 4);
			for (let source = 0, target = 0; source < decoded.length; source += 3, target += 4) {
				rgba[target] = decoded[source] ?? 0;
				rgba[target + 1] = decoded[source + 1] ?? 0;
				rgba[target + 2] = decoded[source + 2] ?? 0;
				rgba[target + 3] = transparentColor !== undefined && transparentColor.every((value, channel) => decoded[source + channel] === value) ? 0 : 255;
			}
			return rgba;
		};
		paeth = (left, above, upperLeft) => {
			const prediction = left + above - upperLeft;
			const leftDistance = Math.abs(prediction - left);
			const aboveDistance = Math.abs(prediction - above);
			const upperLeftDistance = Math.abs(prediction - upperLeft);
			return leftDistance <= aboveDistance && leftDistance <= upperLeftDistance ? left : aboveDistance <= upperLeftDistance ? above : upperLeft;
		};
		dimensions = ({ width, height }) => ({
			width,
			height
		});
		limitations = () => [
			"Pixel comparison does not perform OCR, semantic layout analysis, or perceptual color correction.",
			"Only non-interlaced 8-bit RGB and RGBA PNG screenshots are accepted.",
			"PNG tRNS transparency is accepted only as a six-byte RGB color key; tRNS on RGBA or with another length is rejected."
		];
	})))();
}

// dist/application/BrowserEvidence.js
var browserPredicates, isBundleAcquisition, createBrowserEvidence, browserSubject, browserParameters, browserResultTargetOrigin, isScreenshotComparison;
function init_BrowserEvidence() {
	return (init_BrowserEvidence = __esmMin((() => {
		init_targetIdentity();
		init_evidence();
		init_browserObservation();
		init_browserScenarioNormalization();
		init_canonicalDigest();
		browserPredicates = {
			list_browser_targets: "rea.browser-target-list",
			inspect_web_page: "rea.web-page-inspection",
			analyze_web_bundle: "rea.web-bundle-analysis",
			observe_web_session: "rea.web-observation-session",
			discover_webmcp_tools: "rea.webmcp-discovery",
			compare_web_captures: "rea.web-capture-diff",
			capture_web_screenshot: "rea.web-screenshot",
			compare_web_screenshots: "rea.web-screenshot-diff"
		};
		isBundleAcquisition = (result) => "kind" in result && result.kind === "web-bundle-acquisition";
		createBrowserEvidence = (operation, input, report, provider) => {
			const result = report.facts;
			const acquisition = isBundleAcquisition(result);
			const observed = acquisition ? result.inspection : result;
			const comparison = operation === "compare_web_captures" || operation === "compare_web_screenshots";
			return createEvidence(browserSubject(operation, observed), provider, {
				predicateType: browserPredicates[operation],
				operation,
				evidenceLinks: report.evidenceLinks ?? [],
				parameters: {
					...browserParameters(input, result),
					...comparison ? { comparison_input_sha256: digestCanonicalValue(input, "Browser comparison input") } : {}
				},
				result,
				rawResult: isDeepStrictEqual(report.source, result) ? null : report.source,
				confidence: comparison ? "derived" : "observed",
				authority: comparison ? "analyst-inference" : "external-service",
				environment: "browser" in observed ? {
					id: `${observed.browser.product}@${observed.browser.revision}`,
					platform: "unknown",
					architecture: "unknown",
					isolation: "none"
				} : null,
				limitations: [
					...observed.limitations,
					...acquisition && result.source_maps.limitation !== undefined ? [result.source_maps.limitation] : [],
					..."browser" in observed ? ["Browser host platform and architecture were not observed."] : []
				]
			});
		};
		browserSubject = (operation, observed) => {
			switch (operation) {
				case "list_browser_targets":
				case "compare_web_captures":
				case "compare_web_screenshots": return unknownTarget("not-observed");
				case "analyze_web_bundle":
					if ("capture" in observed && "target_url" in observed.capture) return browserUrlTargetIdentity(observed.capture.target_url);
					if ("target" in observed && "url" in observed.target) return browserUrlTargetIdentity(observed.target.url);
					break;
				case "observe_web_session":
					if ("target" in observed && "initial_url" in observed.target) return browserUrlTargetIdentity(observed.target.initial_url);
					break;
				case "inspect_web_page":
				case "discover_webmcp_tools":
				case "capture_web_screenshot":
					if ("target" in observed && "url" in observed.target) return browserUrlTargetIdentity(observed.target.url);
					break;
			}
			throw new Error(`Browser ${operation} result does not report its document`);
		};
		browserParameters = (input, result) => {
			if (!("cdp_endpoint" in input)) {
				if ("before_scenario" in input) return {
					comparison_kind: "browser_scenario",
					before_browser: input.before_scenario.browser,
					after_browser: input.after_scenario.browser,
					before_start_origin: input.before_scenario.scenario.start_origin,
					after_start_origin: input.after_scenario.scenario.start_origin,
					normalization_sha256: commitBrowserScenarioNormalization(input.normalization).sha256
				};
				if ("inspection" in input.before && "inspection" in input.after) return {
					before_target_id: input.before.inspection.target.target_id,
					before_capture_ended_at: input.before.inspection.capture_window.ended_at,
					after_target_id: input.after.inspection.target.target_id,
					after_capture_ended_at: input.after.inspection.capture_window.ended_at
				};
				if (isScreenshotComparison(input)) return {
					before_artifact_sha256: input.before.sha256,
					after_artifact_sha256: input.after.sha256,
					channel_threshold: input.channel_threshold
				};
				throw new Error("Browser comparison input did not match a comparison type");
			}
			const observedOrigin = browserResultTargetOrigin(result);
			const scope = {
				cdp_endpoint: input.cdp_endpoint.recorded,
				allowed_origins: input.allowed_origins.length > 0 ? input.allowed_origins : "target_id" in input && observedOrigin !== undefined ? [observedOrigin] : [],
				..."discovery_timeout_ms" in input && input.discovery_timeout_ms !== undefined ? { discovery_timeout_ms: input.discovery_timeout_ms } : {},
				..."command_timeout_ms" in input && input.command_timeout_ms !== undefined ? { command_timeout_ms: input.command_timeout_ms } : {}
			};
			if (!("target_id" in input)) return scope;
			return {
				...scope,
				target_id: input.target_id,
				..."observation_ms" in input ? { observation_ms: input.observation_ms } : {},
				..."timeline_retained_bytes" in input && input.timeline_retained_bytes !== undefined ? { timeline_retained_bytes: input.timeline_retained_bytes } : {},
				..."include_accessibility_text" in input ? {
					include_accessibility_text: input.include_accessibility_text,
					include_console_text: input.include_console_text,
					include_json_body_shapes: input.include_json_body_shapes,
					include_websocket_shapes: input.include_websocket_shapes,
					include_storage_keys: input.include_storage_keys,
					include_storage_fingerprints: input.include_storage_fingerprints,
					..."include_script_sources" in input ? { include_script_sources: input.include_script_sources } : {}
				} : {},
				..."fetch_source_maps" in input ? {
					fetch_source_maps: input.fetch_source_maps,
					...input.source_map_limits === undefined ? {} : { source_map_limits: input.source_map_limits },
					...input.semantic_precision === undefined ? {} : { semantic_precision: input.semantic_precision },
					...input.max_heap_mb === undefined ? {} : { max_heap_mb: input.max_heap_mb },
					...input.analysis_timeout_ms === undefined ? {} : { analysis_timeout_ms: input.analysis_timeout_ms },
					...input.total_analysis_timeout_ms === undefined ? {} : { total_analysis_timeout_ms: input.total_analysis_timeout_ms },
					...input.source_map_fetch_timeout_ms === undefined ? {} : { source_map_fetch_timeout_ms: input.source_map_fetch_timeout_ms }
				} : {}
			};
		};
		browserResultTargetOrigin = (result) => {
			if ("inspection" in result && typeof result.inspection === "object" && result.inspection !== null && "target" in result.inspection && typeof result.inspection.target === "object" && result.inspection.target !== null && "origin" in result.inspection.target && typeof result.inspection.target.origin === "string") return result.inspection.target.origin;
			if ("capture" in result) return result.capture.target_origin ?? undefined;
			if (!("target" in result)) return undefined;
			if ("origin" in result.target) return result.target.origin;
			if ("initial_url" in result.target) return sanitizeBrowserUrl(result.target.initial_url).origin ?? undefined;
			return undefined;
		};
		isScreenshotComparison = (input) => "channel_threshold" in input;
	})))();
}

// dist/application/browserCaptureComparisonSources.js
var OPERATION, isReference, completeRecordId, namesRetainedCapture, admitBrowserCaptureComparison, isInlineOnly, resolveBrowserCaptureComparison;
function init_browserCaptureComparisonSources() {
	return (init_browserCaptureComparisonSources = __esmMin((() => {
		init_analysisErrorCore();
		init_browserCaptureComparison();
		init_isRecord();
		init_result();
		init_AnalysisInput();
		init_EvidenceInputResolver();
		OPERATION = "compare_web_captures";
		isReference = (value) => isRecord(value) && value.kind === "retained-evidence";
		completeRecordId = (record, producer) => {
			if (record.operation !== "inspect_analysis_view") return undefined;
			const summary = record.normalized_result;
			return isRecord(summary) && summary.kind === "summary" && summary.parent_operation === producer && typeof summary.parent_evidence_id === "string" ? summary.parent_evidence_id : undefined;
		};
		namesRetainedCapture = (raw) => {
			if (!isRecord(raw)) return false;
			const side = (value) => isRecord(value) && (isReference(value.inspection) || isReference(value.webmcp));
			return isReference(raw.before_scenario) || isReference(raw.after_scenario) || side(raw.before) || side(raw.after);
		};
		admitBrowserCaptureComparison = (raw, lookup) => {
			if (!namesRetainedCapture(raw)) {
				const input = parseAnalysisInput(OPERATION, raw, browserCaptureComparisonInputSchema);
				return input.ok ? ok({
					input: input.value,
					sources: []
				}) : input;
			}
			const parsed = parseAnalysisInput(OPERATION, raw, browserCaptureComparisonRequestSchema);
			if (!parsed.ok) return parsed;
			return resolveBrowserCaptureComparison(parsed.value, lookup);
		};
		isInlineOnly = (request) => !namesRetainedCapture(request);
		resolveBrowserCaptureComparison = (request, lookup) => {
			if (isInlineOnly(request)) return ok({
				input: request,
				sources: []
			});
			const sources = [];
			const resolve = (value, path, producer) => {
				if (!isReference(value)) return ok(value);
				const selected = resolveEvidenceInput(value, lookup);
				if (!selected.ok) return selected;
				const parentId = completeRecordId(selected.value, producer);
				const complete = parentId === undefined ? selected : resolveEvidenceInput({
					kind: "retained-evidence",
					evidence_id: parentId
				}, lookup);
				if (!complete.ok) return complete;
				if (complete.value.operation !== producer) return err(new AnalysisInputError(OPERATION, undefined, [{
					path: [...path],
					reason: "invalid_value",
					message: `Select retained ${producer} Evidence or its inspect_analysis_view summary; ${value.evidence_id} is ${selected.value.operation} Evidence.`
				}]));
				sources.push(complete.value.evidence_id);
				return ok(complete.value.normalized_result);
			};
			let assembled;
			if ("before_scenario" in request) {
				const before = resolve(request.before_scenario, ["before_scenario"], "capture_browser_scenario");
				if (!before.ok) return before;
				const after = resolve(request.after_scenario, ["after_scenario"], "capture_browser_scenario");
				if (!after.ok) return after;
				assembled = {
					...request,
					before_scenario: before.value,
					after_scenario: after.value
				};
			} else {
				const side = (name) => {
					const inspection = resolve(request[name].inspection, [name, "inspection"], "inspect_web_page");
					if (!inspection.ok) return inspection;
					const webmcp = resolve(request[name].webmcp, [name, "webmcp"], "discover_webmcp_tools");
					if (!webmcp.ok) return webmcp;
					return ok({
						inspection: inspection.value,
						webmcp: webmcp.value
					});
				};
				const before = side("before");
				if (!before.ok) return before;
				const after = side("after");
				if (!after.ok) return after;
				assembled = {
					before: before.value,
					after: after.value
				};
			}
			const input = parseAnalysisInput(OPERATION, assembled, browserCaptureComparisonInputSchema);
			return input.ok ? ok({
				input: input.value,
				sources
			}) : input;
		};
	})))();
}

// dist/application/BrowserObservationService.js
function completedBrowserObservation(operation, observe) {
	return async (browser, input, options = {}) => {
		const ready = requireBrowser(browser, operation, options);
		if (!ready.ok) return ready;
		const observed = await observe(ready.value, input, options);
		return observed.ok ? browserEvidence(operation, input, observed.value, ready.value.identity(), options) : observed;
	};
}
var browserResultSchemas, listBrowserTargets, inspectWebPage, analyzeWebBundle, observeWebSession, discoverWebMcpTools, compareWebCaptureEvidence, compareParsedWebCaptureEvidence, compareResolvedWebCaptures, captureWebScreenshot, compareWebScreenshotEvidence, comparisonFailureDialect, requireBrowser, browserEvidence, NON_JSON_BROWSER_OBSERVATION, retainBrowserObservation, promoteBrowserObservation;
function init_BrowserObservationService() {
	return (init_BrowserObservationService = __esmMin((() => {
		init_classifyProviderFailure();
		init_comparisonEvidenceIdentity();
		init_pngVisualDiff();
		init_providerAdapterError();
		init_browserObservationError();
		init_webBundleAnalysis();
		init_browserSession();
		init_webMcpDiscovery();
		init_browserCaptureComparison();
		init_webScreenshot();
		init_analysisErrorCore();
		init_analysisErrorBase();
		init_result();
		init_BrowserEvidence();
		init_browserCaptureComparisonSources();
		init_jsonValue();
		init_ProviderOperationExecution();
		init_browserObservationSchemas();
		browserResultSchemas = {
			list_browser_targets: browserTargetListSchema,
			inspect_web_page: webPageInspectionSchema,
			analyze_web_bundle: webBundleAnalysisSchema,
			observe_web_session: webObservationSessionSchema,
			discover_webmcp_tools: webMcpDiscoverySchema,
			capture_web_screenshot: webScreenshotSchema,
			compare_web_captures: browserCaptureComparisonSchema,
			compare_web_screenshots: webScreenshotDiffSchema
		};
		listBrowserTargets = completedBrowserObservation("list_browser_targets", (provider, input, options) => provider.listTargets(input, options));
		inspectWebPage = async (browser, input, options = {}) => {
			const ready = requireBrowser(browser, "inspect_web_page", options);
			if (!ready.ok) return ready;
			const result = await ready.value.inspectPage(input, options);
			if (!result.ok) return retainBrowserObservation(result.error, input, ready.value, "inspect_web_page");
			return result.ok ? browserEvidence("inspect_web_page", input, result.value, ready.value.identity(), options) : result;
		};
		analyzeWebBundle = async (browser, input, options = {}) => {
			const ready = requireBrowser(browser, "analyze_web_bundle", options);
			if (!ready.ok) return ready;
			const analyzed = await ready.value.analyzeBundle(input, options);
			if (!analyzed.ok) return retainBrowserObservation(analyzed.error, input, ready.value, "analyze_web_bundle");
			return browserEvidence("analyze_web_bundle", input, analyzed.value, ready.value.identity(), options);
		};
		observeWebSession = completedBrowserObservation("observe_web_session", (provider, input, options) => provider.observeSession(input, options));
		discoverWebMcpTools = completedBrowserObservation("discover_webmcp_tools", (provider, input, options) => provider.discoverWebMcpTools(input, options));
		compareWebCaptureEvidence = (request, lookup) => compareResolvedWebCaptures(() => admitBrowserCaptureComparison(request, lookup));
		compareParsedWebCaptureEvidence = (request, lookup) => compareResolvedWebCaptures(() => resolveBrowserCaptureComparison(request, lookup));
		compareResolvedWebCaptures = async (resolve) => {
			const resolved = resolve();
			if (!resolved.ok) return resolved;
			const { input, sources } = resolved.value;
			try {
				return browserEvidence("compare_web_captures", input, compareBrowserCaptures(input), CDP_BROWSER_PROVIDER_IDENTITY, {}, sources);
			} catch (cause) {
				return err(classifyProviderFailure(cause, comparisonFailureDialect("compare_web_captures")));
			}
		};
		captureWebScreenshot = completedBrowserObservation("capture_web_screenshot", (provider, input, options) => provider.captureScreenshot(input, options));
		compareWebScreenshotEvidence = async (input) => {
			try {
				return browserEvidence("compare_web_screenshots", input, comparePngScreenshots(input), CDP_BROWSER_PROVIDER_IDENTITY, {});
			} catch (cause) {
				if (cause instanceof TypeError) return err(new AnalysisInputError("compare_web_screenshots", { cause }, [{
					path: [],
					reason: "invalid_format",
					message: cause.message
				}]));
				return err(classifyProviderFailure(cause, comparisonFailureDialect("compare_web_screenshots")));
			}
		};
		comparisonFailureDialect = (operation) => ({
			operation,
			providerId: CDP_BROWSER_PROVIDER_IDENTITY.id,
			attribute: (error) => error instanceof BrowserObservationError ? error.forOperation(operation) : error,
			unclassified: (cause, details) => new ProviderAdapterError(CDP_BROWSER_PROVIDER_IDENTITY.id, operation, {
				...details,
				cause
			})
		});
		requireBrowser = (browser, operation, options) => {
			if (browser === undefined) return err(new AnalysisCapabilityUnavailableError("rea-cdp-browser", operation, "browser observation provider is not configured"));
			if (options.signal?.aborted) return err(cancelledBy(operation, options.signal));
			return ok(browser);
		};
		browserEvidence = (operation, input, result, provider, options, evidenceLinks) => {
			const json = jsonValueSchema.safeParse(result);
			if (!json.success) return err(new AnalysisOutputError(operation, "Browser provider returned non-JSON observation data.", { cause: json.error }));
			const report = browserResultSchemas[operation].safeParse(json.data);
			if (!report.success) return err(new AnalysisOutputError(operation, "Browser provider returned a malformed completed observation.", { cause: report.error }));
			return completeProviderEvidence(createBrowserEvidence(operation, input, {
				source: json.data,
				facts: report.data,
				...evidenceLinks === undefined ? {} : { evidenceLinks }
			}, provider), options.signal);
		};
		NON_JSON_BROWSER_OBSERVATION = "Browser provider retained a non-JSON incomplete observation.";
		retainBrowserObservation = (error, input, provider, errorOperation) => {
			keepIncompleteObservation(error, errorOperation, NON_JSON_BROWSER_OBSERVATION);
			const seen = new Set();
			const promoted = new Map();
			let current = error;
			while (current !== undefined && !seen.has(current)) {
				seen.add(current);
				const partial = current.partialObservation;
				if (partial !== undefined) {
					const evidence = promoted.get(partial) ?? promoteBrowserObservation(partial, input, provider, errorOperation);
					if (evidence !== undefined) {
						promoted.set(partial, evidence);
						current.partialObservation = evidence;
					}
				}
				current = current.cleanupPrimary;
			}
			return err(error);
		};
		promoteBrowserObservation = (partial, input, provider, errorOperation) => {
			if (errorOperation === "analyze_web_bundle" && "kind" in partial && partial.kind === "web-bundle-acquisition") {
				const acquisition = webBundleAcquisitionPartialObservationSchema.safeParse(partial);
				if (acquisition.success) {
					return createBrowserEvidence("analyze_web_bundle", input, {
						source: jsonValueSchema.parse(partial),
						facts: acquisition.data
					}, provider.identity());
				}
			}
			if (errorOperation === "analyze_web_bundle" && !("evidence_id" in partial) && "observations" in partial && "capture" in partial) {
				const bundle = webBundleAnalysisSchema.safeParse(partial);
				if (bundle.success) {
					return createBrowserEvidence("analyze_web_bundle", input, {
						source: jsonValueSchema.parse(partial),
						facts: bundle.data
					}, provider.identity());
				}
			} else if (!("evidence_id" in partial) && "target" in partial && "network" in partial && "capture_window" in partial) {
				const inspection = webPageInspectionSchema.safeParse(partial);
				if (inspection.success) {
					const pageInput = "fetch_source_maps" in input ? (({ fetch_source_maps: _fetchSourceMaps, ...page }) => page)(input) : input;
					return createBrowserEvidence("inspect_web_page", pageInput, {
						source: jsonValueSchema.parse(partial),
						facts: inspection.data
					}, provider.identity());
				}
			}
			return undefined;
		};
	})))();
}

export { analyzeWebBundle, captureWebScreenshot, compareParsedWebCaptureEvidence, compareWebScreenshotEvidence, discoverWebMcpTools, init_BrowserObservationService, inspectWebPage, listBrowserTargets, observeWebSession };
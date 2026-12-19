import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { basename, isAbsolute } from "node:path";
import { AnalysisResourceConstraintError, AnalysisTargetFailureError, BinaryTargetError, ParseFailureError, init_analysisErrorCore, init_configurationErrors, init_jsonStringByteLength, init_jsonValueByteLength, init_parseFailure, init_sha256Hex, jsonStringByteLength, jsonValueByteLength, sha256Hex } from "./cliOutput-BndVLmI3.js";
import { BinaryReader, DEFAULT_NATIVE_STRUCTURE_BYTES, digestCanonicalValue, hasElfMagic, init_binaryContainer, init_canonicalDigest } from "./zstandardFrameWire-n8duz34s.js";
import { setImmediate } from "node:timers/promises";
import { err, init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { ArtifactReaderFailure, ArtifactResourceScope, DirectoryArtifactReader, DirectoryArtifactRootFailure, DirectoryArtifactTraversalLimit, abortIfNeeded, artifactFileCompletion, artifactFormatFailure, init_ArtifactFileOperation, init_ArtifactOperationFailure, init_ArtifactReader, init_ArtifactResourceScope, init_DirectoryArtifactReader, init_StreamDigest, init_resources, malformedArtifact, translateArtifactFailure, truncatedArtifact } from "./resources-CmWz46OY.js";
import { hasDosMzMagic, init_dosMz, init_peCoffHeader, observeMzWindowsHeader, readPeCoffHeader } from "./peSectionHeader-Cf9u4dVI.js";
import { init_targetIdentity, unknownTarget } from "./targetIdentity-DhOsZKU1.js";
import { createEvidence, init_evidence } from "./evidence-rvhIqNF9.js";
import { ARTIFACT_GRAPH_PROVIDER, init_investigationProviders } from "./investigationProviders-BhSgOp9O.js";
import { UNITYFS_HEADER_PREFIX_BYTES, hasGodotPckHeader, hasUnityFsHeader, init_godotPckFormat, init_unityfsFormat, readGodotPckHeaderFacts, readUnityFsHeaderFacts } from "./unityfsFormat-C5HpjXbM.js";
import { hasMachoMagic, init_machoContainer } from "./machoLoadCommands-CciK3DUn.js";
import { init_binaryTarget, parsePeRecordFacts, peRvaToFileOffset } from "./binaryTarget-BtueFb6W.js";
import { MANAGED_PE_CLI_FORMAT, ManagedReaderFailure, init_managedReaderFailure, managedIssueTargetFailure } from "./managedReaderFailure-BrSUhDw1.js";
import { init_inventoryParentPath, parentPath } from "./inventoryParentPath-C1TFv9HT.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution } from "./ArtifactInspectionExecution-DpoOLOJ6.js";
import { desktopApplicationSchema, init_desktopApplication, inspectDesktopApplicationInputSchema } from "./desktopApplication-kwM-Y6yU.js";
import { desktopPathConventions, init_nativeConvention } from "./nativeConvention-i6RA4PUr.js";
import { declaredArtifactEntries, init_ArtifactTraversalObservation } from "./ArtifactTraversalObservation-KAdQTfpk.js";
import { init_GodotPckLocation, observeEmbeddedGodotPck } from "./GodotPckLocation-CdUwK04a.js";
import { init_nativeExportParser, parseNativeExportsFromHandle } from "./nativeExportParser-BY3fCW15.js";
import { IL2CPP_METADATA_VERSIONS, init_il2cppMetadata } from "./il2cppMetadata-CTYFMfIm.js";
import { init_il2cppMetadataHeaderPrefix, observeIl2cppMetadataHeaderPrefix } from "./il2cppMetadataHeaderPrefix-K9RgtkON.js";
import { init_managedCliHeaderPrefix, init_managedMetadataLayout, readManagedCliHeaderPrefix, readManagedMetadataLayout } from "./managedMemberOwnership-DnL3fvMG.js";
import { init_managedMetadataInventoryRows, readAssemblyReferenceName } from "./managedMetadataInventoryRows-BpUWL4ri.js";

// dist/domain/desktopApplicationEvidence.js
var createDesktopApplicationEvidence;
function init_desktopApplicationEvidence() {
	return (init_desktopApplicationEvidence = __esmMin((() => {
		init_evidence();
		init_targetIdentity();
		createDesktopApplicationEvidence = (input, report, provider) => createEvidence(unknownTarget("not-observed"), provider, {
			operation: "inspect_desktop_application",
			parameters: input,
			result: report,
			rawResult: null,
			confidence: "observed",
			limitations: report.limitations,
			locations: [{
				kind: "artifact-path",
				path: input.path
			}]
		});
	})))();
}

// dist/application/artifacts/DesktopApplicationService.js
var DesktopApplicationService;
function init_DesktopApplicationService() {
	return (init_DesktopApplicationService = __esmMin((() => {
		init_investigationProviders();
		init_ArtifactInspectionExecution();
		init_desktopApplicationEvidence();
		init_desktopApplication();
		DesktopApplicationService = class {
			reader;
			constructor(reader) {
				this.reader = reader;
			}
			close() {
				return this.reader.close();
			}
			inspect(rawInput, options) {
				return executeArtifactInspection({
					operation: "inspect_desktop_application",
					inputSchema: inspectDesktopApplicationInputSchema,
					outputSchema: desktopApplicationSchema,
					provider: {
						identity: ARTIFACT_GRAPH_PROVIDER,
						inspect: (input, execOptions) => this.reader.inspect(input, execOptions)
					},
					invalidOutputMessage: "Directory inspection changed the selected root or returned malformed facts.",
					validateReport: (report, parameters) => report.root.path === parameters.path,
					buildEvidence: (report, identity, parameters) => createDesktopApplicationEvidence(parameters, report, identity)
				}, rawInput, options);
			}
		};
	})))();
}

// dist/artifacts/DesktopUniffiExports.js
var UNIFFI_EXPORT_SCAN_BYTES, UNIFFI_EXPORT_SCAN_NAMES, SCAN_BLOCK_BYTES, SCAN_SERVED_BYTES, READS_PER_PAUSE, CONTRACT_PREFIX, CONTRACT_SUFFIX, ScanBound, findUniffiExportConvention;
function init_DesktopUniffiExports() {
	return (init_DesktopUniffiExports = __esmMin((() => {
		init_parseFailure();
		init_binaryContainer();
		init_nativeExportParser();
		UNIFFI_EXPORT_SCAN_BYTES = 256 * 1024;
		UNIFFI_EXPORT_SCAN_NAMES = 8192;
		SCAN_BLOCK_BYTES = 16 * 1024;
		SCAN_SERVED_BYTES = 16 * UNIFFI_EXPORT_SCAN_BYTES;
		READS_PER_PAUSE = 64;
		CONTRACT_PREFIX = "ffi_";
		CONTRACT_SUFFIX = "_uniffi_contract_version";
		ScanBound = class extends Error {};
		findUniffiExportConvention = async (read, size, path, pause) => {
			const blocks = new Map();
			let fetched = 0;
			let served = 0;
			let reads = 0;
			const block = async (index) => {
				const cached = blocks.get(index);
				if (cached !== undefined) return cached;
				const offset = index * SCAN_BLOCK_BYTES;
				const length = Math.min(SCAN_BLOCK_BYTES, size - offset);
				if (length > 262144 - fetched) throw new ScanBound();
				fetched += length;
				const bytes = await read(offset, length);
				blocks.set(index, bytes);
				return bytes;
			};
			const source = {
				size,
				readRange: async (offset, length) => {
					reads += 1;
					if (reads % READS_PER_PAUSE === 0) await pause();
					const end = Math.min(size, offset + length);
					if (end - offset > SCAN_SERVED_BYTES - served) throw new ScanBound();
					served += Math.max(0, end - offset);
					const parts = [];
					for (let index = Math.floor(offset / SCAN_BLOCK_BYTES); index * SCAN_BLOCK_BYTES < end; index += 1) {
						const start = index * SCAN_BLOCK_BYTES;
						parts.push((await block(index)).subarray(Math.max(0, offset - start), end - start));
					}
					return Buffer.concat(parts);
				}
			};
			let exports;
			try {
				exports = await parseNativeExportsFromHandle(source, {
					path,
					sha256: "0".repeat(64),
					bytes: size
				}, pause, {
					rows: UNIFFI_EXPORT_SCAN_NAMES,
					structureBytes: DEFAULT_NATIVE_STRUCTURE_BYTES,
					textBytes: UNIFFI_EXPORT_SCAN_BYTES
				});
			} catch (cause) {
				if (cause instanceof ScanBound || cause instanceof ParseFailureError) return null;
				throw cause;
			}
			if (exports.format !== "pe" || exports.export_directory === null) return null;
			let metadata = false;
			for (const { name } of exports.exports) {
				if (name === null) continue;
				if (name.startsWith(CONTRACT_PREFIX) && name.endsWith(CONTRACT_SUFFIX) && name.length > CONTRACT_PREFIX.length + CONTRACT_SUFFIX.length) return { namespace: name.slice(CONTRACT_PREFIX.length, -CONTRACT_SUFFIX.length) };
				if (name.startsWith("UNIFFI_META_")) metadata = true;
			}
			return metadata ? { namespace: null } : null;
		};
	})))();
}

// dist/domain/desktopApplicationProjection.js
var DESKTOP_PROBES_PER_FACT, SATELLITE_ASSEMBLY, IL2CPP_METADATA_VERSION_SET, COMPONENT_MARKERS, RUNTIME_FACADE, baseName, stemOf, COMPANION_SUFFIXES, mainExecutables, classifyDesktopFiles, projectDesktopApplication;
function init_desktopApplicationProjection() {
	return (init_desktopApplicationProjection = __esmMin((() => {
		init_inventoryParentPath();
		init_il2cppMetadata();
		init_canonicalDigest();
		init_nativeConvention();
		DESKTOP_PROBES_PER_FACT = 2;
		SATELLITE_ASSEMBLY = /\.resources\.dll$/iu;
		IL2CPP_METADATA_VERSION_SET = new Set(IL2CPP_METADATA_VERSIONS);
		COMPONENT_MARKERS = [
			{
				expression: /(?:^|\/)bepinex(?:\/|$)/iu,
				name: "BepInEx",
				category: "mod-loader"
			},
			{
				expression: /(?:^|\/)melonloader(?:\/|$)/iu,
				name: "MelonLoader",
				category: "mod-loader"
			},
			{
				expression: /(?:^|\/)easyanticheat(?:_eos)?(?:\/|$)/iu,
				name: "Easy Anti-Cheat",
				category: "protection"
			},
			{
				expression: /(?:^|\/)battleye(?:\/|$)/iu,
				name: "BattlEye",
				category: "protection"
			},
			{
				expression: /(?:^|\/)(?:(?:lib)?qt[56]?core[^/]*\.(?:dll|so(?:\.[0-9]+)*|dylib)|qtcore\.framework|platforms\/(?:lib)?q(?:windows|xcb|cocoa|wayland[^/]*|offscreen|minimal)[^/]*\.(?:dll|so|dylib)|qt\.conf)$/iu,
				name: "Qt",
				category: "ui-framework"
			},
			{
				expression: /(?:^|\/)(?:lib)?sdl[23]?(?:-[0-9.]+)?\.(?:dll|so(?:\.[0-9]+)*|dylib)$|(?:^|\/)sdl[23]\.framework$/iu,
				name: "SDL",
				category: "ui-framework"
			},
			{
				expression: /(?:^|\/)(?:lib)?wx_?(?:msw|gtk[23]u?|base|osx)[^/]*\.(?:dll|so(?:\.[0-9]+)*|dylib)$/iu,
				name: "wxWidgets",
				category: "ui-framework"
			},
			{
				expression: /(?:^|\/)libgtk-[34][^/]*\.(?:dll|so(?:\.[0-9]+)*|dylib)$/iu,
				name: "GTK",
				category: "ui-framework"
			},
			{
				expression: /(?:^|\/)(?:vcruntime140(?:_1)?|msvcp140(?:_[0-9a-z_]+)?|concrt140|ucrtbase)\.dll$/iu,
				name: "Microsoft Visual C++ runtime",
				category: "runtime-library"
			}
		];
		RUNTIME_FACADE = /^(?:system(?:\..+)?|microsoft\..+|mscorlib|netstandard|windowsbase|presentationcore|presentationframework|presentationui|reachframework|accessibility|uiautomation[^/]*|directwriteforwarder|mono\..+|unityengine(?:\..+)?)\.dll$/iu;
		baseName = (path) => path.slice(path.lastIndexOf("/") + 1);
		stemOf = (name) => {
			const dot = name.lastIndexOf(".");
			return dot <= 0 ? name : name.slice(0, dot);
		};
		COMPANION_SUFFIXES = [
			".runtimeconfig.json",
			".deps.json",
			".pdb"
		];
		mainExecutables = (files) => {
			const executables = files.filter((file) => file.facts.some((fact) => {
				if (fact.kind !== "native-image-header") return false;
				const name = baseName(file.path).toLowerCase();
				return fact.value.format === "pe" ? name.endsWith(".exe") : !/\.(?:so(?:\.[0-9]+)*|dylib|dll|bundle|node)$/u.test(name);
			}));
			const depth = (file) => file.path.split("/").length;
			const shallowest = Math.min(...executables.map(depth));
			return executables.filter((file) => depth(file) === shallowest);
		};
		classifyDesktopFiles = (files) => {
			const classified = {
				managed: [],
				/** Stems the release names as its own code through .NET companion files. */
				applicationStems: new Set(),
				/** Managed assemblies whose CLI header declares manifest resources. */
				managedResources: new Set(),
				/** Libraries exporting UniFFI scaffolding, with the namespace named. */
				uniffi: [],
				mono: [],
				monoDirectories: new Set(),
				managedIl2cppBackup: [],
				metadata: [],
				supportedMetadata: [],
				il2cpp: [],
				godot: [],
				unityfs: [],
				gamemaker: [],
				unreal: [],
				electron: [],
				electronManifests: [],
				directories: new Map(),
				markerBasis: COMPONENT_MARKERS.map(() => [])
			};
			const matchedGroups = new Set();
			for (const file of files) {
				let hasCli = false;
				let hasUnityRef = false;
				let hasIl2cppBackup = false;
				let hasMetadata = false;
				let hasSupportedMetadata = false;
				let hasIl2cppLib = false;
				let hasNativeImage = false;
				if (file.kind === "directory") classified.directories.set(file.path, file);
				if (file.kind === "file") {
					const name = baseName(file.path).toLowerCase();
					for (const suffix of COMPANION_SUFFIXES) if (name.endsWith(suffix) && name.length > suffix.length) classified.applicationStems.add(`${parentPath(file.path).toLowerCase()}/${name.slice(0, -suffix.length)}`);
				}
				for (const fact of file.facts) {
					switch (fact.kind) {
						case "pe-cli-directory":
							hasCli = true;
							break;
						case "pe-cli-resources":
							classified.managedResources.add(file);
							break;
						case "uniffi-export-convention":
							classified.uniffi.push({
								file,
								namespace: fact.value.namespace
							});
							break;
						case "unity-assembly-reference":
							hasUnityRef = true;
							break;
						case "unity-il2cpp-backup-convention":
							hasIl2cppBackup = true;
							break;
						case "il2cpp-metadata-header":
							hasMetadata = true;
							if (fact.value.raw_version !== null && IL2CPP_METADATA_VERSION_SET.has(fact.value.raw_version)) hasSupportedMetadata = true;
							break;
						case "il2cpp-library-convention":
							hasIl2cppLib = true;
							break;
						case "native-image-header":
							hasNativeImage = true;
							break;
						case "godot-pck-header":
							matchedGroups.add(classified.godot);
							break;
						case "unityfs-header":
							matchedGroups.add(classified.unityfs);
							break;
						case "gamemaker-form-header":
							matchedGroups.add(classified.gamemaker);
							break;
						case "unreal-container-convention":
							matchedGroups.add(classified.unreal);
							break;
						case "electron-asar-convention":
							matchedGroups.add(classified.electron);
							break;
						case "electron-app-directory-convention":
							matchedGroups.add(classified.electronManifests);
							break;
					}
				}
				if (hasCli) {
					classified.managed.push(file);
					if (hasUnityRef) {
						classified.mono.push(file);
						for (const fact of file.facts) if (fact.kind === "unity-assembly-reference") classified.monoDirectories.add(fact.value.managed_directory);
					}
					if (hasIl2cppBackup) classified.managedIl2cppBackup.push(file);
				}
				if (hasMetadata) {
					classified.metadata.push(file);
					if (hasSupportedMetadata) classified.supportedMetadata.push(file);
				}
				if (hasIl2cppLib && hasNativeImage) classified.il2cpp.push(file);
				if (matchedGroups.size > 0) {
					for (const group of matchedGroups) group.push(file);
					matchedGroups.clear();
				}
				for (let i = 0; i < COMPONENT_MARKERS.length; i++) if (COMPONENT_MARKERS[i].expression.test(file.path)) classified.markerBasis[i].push(file);
			}
			return classified;
		};
		projectDesktopApplication = (files) => {
			const candidates = [];
			const components = [];
			const probes = new Map();
			const deferred = new Map();
			const candidate = (family, basis, rationale, confidence = "derived") => {
				if (basis.length === 0) return;
				const semantic = {
					family,
					basis_file_ids: [...new Set(basis.map((file) => file.file_id))].sort(),
					rationale,
					confidence
				};
				candidates.push({
					candidate_id: `dsc_${digestCanonicalValue(semantic, "Desktop runtime candidate")}`,
					...semantic
				});
			};
			const probe = (operation, file, rationale, priority = "dependency") => {
				const semantic = {
					operation,
					path: file.local_path,
					file_id: file.file_id,
					rationale,
					confidence: "inferred",
					priority
				};
				const probe_id = `dsp_${digestCanonicalValue(semantic, "Desktop next probe")}`;
				probes.set(probe_id, {
					probe_id,
					...semantic
				});
			};
			const classified = classifyDesktopFiles(files);
			candidate("electron", [...classified.electron, ...classified.electronManifests], "An app.asar, or an app folder with a package.json, in a resources directory suggests an Electron application; archive validity and execution are unverified.", "inferred");
			for (const file of classified.electron) {
				probe("open_binary", file, "Select this ASAR target with open_binary, then call inspect_artifact to inventory it before selecting JavaScript sources.", "application");
				probe("analyze_javascript_application", file, "Analyze the candidate application archive with the static JavaScript workflow.", "application");
			}
			for (const manifest of classified.electronManifests) {
				const folder = classified.directories.get(parentPath(manifest.path));
				if (folder !== undefined) probe("analyze_javascript_application", folder, "Analyze the candidate unpacked application folder with the static JavaScript workflow.", "application");
			}
			candidate("dotnet", classified.managed, "PE optional headers declare nonempty CLI directories; CLR execution and metadata validity remain unverified.");
			if (classified.monoDirectories.size > 0) {
				for (const file of classified.managed) {
					const conventions = desktopPathConventions(file.path);
					if (conventions.unityPredefinedAssembly && conventions.unityManagedDirectory !== null && classified.monoDirectories.has(conventions.unityManagedDirectory)) probe("inspect_managed_members", file, "Inventory types, members and user strings of this Unity predefined script assembly; its references and contents are unverified. Start with detail \"summary\" and page rows through inspect_analysis_view.", "application");
				}
			}
			for (const file of classified.managedIl2cppBackup) probe("inspect_managed_members", file, "Inventory types, members and user strings of this predefined script assembly in a Unity IL2CPP backup folder; its correspondence to the shipped native code is unknown. Start with detail \"summary\" and page rows through inspect_analysis_view.", "application");
			const isOwn = (file) => classified.applicationStems.has(`${parentPath(file.path).toLowerCase()}/${stemOf(baseName(file.path)).toLowerCase()}`);
			const defer = (operation, reason, file, rationale) => {
				const key = `${operation}:${reason}`;
				const group = deferred.get(key);
				deferred.set(key, group === undefined ? {
					operation,
					reason,
					count: 1,
					example_file_id: file.file_id,
					rationale
				} : {
					...group,
					count: group.count + 1
				});
			};
			const protobufRuntime = files.some((file) => baseName(file.path).toLowerCase() === "google.protobuf.dll");
			for (const file of [...classified.managed].sort((left, right) => Number(isOwn(right)) - Number(isOwn(left)))) {
				const own = isOwn(file);
				if (!own && RUNTIME_FACADE.test(baseName(file.path))) {
					defer("inspect_managed_artifact", "runtime-facade", file, "Runtime and framework assemblies (System.*, Microsoft.*, mscorlib, netstandard, UnityEngine and similar) shipped beside the application; inspect one only when the question concerns the runtime itself.");
					continue;
				}
				if (!own && SATELLITE_ASSEMBLY.test(baseName(file.path))) {
					defer("inspect_artifact", "satellite-resources", file, "Localized satellite assemblies (*.resources.dll) hold only translated resources; inventory one with inspect_artifact when the question concerns a language's strings.");
					continue;
				}
				probe("inspect_managed_artifact", file, own ? "Inspect the declared managed metadata and references of an assembly this release names as its own (a matching .runtimeconfig.json, .deps.json or .pdb)." : "Inspect the declared managed metadata and references.", own ? "application" : "dependency");
				if (classified.managedResources.has(file)) probe("inspect_artifact", file, "This assembly embeds manifest resources, such as a WPF <Assembly>.g.resources; inventory and extract them, then decode .baml views with inspect_baml.", own ? "application" : "dependency");
				if (protobufRuntime && own) probe("recover_protobuf_descriptors", file, "Google.Protobuf ships with this release; recover the .proto descriptors this assembly's generated Reflection classes embed, as a FileDescriptorSet for decoding captured gRPC or protobuf traffic.", "application");
			}
			for (const { file, namespace } of classified.uniffi) probe("inspect_uniffi_library", file, `This library exports UniFFI scaffolding${namespace === null ? "" : ` for namespace ${namespace}`}; recover its objects, methods, functions and checksums without loading it.`, "application");
			candidate("unity-mono", classified.mono, "Managed assemblies in a Unity Data/Managed layout reference UnityEngine assemblies.");
			for (const file of classified.supportedMetadata) probe("inspect_il2cpp_metadata", file, "Inventory this supported-version metadata candidate; complete validity and native binary correspondence remain unverified.");
			if (classified.metadata.length > 0 && classified.il2cpp.length > 0) {
				candidate("unity-il2cpp", [...classified.metadata, ...classified.il2cpp], "IL2CPP metadata magic and conventionally named native libraries coexist; metadata validity and build correspondence are unverified.", "inferred");
				for (const file of classified.il2cpp) probe("open_binary", file, "Inspect this native IL2CPP candidate; metadata-to-address correspondence remains unknown.");
			}
			candidate("godot", classified.godot, "A standalone or trailer-located Godot pack header was observed; pack contents and encryption are unexamined.");
			for (const file of classified.godot) probe("open_binary", file, "Select this Godot pack carrier with open_binary, then call inspect_artifact to inventory its members, including a pack embedded in an executable's trailer; encrypted packs report their members as unavailable.", "application");
			for (const file of classified.unityfs) probe("open_binary", file, "A UnityFS AssetBundle header was observed; member contents and encryption are unexamined.");
			candidate("gamemaker", classified.gamemaker, "A FORM container begins with a GEN8 chunk; its game resources remain unexamined.");
			candidate("unreal", classified.unreal, "Unreal Content/Paks paths or an IoStore TOC header suggest an Unreal package layout.", "inferred");
			if (candidates.length === 0) {
				const mains = mainExecutables(files);
				candidate("native", mains, "Native executable headers were observed and no recognised managed, engine or Electron runtime; the UI stack is reported by component markers, and the code is unexamined.", "inferred");
				for (const file of mains) {
					const pe = file.facts.some((fact) => fact.kind === "native-image-header" && fact.value.format === "pe");
					if (pe) {
						probe("inspect_pe_imports", file, "List the DLLs and functions this executable imports; they name its UI, graphics and platform dependencies.", "application");
						probe("inspect_pe_resources", file, "Inventory the resource tree this executable declares (types, names, languages, ranges and hashes); payloads other than group icons stay opaque.", "application");
					} else {
						probe("inspect_binary_hardening", file, "Report this executable's hardening and linkage declarations.", "application");
						probe("open_binary", file, "Open this native executable for deeper analysis.", "application");
					}
				}
			}
			for (let i = 0; i < COMPONENT_MARKERS.length; i++) {
				const basis = classified.markerBasis[i];
				if (basis.length === 0) continue;
				const marker = COMPONENT_MARKERS[i];
				const semantic = {
					name: marker.name,
					category: marker.category,
					basis_file_ids: basis.map((file) => file.file_id),
					confidence: "inferred",
					runtime_presence: "unknown"
				};
				components.push({
					component_id: `dsm_${digestCanonicalValue(semantic, "Desktop component marker")}`,
					...semantic
				});
			}
			const ordered = [...probes.values()].sort((left, right) => Number(right.priority === "application") - Number(left.priority === "application"));
			return {
				candidates,
				components,
				next_probes: ordered,
				deferred_probes: [...deferred.values()]
			};
		};
	})))();
}

// dist/artifacts/DesktopFileInspection.js
var retainedTextBytes, RETAINED_FACT_BYTES, RETAINED_RANGE_BYTES, RETAINED_PROBE_BYTES, CLI_RESOURCES_DIRECTORY_OFFSET, retainedFactReferenceBytes, retainedFactsLimit, DesktopProbeLimit, inspectDesktopFile, inspectPeFile, pckHeaderFact, inspectPckTrailer;
function init_DesktopFileInspection() {
	return (init_DesktopFileInspection = __esmMin((() => {
		init_dosMz();
		init_binaryContainer();
		init_peCoffHeader();
		init_godotPckFormat();
		init_GodotPckLocation();
		init_DesktopUniffiExports();
		init_jsonValueByteLength();
		init_jsonStringByteLength();
		init_desktopApplicationProjection();
		init_il2cppMetadataHeaderPrefix();
		init_binaryTarget();
		init_managedMetadataLayout();
		init_managedCliHeaderPrefix();
		init_managedMetadataInventoryRows();
		init_managedReaderFailure();
		init_resources();
		init_machoContainer();
		init_unityfsFormat();
		init_sha256Hex();
		retainedTextBytes = (text) => Math.max(2 * text.length, jsonStringByteLength(text));
		RETAINED_FACT_BYTES = 512;
		RETAINED_RANGE_BYTES = 256;
		RETAINED_PROBE_BYTES = 512;
		CLI_RESOURCES_DIRECTORY_OFFSET = 24;
		retainedFactReferenceBytes = (localPath) => 2 * (RETAINED_PROBE_BYTES + retainedTextBytes(localPath));
		retainedFactsLimit = () => new ArtifactReaderFailure("limit", "Directory facts reached the retained metadata budget", { boundary: "memory" });
		DesktopProbeLimit = class extends ArtifactReaderFailure {
			constructor() {
				super("limit", "Directory probe byte budget exhausted", { boundary: "capacity" });
			}
		};
		inspectDesktopFile = async (file, row, budget, signal, unityManagedDirectory = null) => {
			const size = row.bytes;
			if (size === null) throw new ArtifactReaderFailure("limit", "File extent exceeds exact host offsets", { boundary: "file-size" });
			const read = async (offset, bytes) => {
				abortIfNeeded(signal);
				if (!Number.isSafeInteger(offset) || offset < 0 || !Number.isSafeInteger(bytes) || bytes < 0 || offset > size || bytes > size - offset) throw truncatedArtifact("file", "Declared byte range lies outside the file", Number.isSafeInteger(offset) && offset >= 0 ? { offset } : {});
				if (bytes > budget.maximum - budget.bytes) throw new DesktopProbeLimit();
				if (RETAINED_RANGE_BYTES > budget.maximumRetainedBytes - budget.retainedBytes) throw retainedFactsLimit();
				budget.retainedBytes += RETAINED_RANGE_BYTES;
				const result = Buffer.alloc(bytes);
				let consumed = 0;
				while (consumed < bytes) {
					abortIfNeeded(signal);
					const part = await file.read(result, consumed, bytes - consumed, offset + consumed);
					budget.bytes += part.bytesRead;
					if (part.bytesRead === 0) throw new ArtifactReaderFailure("integrity", "File ended before its observed extent", { integrityCheck: "read-coverage" });
					consumed += part.bytesRead;
				}
				abortIfNeeded(signal);
				row.ranges.push({
					offset,
					bytes,
					sha256: sha256Hex(result)
				});
				return result;
			};
			const fact = (observation) => {
				const remaining = budget.maximumRetainedBytes - budget.retainedBytes;
				const fixed = 512 + retainedFactReferenceBytes(row.local_path);
				const reservation = fixed + jsonValueByteLength(observation.value, (remaining - fixed) / 12) * 12;
				if (reservation > remaining) throw retainedFactsLimit();
				budget.retainedBytes += reservation;
				row.facts.push(observation);
			};
			const prefix = await read(0, Math.min(size, 64));
			const metadataPrefix = observeIl2cppMetadataHeaderPrefix(prefix);
			if (metadataPrefix.kind === "il2cpp") fact({
				kind: "il2cpp-metadata-header",
				offset: 0,
				value: {
					magic: "0xfab11baf",
					raw_version: metadataPrefix.rawVersion
				}
			});
			if (prefix.length >= 20 && hasGodotPckHeader(prefix)) fact(pckHeaderFact(prefix, 0, "standalone"));
			if (hasUnityFsHeader(prefix)) {
				let unityfsHeader = readUnityFsHeaderFacts(prefix);
				const headerPrefixBytes = Math.min(size, UNITYFS_HEADER_PREFIX_BYTES);
				if (unityfsHeader === undefined && prefix.length < headerPrefixBytes) unityfsHeader = readUnityFsHeaderFacts(Buffer.concat([prefix, await read(prefix.length, headerPrefixBytes - prefix.length)]));
				if (unityfsHeader !== undefined) fact({
					kind: "unityfs-header",
					offset: 0,
					value: {
						format_version: unityfsHeader.formatVersion,
						engine_version: unityfsHeader.engineVersion,
						flags: unityfsHeader.flags,
						declared_size: unityfsHeader.declaredSize <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(unityfsHeader.declaredSize) : null
					}
				});
			}
			if (prefix.length >= 16 && prefix.toString("latin1", 0, 4) === "FORM" && prefix.toString("latin1", 8, 12) === "GEN8") {
				const form = new BinaryReader(prefix, true, "gamemaker-form");
				const containerBytes = form.u32(4);
				const chunkBytes = form.u32(12);
				if (containerBytes >= 8 && containerBytes <= size - 8 && chunkBytes <= containerBytes - 8) fact({
					kind: "gamemaker-form-header",
					offset: 0,
					value: {
						container: "FORM",
						first_chunk: "GEN8"
					}
				});
			}
			if (prefix.length >= 16 && prefix.toString("latin1", 0, 16) === "-==--==--==--==-") fact({
				kind: "unreal-container-convention",
				offset: 0,
				value: { format: "IoStore TOC" }
			});
			const elf = hasElfMagic(prefix);
			const native = elf || prefix.length >= 4 && hasMachoMagic(prefix);
			if (native) fact({
				kind: "native-image-header",
				offset: 0,
				value: {
					format: elf ? "elf" : "mach-o",
					signature: prefix.subarray(0, 4).toString("hex")
				}
			});
			const observe = async (operation) => {
				try {
					await operation();
				} catch (cause) {
					if (!(cause instanceof ArtifactReaderFailure) || cause.parseFailure === undefined && cause.reason !== "limit") throw cause;
					if (!row.issues.includes(cause.message)) row.issues.push(cause.message);
				}
			};
			const mz = hasDosMzMagic(prefix);
			if (prefix.length === 64 && mz) await observe(() => inspectPeFile(prefix, size, row, read, fact, unityManagedDirectory, signal));
			if ((native || mz) && size >= 12) await observe(() => inspectPckTrailer(size, read, fact));
		};
		inspectPeFile = async (prefix, size, row, read, fact, unityManagedDirectory, signal) => {
			const observed = observeMzWindowsHeader(prefix, size);
			if (observed.state === "candidate") {
				row.issues.push("MZ Windows new-header candidate is unresolved");
				return;
			}
			if (observed.state !== "signature-needed" && observed.state !== "declared") return;
			const peOffset = observed.offset;
			const coff = await read(peOffset, Math.min(24, size - peOffset));
			const confirmed = observeMzWindowsHeader(prefix, size, {
				offset: peOffset,
				bytes: coff
			});
			if (confirmed.state === "candidate") row.issues.push("MZ Windows new-header candidate is unresolved");
			if (confirmed.state !== "declared" || confirmed.signature !== "PE") return;
			const header = readPeCoffHeader(coff.subarray(4));
			if (!header.ok) {
				row.issues.push(header.error.message);
				return;
			}
			const optionalSize = header.value.optionalHeaderSize;
			if (optionalSize > 4096) throw malformedArtifact("pe", "PE optional header exceeds the supported format bound", {
				offset: peOffset + 24,
				field: "optional-header"
			});
			const optional = await read(peOffset + 24, optionalSize);
			const parsed = parsePeRecordFacts(Buffer.concat([coff, optional]), undefined);
			if (!parsed.ok) {
				row.issues.push(parsed.error);
				return;
			}
			if (parsed.value.metadata.format !== "pe") return;
			fact({
				kind: "native-image-header",
				offset: peOffset,
				value: {
					format: "pe",
					machine: header.value.machine
				}
			});
			const sectionCount = header.value.sectionCount;
			let sectionTable;
			const mapped = async (rva, bytes) => peRvaToFileOffset(rva, sectionTable ??= await read(peOffset + 24 + optionalSize, sectionCount * 40), sectionCount, parsed.value.optionalHeader.sizeOfHeaders, bytes);
			if (!parsed.value.metadata.managed) {
				const exports = parsed.value.optionalHeader.dataDirectories[0];
				if (exports === undefined || exports.address === 0) return;
				const exportOffset = await mapped(exports.address, 40);
				if (exportOffset === undefined) return;
				const uniffi = await findUniffiExportConvention(read, size, row.path, async () => {
					await setImmediate();
					abortIfNeeded(signal);
				});
				if (uniffi !== null) fact({
					kind: "uniffi-export-convention",
					offset: exportOffset,
					value: { namespace: uniffi.namespace }
				});
				return;
			}
			const cliDirectory = parsed.value.optionalHeader.dataDirectories[14];
			if (cliDirectory === undefined) return;
			const { address: cliRva, size: cliSize } = cliDirectory;
			fact({
				kind: "pe-cli-directory",
				offset: peOffset + 24 + cliDirectory.offset,
				value: {
					rva: cliRva,
					bytes: cliSize
				}
			});
			const resourcesAt = cliSize >= 72 ? await mapped(cliRva + CLI_RESOURCES_DIRECTORY_OFFSET, 8) : undefined;
			if (resourcesAt !== undefined) {
				const directory = new BinaryReader(await read(resourcesAt, 8), true, MANAGED_PE_CLI_FORMAT);
				if (directory.u32(4) > 0) fact({
					kind: "pe-cli-resources",
					offset: resourcesAt,
					value: {
						rva: directory.u32(0),
						bytes: directory.u32(4)
					}
				});
			}
			if (unityManagedDirectory === null) return;
			const cliOffset = await mapped(cliRva, 16);
			if (cliOffset === undefined || cliSize < 72) throw malformedArtifact(MANAGED_PE_CLI_FORMAT, "CLI metadata directory cannot be mapped", { field: "cli-directory" });
			const cli = readManagedCliHeaderPrefix(await read(cliOffset, 16));
			if (!cli.ok || cli.value.headerSize < 72) throw malformedArtifact(MANAGED_PE_CLI_FORMAT, "CLI header declares a truncated runtime header", {
				offset: cliOffset,
				field: "cli-header"
			});
			const metadataBytes = cli.value.metadata.size;
			const metadataOffset = await mapped(cli.value.metadata.rva, metadataBytes);
			if (metadataOffset === undefined) throw malformedArtifact(MANAGED_PE_CLI_FORMAT, "CLI metadata range cannot be mapped", { field: "metadata-directory" });
			const bytes = await read(metadataOffset, metadataBytes);
			try {
				const layout = readManagedMetadataLayout(bytes, 0, bytes.length);
				const refs = layout.table(35);
				for (let index = 1; index <= (refs?.rowCount ?? 0); index++) {
					if ((index - 1) % 256 === 0) {
						await setImmediate();
						abortIfNeeded(signal);
					}
					const reference = readAssemblyReferenceName(bytes, layout, index);
					if (reference.name !== "UnityEngine" && !reference.name.startsWith("UnityEngine.")) continue;
					fact({
						kind: "unity-assembly-reference",
						offset: metadataOffset + reference.row_offset,
						value: {
							name: reference.name,
							token: reference.token,
							managed_directory: unityManagedDirectory
						}
					});
					return;
				}
			} catch (cause) {
				if (!(cause instanceof ManagedReaderFailure)) throw cause;
				const failure = managedIssueTargetFailure(cause.issue);
				if (failure === undefined) throw new ArtifactReaderFailure("limit", cause.message, {
					cause,
					boundary: "memory"
				});
				throw artifactFormatFailure(failure, { cause });
			}
		};
		pckHeaderFact = (bytes, offset, placement) => {
			const header = readGodotPckHeaderFacts(bytes);
			return {
				kind: "godot-pck-header",
				offset,
				value: {
					pack_version: header.formatVersion,
					engine_version: [
						header.engineMajor,
						header.engineMinor,
						header.enginePatch
					],
					placement
				}
			};
		};
		inspectPckTrailer = async (size, read, fact) => {
			const observation = await observeEmbeddedGodotPck(size, 20, read);
			if (observation.state === "invalid-extent") throw malformedArtifact("godot-pck", "Embedded PCK trailer declares an invalid pack extent", { field: "trailer" });
			if (observation.state === "header-mismatch") throw malformedArtifact("godot-pck", "Embedded PCK trailer does not locate a pack header", { field: "trailer" });
			if (observation.state === "located") fact(pckHeaderFact(observation.header, observation.start, "embedded-trailer"));
		};
	})))();
}

// dist/artifacts/DesktopApplicationReader.js
var RETAINED_METADATA_BYTES, RETAINED_ROW_BYTES, RETAINED_OMISSION_BYTES, RETAINED_ISSUE_BYTES, DesktopRepresentationLimit, DesktopApplicationReader, selectedRootFailure, scanDirectory, fileRow, pathConventions, probeSelected;
function init_DesktopApplicationReader() {
	return (init_DesktopApplicationReader = __esmMin((() => {
		init_nativeConvention();
		init_resources();
		init_ArtifactTraversalObservation();
		init_DesktopFileInspection();
		init_desktopApplicationProjection();
		init_canonicalDigest();
		init_result();
		init_desktopApplicationEvidence();
		init_investigationProviders();
		init_analysisErrorCore();
		init_configurationErrors();
		RETAINED_METADATA_BYTES = 32 * 1024 * 1024;
		RETAINED_ROW_BYTES = 1024;
		RETAINED_OMISSION_BYTES = 512;
		RETAINED_ISSUE_BYTES = 64;
		DesktopRepresentationLimit = class extends ArtifactReaderFailure {
			constructor() {
				super("limit", "Directory metadata reached the 32 MiB representation budget; remaining entry and omission facts are unavailable.", { boundary: "memory" });
			}
		};
		DesktopApplicationReader = class {
			directoryReaderFor;
			#resources = new ArtifactResourceScope();
			#running = false;
			constructor(directoryReaderFor = (path) => new DirectoryArtifactReader(path)) {
				this.directoryReaderFor = directoryReaderFor;
			}
			async inspect(input, options) {
				if (this.#running) return err(new AnalysisResourceConstraintError("inspect_desktop_application", "capacity", "This artifact reader already owns a directory inspection", { max_concurrent_inspections: 1 }, {
					retryable: true,
					measuredExhaustion: true,
					remediationAction: "Wait for this directory inspection to finish before submitting another."
				}));
				this.#running = true;
				try {
					return ok(await this.#resources.run(() => this.#inspect(input, options?.signal)));
				} catch (cause) {
					const error = translateArtifactFailure("inspect_desktop_application", input.path, cause);
					return err(error);
				} finally {
					this.#running = false;
				}
			}
			close() {
				return this.#resources.close();
			}
			async #inspect(input, signal) {
				if (!isAbsolute(input.path)) throw new ArtifactReaderFailure("path", "Expected an absolute directory path");
				const reader = this.directoryReaderFor(input.path);
				const owner = {
					kind: "reader",
					resource: input.path,
					reader
				};
				let outcome;
				let report;
				try {
					const scanned = await scanDirectory(reader, input, signal);
					report = scanned.report;
					outcome = scanned.failure === undefined ? {
						kind: "completed",
						value: report
					} : {
						kind: "failed",
						cause: scanned.failure.cause
					};
				} catch (cause) {
					outcome = {
						kind: "failed",
						cause
					};
				}
				const closed = await this.#resources.release(owner);
				const partial = report === undefined || closed.kind !== "failed" && outcome.kind !== "failed" && signal?.aborted !== true ? undefined : createDesktopApplicationEvidence(input, report, ARTIFACT_GRAPH_PROVIDER);
				if (closed.kind === "failed") throw this.#resources.cleanupFailure(outcome, [closed], partial);
				if (outcome.kind === "failed") {
					const cause = outcome.cause;
					if (cause instanceof DirectoryArtifactRootFailure) throw selectedRootFailure(input.path, cause, partial);
					if (!(cause instanceof ArtifactReaderFailure) || partial === undefined) throw cause;
					throw new ArtifactReaderFailure(cause.reason, cause.message, {
						cause,
						cancellation: cause.cancellation,
						cleanup: cause.cleanup,
						cleanupLeases: cause.cleanupLeases,
						partialObservation: partial,
						...cause.primaryFacts()
					}, cause.details);
				}
				if (signal?.aborted) throw new ArtifactReaderFailure("cancelled", "Directory inspection cancelled during final cleanup", {
					cause: signal.reason,
					partialObservation: partial
				});
				return outcome.value;
			}
		};
		selectedRootFailure = (path, failure, partialObservation) => failure.reason === "path" ? new AnalysisTargetFailureError("inspect_desktop_application", path, {
			kind: "selection",
			format: "desktop-application",
			detail: `${failure.message}. Select the application's local installation directory, such as a macOS .app bundle or the directory containing its executable.`
		}, {
			cause: failure,
			partialObservation
		}) : new BinaryTargetError(path, failure.message, {
			cause: failure.cause,
			partialObservation
		});
		scanDirectory = async (reader, input, signal) => {
			const admittedRoot = await reader.rootObservation();
			const root = {
				canonical_path: admittedRoot.canonicalPath,
				identity: {
					device: admittedRoot.identity.dev.toString(),
					inode: admittedRoot.identity.ino.toString()
				}
			};
			const namespaceId = `dsr_${digestCanonicalValue(root, "Admitted desktop directory namespace")}`;
			const files = [];
			const omissions = [];
			const unityWitnessRoots = new Set();
			const rootName = basename(root.canonical_path);
			const budget = {
				bytes: 0,
				maximum: input.max_probe_bytes,
				retainedBytes: RETAINED_ROW_BYTES + retainedTextBytes(input.path) + retainedTextBytes(root.canonical_path),
				maximumRetainedBytes: RETAINED_METADATA_BYTES
			};
			const fits = (bytes) => {
				if (bytes > budget.maximumRetainedBytes - budget.retainedBytes) return false;
				budget.retainedBytes += bytes;
				return true;
			};
			const reserve = (bytes) => {
				if (!fits(bytes)) throw new DesktopRepresentationLimit();
			};
			let entries = 0;
			let probed = 0;
			let symlinks = 0;
			let special = 0;
			let partial = false;
			let failure;
			const limitations = [
				"Runtime candidates and component markers do not establish loaded code, execution, or build correspondence.",
				"The directory SHA-256 commits only to retained paths, omission kinds, available filesystem metadata and read-range digests, not to every file's contents. Unread bytes are unknown.",
				"Special-entry payloads are not read. Their paths and kinds are retained; other special-entry metadata is unavailable in this report.",
				"Child symlinks are not followed. Executable section-embedded PCKs without a trailer and encrypted contents remain unexamined.",
				"This is a sequence of stable entry observations, not an atomic snapshot of the entire directory.",
				"Unity reference decoding stops after a witness in each Data/Managed directory; other assemblies' references are unexamined. Header facts remain per-file."
			];
			try {
				for await (const entry of declaredArtifactEntries(reader, signal, {
					maximumEntries: input.max_entries,
					onOmission: (omission) => {
						if (omission.kind !== "directory-descendants") {
							special++;
							entries++;
						}
						partial = true;
						reserve(RETAINED_OMISSION_BYTES + retainedTextBytes(omission.path));
						const semantic = {
							root_namespace_id: namespaceId,
							path: omission.path,
							kind: omission.kind
						};
						omissions.push({
							omission_id: `dso_${digestCanonicalValue(semantic, "Desktop traversal omission")}`,
							path: omission.path,
							kind: omission.kind
						});
					},
					onCoverage: (coverage) => {
						if (coverage.examinedEntries !== undefined) entries = coverage.examinedEntries;
						if (coverage.status !== "complete") partial = true;
						limitations.push(...coverage.limitations);
					}
				})) {
					entries++;
					abortIfNeeded(signal);
					const conventions = entry.kind === "file" ? pathConventions(entry.path, rootName) : undefined;
					reserve(RETAINED_ROW_BYTES + retainedTextBytes(entry.path) + retainedTextBytes(entry.adapterKey) + (conventions?.facts.length ?? 0) * (512 + retainedTextBytes(entry.path) + retainedFactReferenceBytes(entry.adapterKey)));
					const row = fileRow(entry, namespaceId);
					files.push(row);
					if (entry.kind === "symlink") {
						symlinks++;
						continue;
					}
					if (conventions === undefined) continue;
					row.facts.push(...conventions.facts);
					const managedRoot = conventions.unityManagedDirectory;
					if (!probeSelected(entry)) continue;
					if (budget.bytes >= budget.maximum) {
						row.read_status = "unavailable";
						row.issues.push("Probe byte budget exhausted; bytes were not inspected.");
						partial = true;
						continue;
					}
					probed++;
					try {
						await reader.inspectFile(entry, (file) => inspectDesktopFile(file, row, budget, signal, managedRoot !== null && !unityWitnessRoots.has(managedRoot) ? managedRoot : null), signal);
						row.read_status = row.issues.length === 0 ? "examined" : "partial";
						if (managedRoot !== null && row.facts.some((fact) => fact.kind === "unity-assembly-reference")) unityWitnessRoots.add(managedRoot);
						if (row.issues.length > 0) partial = true;
					} catch (cause) {
						if (!(cause instanceof ArtifactReaderFailure)) throw cause;
						const probeIssueCount = row.issues.length;
						row.read_status = "unavailable";
						const issueRetained = fits(RETAINED_ISSUE_BYTES + retainedTextBytes(cause.message));
						if (issueRetained) row.issues.push(cause.message);
						partial = true;
						const completedRead = artifactFileCompletion(cause) !== undefined;
						if (completedRead) row.read_status = probeIssueCount === 0 ? "examined" : "partial";
						if (!completedRead && (cause.reason === "integrity" || cause.reason === "io" || cause.reason === "cancelled")) {
							row.facts = row.facts.filter((fact) => fact.offset === null);
							row.ranges = [];
						}
						if (cause.cleanup !== undefined || cause.reason === "cancelled") throw cause;
						if (!issueRetained) throw new DesktopRepresentationLimit();
					}
				}
			} catch (cause) {
				partial = true;
				if (cause instanceof DirectoryArtifactTraversalLimit) {
					entries = cause.examinedEntries;
					limitations.push("Directory traversal reached max_entries; unvisited paths and candidate families remain unknown.");
				} else if (cause instanceof DesktopRepresentationLimit) {
					limitations.push(cause.message);
				} else {
					failure = { cause };
					limitations.push("Inspection was interrupted; only preceding stable entry observations are retained.");
				}
			}
			files.sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
			omissions.sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : a.kind < b.kind ? -1 : a.kind > b.kind ? 1 : 0);
			const coverage = {
				status: partial ? "partial" : "complete-within-scan",
				entries_examined: entries,
				files_probed: probed,
				bytes_read: budget.bytes,
				symlinks_not_followed: symlinks,
				special_entries_omitted: special,
				limits: {
					max_entries: input.max_entries,
					max_probe_bytes: input.max_probe_bytes
				}
			};
			const snapshot = digestCanonicalValue({
				root_namespace_id: namespaceId,
				files: files.map(({ file_id, bytes, ranges }) => ({
					file_id,
					bytes,
					ranges
				})),
				omissions: omissions.map(({ omission_id }) => omission_id)
			}, "Examined desktop directory facts");
			const report = {
				root: {
					path: input.path,
					...root,
					namespace_id: namespaceId,
					snapshot_sha256: snapshot,
					identity_scope: "examined-metadata-and-read-ranges"
				},
				files,
				omissions,
				...projectDesktopApplication(files),
				coverage,
				limitations
			};
			return {
				report,
				...failure === undefined ? {} : { failure }
			};
		};
		fileRow = (entry, rootNamespaceId) => {
			const source = entry.sourceIdentity;
			const identity = source === undefined ? null : {
				device: source.device.toString(),
				inode: source.inode.toString(),
				size: source.size.toString(),
				mode: source.mode.toString(),
				mtime_ns: source.mtimeNs.toString(),
				ctime_ns: source.ctimeNs.toString()
			};
			const semantic = {
				root_namespace_id: rootNamespaceId,
				path: entry.path,
				kind: entry.kind,
				identity
			};
			return {
				file_id: `dsf_${digestCanonicalValue(semantic, "Desktop directory entry")}`,
				path: entry.path,
				local_path: entry.adapterKey,
				kind: entry.kind,
				bytes: entry.declaredSize,
				identity,
				read_status: "not-selected",
				ranges: [],
				facts: [],
				issues: []
			};
		};
		pathConventions = (path, rootName) => {
			const conventions = desktopPathConventions(path, rootName);
			const facts = [];
			if (conventions.unityIl2cppBackupAssembly && conventions.unityIl2cppBackupDirectory !== null) facts.push({
				kind: "unity-il2cpp-backup-convention",
				offset: null,
				value: { backup_directory: conventions.unityIl2cppBackupDirectory }
			});
			if (conventions.electronApplication !== null) facts.push({
				kind: conventions.electronApplication.layout === "asar" ? "electron-asar-convention" : "electron-app-directory-convention",
				offset: null,
				value: path
			});
			if (conventions.unrealContainer) facts.push({
				kind: "unreal-container-convention",
				offset: null,
				value: path
			});
			if (conventions.il2cppLibrary) facts.push({
				kind: "il2cpp-library-convention",
				offset: null,
				value: path
			});
			return {
				facts,
				unityManagedDirectory: conventions.unityManagedDirectory
			};
		};
		probeSelected = (entry) => entry.executable || /(?:\.(?:exe|dll|so|dylib|pck|utoc|bundle|ab|unity3d)|(?:^|\/)(?:global-metadata\.dat|data\.win|game\.(?:unx|ios))|(?:^|\/)Contents\/MacOS\/[^/]+|^(?:usr\/)?bin\/[^/.]+|^[^/.]+)$/iu.test(entry.path);
	})))();
}

// dist/composition/desktop.js
var createDesktopApplicationService;
function init_desktop() {
	return (init_desktop = __esmMin((() => {
		init_DesktopApplicationService();
		init_DesktopApplicationReader();
		createDesktopApplicationService = () => new DesktopApplicationService(new DesktopApplicationReader());
	})))();
}

export { createDesktopApplicationService, init_desktop };
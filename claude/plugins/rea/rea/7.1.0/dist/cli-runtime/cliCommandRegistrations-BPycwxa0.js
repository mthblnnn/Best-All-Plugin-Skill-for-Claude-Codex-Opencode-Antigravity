import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { TOOL_FAMILY_IDS, init_toolFamilyIds } from "./toolFamilyIds-CxtIZETV.js";

// dist/cli/cliCommandRegistration.js
var plain, cliRegistrar, cliRegistrarWithEnvironment, withAnalysis;
function init_cliCommandRegistration() {
	return (init_cliCommandRegistration = __esmMin((() => {
		plain = (load, register) => ({
			analysis: false,
			load,
			register
		});
		cliRegistrar = (load, name) => plain(load, (module, context) => module[name](context.cli, context.logger));
		cliRegistrarWithEnvironment = (load, name) => plain(load, (module, context) => module[name](context.cli, context.logger, context.environment));
		withAnalysis = (load, register) => ({
			analysis: true,
			load,
			register
		});
	})))();
}

// dist/cli/cliCommandRegistrations.js
var CLI_COMMAND_REGISTRATIONS, CLI_FAMILY_REGISTRATIONS, CLI_REGISTRATION_ORDER;
function init_cliCommandRegistrations() {
	return (init_cliCommandRegistrations = __esmMin((() => {
		init_toolFamilyIds();
		init_cliCommandRegistration();
		CLI_COMMAND_REGISTRATIONS = {
			setup: plain(() => import("./setupCommands-DXlSTrNw.js").then((n) => (n.init_setupCommands(), n.setupCommands_exports)), (module, context) => module.registerSetupCommands(context.cli, context.logger, context.environment, context.savedDefaults)),
			coreAnalysis: withAnalysis(() => import("./coreAnalysisCommands-BmVUBtQu.js").then((n) => (n.init_coreAnalysisCommands(), n.coreAnalysisCommands_exports)), (module, context) => module.registerCoreAnalysisCommands(context.cli, context.logger, context.analysis.runDirectAnalysis, context.environment, context.javascriptAnalysis)),
			reverseEngineering: cliRegistrarWithEnvironment(() => import("./reverseEngineeringCommands-CUzs35Nx.js").then((n) => (n.init_reverseEngineeringCommands(), n.reverseEngineeringCommands_exports)), "registerReverseEngineeringCommands"),
			cutter: cliRegistrarWithEnvironment(() => import("./cutterCommands-Duk44A3m.js").then((n) => (n.init_cutterCommands(), n.cutterCommands_exports)), "registerCutterCommands"),
			userConfig: cliRegistrarWithEnvironment(() => import("./userConfigCommands-DzzN8a8W.js").then((n) => (n.init_userConfigCommands(), n.userConfigCommands_exports)), "registerUserConfigCommands"),
			utility: withAnalysis(() => import("./utilityCommands-CiE0FY7P.js").then((n) => (n.init_utilityCommands(), n.utilityCommands_exports)), (module, context) => module.registerUtilityCommands(context.cli, context.logger, context.environment, context.analysis)),
			binaryDiagnostics: cliRegistrarWithEnvironment(() => import("./binaryDiagnosticsCommands--tQzqczZ.js").then((n) => (n.init_binaryDiagnosticsCommands(), n.binaryDiagnosticsCommands_exports)), "registerBinaryDiagnosticsCommands"),
			wasm: cliRegistrarWithEnvironment(() => import("./wasmCommands-Dqlu0UB3.js").then((n) => (n.init_wasmCommands(), n.wasmCommands_exports)), "registerWasmCommands"),
			apkSignature: cliRegistrarWithEnvironment(() => import("./apkSignatureCommands-eNoPqNgI.js").then((n) => (n.init_apkSignatureCommands(), n.apkSignatureCommands_exports)), "registerApkSignatureCommands"),
			capture: cliRegistrarWithEnvironment(() => import("./captureCommands-BBkLblBN.js").then((n) => (n.init_captureCommands(), n.captureCommands_exports)), "registerCaptureCommands"),
			signal: cliRegistrarWithEnvironment(() => import("./signalCommands-DsgYA-Ph.js").then((n) => (n.init_signalCommands(), n.signalCommands_exports)), "registerSignalCommands"),
			evm: cliRegistrarWithEnvironment(() => import("./evmCommands-B2ffZT3k.js").then((n) => (n.init_evmCommands(), n.evmCommands_exports)), "registerEvmCommands"),
			desktopApplication: cliRegistrar(() => import("./desktopApplicationCommands-DsD52BxY.js").then((n) => (n.init_desktopApplicationCommands(), n.desktopApplicationCommands_exports)), "registerDesktopApplicationCommands"),
			releaseExposure: cliRegistrarWithEnvironment(() => import("./releaseExposureCommands-Dos0yZex.js").then((n) => (n.init_releaseExposureCommands(), n.releaseExposureCommands_exports)), "registerReleaseExposureCommands"),
			go: cliRegistrar(() => import("./goCommands-BR0boo7n.js").then((n) => (n.init_goCommands(), n.goCommands_exports)), "registerGoCommands"),
			labview: cliRegistrar(() => import("./labviewCommands-trC39URG.js").then((n) => (n.init_labviewCommands(), n.labviewCommands_exports)), "registerLabviewCommands"),
			il2cpp: cliRegistrar(() => import("./il2cppCommands-CHHZFlvN.js").then((n) => (n.init_il2cppCommands(), n.il2cppCommands_exports)), "registerIl2cppCommands"),
			model: cliRegistrar(() => import("./modelCommands-70Y3u-Tg.js").then((n) => (n.init_modelCommands(), n.modelCommands_exports)), "registerModelCommands"),
			gpu: cliRegistrar(() => import("./gpuCommands-Bp5Sgfjt.js").then((n) => (n.init_gpuCommands(), n.gpuCommands_exports)), "registerGpuCommands"),
			rust: cliRegistrar(() => import("./rustCommands-CtjW3K2P.js").then((n) => (n.init_rustCommands(), n.rustCommands_exports)), "registerRustCommands"),
			pythonPyc: cliRegistrar(() => import("./pythonPycCommands-BgIyw9TF.js").then((n) => (n.init_pythonPycCommands(), n.pythonPycCommands_exports)), "registerPythonPycCommands"),
			baml: cliRegistrar(() => import("./bamlCommands-Bb2TFvKj.js").then((n) => (n.init_bamlCommands(), n.bamlCommands_exports)), "registerBamlCommands"),
			protobufDescriptors: cliRegistrar(() => import("./protobufDescriptorCommands-Br8IKDSm.js").then((n) => (n.init_protobufDescriptorCommands(), n.protobufDescriptorCommands_exports)), "registerProtobufDescriptorCommands"),
			managedFeatureInventory: cliRegistrar(() => import("./managedFeatureInventoryCommands-BbLIjjGF.js").then((n) => (n.init_managedFeatureInventoryCommands(), n.managedFeatureInventoryCommands_exports)), "registerManagedFeatureInventoryCommands"),
			debPackage: cliRegistrar(() => import("./debPackageCommands-pU3d8lWK.js").then((n) => (n.init_debPackageCommands(), n.debPackageCommands_exports)), "registerDebPackageCommands"),
			nugetNupkg: cliRegistrar(() => import("./nugetNupkgCommands-6QQk3PZf.js").then((n) => (n.init_nugetNupkgCommands(), n.nugetNupkgCommands_exports)), "registerNugetNupkgCommands"),
			vsixPackage: cliRegistrar(() => import("./vsixPackageCommands-DTmrLyxn.js").then((n) => (n.init_vsixPackageCommands(), n.vsixPackageCommands_exports)), "registerVsixPackageCommands"),
			ociImageLayout: cliRegistrar(() => import("./ociImageLayoutCommands-D20Da8e1.js").then((n) => (n.init_ociImageLayoutCommands(), n.ociImageLayoutCommands_exports)), "registerOciImageLayoutCommands"),
			yara: cliRegistrarWithEnvironment(() => import("./yaraCommands-DX0Vcjsb.js").then((n) => (n.init_yaraCommands(), n.yaraCommands_exports)), "registerYaraCommands"),
			erlang: cliRegistrar(() => import("./erlangCommands-CBHWzuTe.js").then((n) => (n.init_erlangCommands(), n.erlangCommands_exports)), "registerErlangCommands"),
			v8CodeCache: cliRegistrar(() => import("./v8CodeCacheCommands-C3GBRvQo.js").then((n) => (n.init_v8CodeCacheCommands(), n.v8CodeCacheCommands_exports)), "registerV8CodeCacheCommands"),
			mavenGradleMetadata: cliRegistrar(() => import("./mavenGradleMetadataCommands-DWWlEjGO.js").then((n) => (n.init_mavenGradleMetadataCommands(), n.mavenGradleMetadataCommands_exports)), "registerMavenGradleMetadataCommands"),
			sqlite: cliRegistrarWithEnvironment(() => import("./sqliteCommands-bVvsZ7qu.js").then((n) => (n.init_sqliteCommands(), n.sqliteCommands_exports)), "registerSqliteCommands"),
			artifact: withAnalysis(() => import("./artifactCommands-r4oQK8FD.js").then((n) => (n.init_artifactCommands(), n.artifactCommands_exports)), (module, context) => module.registerArtifactCommands(context.cli, context.logger, context.analysis.runProviderAnalysis, context.environment)),
			managed: withAnalysis(() => import("./managedCommands-eMyTBjQw.js").then((n) => (n.init_managedCommands(), n.managedCommands_exports)), (module, context) => module.registerManagedCommands(context.cli, context.logger, context.analysis)),
			firmware: cliRegistrarWithEnvironment(() => import("./firmwareCommands-B3gzax8d.js").then((n) => (n.init_firmwareCommands(), n.firmwareCommands_exports)), "registerFirmwareCommands"),
			uefi: cliRegistrar(() => import("./uefiCommands-CHsGDCKp.js").then((n) => (n.init_uefiCommands(), n.uefiCommands_exports)), "registerUefiCommands"),
			android: cliRegistrarWithEnvironment(() => import("./androidCommands-Db5OlAQa.js").then((n) => (n.init_androidCommands(), n.androidCommands_exports)), "registerAndroidCommands"),
			pcap: cliRegistrarWithEnvironment(() => import("./pcapCommands-BTOc5VPP.js").then((n) => (n.init_pcapCommands(), n.pcapCommands_exports)), "registerPcapCommands"),
			flutter: cliRegistrarWithEnvironment(() => import("./flutterCommands-DwPJoJ2j.js").then((n) => (n.init_flutterCommands(), n.flutterCommands_exports)), "registerFlutterCommands"),
			frida: plain(() => import("./fridaCommands-CBXPP8yT.js").then((n) => (n.init_fridaCommands(), n.fridaCommands_exports)), (module, context) => module.registerFridaCommands(context.cli, context.logger, context.fridaInstrumentation)),
			apktool: cliRegistrarWithEnvironment(() => import("./apktoolCommands-DDpZD874.js").then((n) => (n.init_apktoolCommands(), n.apktoolCommands_exports)), "registerApktoolCommands"),
			jeb: cliRegistrarWithEnvironment(() => import("./jebCommands-Bl23r1Bv.js").then((n) => (n.init_jebCommands(), n.jebCommands_exports)), "registerJebCommands"),
			adb: cliRegistrarWithEnvironment(() => import("./adbCommands-Bz1fTRUW.js").then((n) => (n.init_adbCommands(), n.adbCommands_exports)), "registerAdbCommands"),
			browser: cliRegistrarWithEnvironment(() => import("./browserCommands-DLE9H7kg.js").then((n) => (n.init_browserCommands(), n.browserCommands_exports)), "registerBrowserCommands"),
			webRuntime: cliRegistrar(() => import("./webRuntimeCommands-CMAnSHMV.js").then((n) => (n.init_webRuntimeCommands(), n.webRuntimeCommands_exports)), "registerWebRuntimeCommands"),
			webNetworkCapture: cliRegistrarWithEnvironment(() => import("./webNetworkCaptureCommands-NSUd3dSK.js").then((n) => (n.init_webNetworkCaptureCommands(), n.webNetworkCaptureCommands_exports)), "registerWebNetworkCaptureCommands"),
			advancedBrowser: cliRegistrar(() => import("./browserAdvancedCommands-Br9K5r9x.js").then((n) => (n.init_browserAdvancedCommands(), n.browserAdvancedCommands_exports)), "registerAdvancedBrowserCommands"),
			browserScenario: cliRegistrarWithEnvironment(() => import("./browserScenarioCommands-p8TdPDAv.js").then((n) => (n.init_browserScenarioCommands(), n.browserScenarioCommands_exports)), "registerBrowserScenarioCommands"),
			electron: cliRegistrarWithEnvironment(() => import("./electronCommands-ABWJyMO7.js").then((n) => (n.init_electronCommands(), n.electronCommands_exports)), "registerElectronCommands"),
			javaScriptApplication: plain(() => import("./javascriptApplicationAnalysis-cM0XVd-h.js").then((n) => (n.init_javascriptApplicationAnalysis(), n.javascriptApplicationAnalysis_exports)), (module, context) => module.registerJavaScriptApplicationCommand(context.cli, context.logger, context.environment, context.javascriptAnalysis)),
			javaScriptRuntimeReconciliation: cliRegistrar(() => import("./electronCommands-ABWJyMO7.js").then((n) => (n.init_electronCommands(), n.electronCommands_exports)), "registerJavaScriptRuntimeReconciliationCommand"),
			javaScriptRuntimeObservation: cliRegistrarWithEnvironment(() => import("./javascriptRuntimeCommands-me_ilpEf.js").then((n) => (n.init_javascriptRuntimeCommands(), n.javascriptRuntimeCommands_exports)), "registerJavaScriptRuntimeObservationCommands"),
			guidance: cliRegistrar(() => import("./guidanceCommands-C5HYi66C.js").then((n) => (n.init_guidanceCommands(), n.guidanceCommands_exports)), "registerGuidanceCommands"),
			guidedWorkflow: cliRegistrar(() => import("./guidedWorkflowCommands-CS790hOa.js").then((n) => (n.init_guidedWorkflowCommands(), n.guidedWorkflowCommands_exports)), "registerGuidedWorkflowCommands"),
			sourceToBundle: cliRegistrar(() => import("./sourceToBundleCommand-Pv58Sv-w.js").then((n) => (n.init_sourceToBundleCommand(), n.sourceToBundleCommand_exports)), "registerSourceToBundleCommand"),
			staticObservedEndpoints: cliRegistrar(() => import("./staticObservedEndpointsCommand-CwSju_KE.js").then((n) => (n.init_staticObservedEndpointsCommand(), n.staticObservedEndpointsCommand_exports)), "registerStaticObservedEndpointsCommand"),
			analysisView: cliRegistrar(() => import("./analysisViewCommands-C4K-DWAr.js").then((n) => (n.init_analysisViewCommands(), n.analysisViewCommands_exports)), "registerAnalysisViewCommands"),
			evidence: cliRegistrar(() => import("./evidenceCommands-C4VIL3k2.js").then((n) => (n.init_evidenceCommands(), n.evidenceCommands_exports)), "registerEvidenceCommands"),
			environment: cliRegistrarWithEnvironment(() => import("./environmentCommands-Byfl8fpY.js").then((n) => (n.init_environmentCommands(), n.environmentCommands_exports)), "registerEnvironmentCommands"),
			process: cliRegistrarWithEnvironment(() => import("./processCommands-DRLEOg1z.js").then((n) => (n.init_processCommands(), n.processCommands_exports)), "registerProcessCommands"),
			desktopCapture: cliRegistrarWithEnvironment(() => import("./desktopCaptureCommands-4Mrbj9Au.js").then((n) => (n.init_desktopCaptureCommands(), n.desktopCaptureCommands_exports)), "registerDesktopCaptureCommands"),
			javaScriptRecovery: cliRegistrarWithEnvironment(() => import("./javascriptRecoveryCommands-BhxcaWuN.js").then((n) => (n.init_javascriptRecoveryCommands(), n.javascriptRecoveryCommands_exports)), "registerJavaScriptRecoveryCommands"),
			webScript: cliRegistrar(() => import("./webScriptCommands-DgnEK7tM.js").then((n) => (n.init_webScriptCommands(), n.webScriptCommands_exports)), "registerWebScriptCommands"),
			webModule: cliRegistrarWithEnvironment(() => import("./webModuleCommands-DOhkSIIe.js").then((n) => (n.init_webModuleCommands(), n.webModuleCommands_exports)), "registerWebModuleCommands"),
			webSourceLocation: cliRegistrarWithEnvironment(() => import("./webSourceLocationCommands-DezydCZj.js").then((n) => (n.init_webSourceLocationCommands(), n.webSourceLocationCommands_exports)), "registerWebSourceLocationCommands"),
			application: cliRegistrarWithEnvironment(() => import("./applicationCommands-Cgn56DCr.js").then((n) => (n.init_applicationCommands(), n.applicationCommands_exports)), "registerApplicationCommands"),
			nativeFunctionMatching: cliRegistrarWithEnvironment(() => import("./nativeFunctionMatchingCommands-B3qCmZb5.js").then((n) => (n.init_nativeFunctionMatchingCommands(), n.nativeFunctionMatchingCommands_exports)), "registerNativeFunctionMatchingCommands")
		};
		CLI_FAMILY_REGISTRATIONS = {
			setup: ["setup", "userConfig"],
			direct: ["coreAnalysis"],
			enhanced: [],
			native: [
				"reverseEngineering",
				"cutter",
				"utility",
				"binaryDiagnostics"
			],
			artifact: [
				"wasm",
				"apkSignature",
				"capture",
				"signal",
				"evm",
				"desktopApplication",
				"releaseExposure",
				"go",
				"il2cpp",
				"labview",
				"model",
				"gpu",
				"rust",
				"pythonPyc",
				"baml",
				"protobufDescriptors",
				"managedFeatureInventory",
				"debPackage",
				"nugetNupkg",
				"vsixPackage",
				"ociImageLayout",
				"yara",
				"erlang",
				"v8CodeCache",
				"mavenGradleMetadata",
				"sqlite",
				"artifact"
			],
			managed: ["managed"],
			firmware: ["firmware"],
			uefi: ["uefi"],
			android: ["android"],
			pcap: ["pcap"],
			flutter: ["flutter"],
			frida: ["frida"],
			apktool: ["apktool"],
			jeb: ["jeb"],
			adb: ["adb"],
			browser: [
				"browser",
				"webRuntime",
				"webNetworkCapture",
				"advancedBrowser",
				"browserScenario"
			],
			electron: [
				"electron",
				"javaScriptApplication",
				"javaScriptRuntimeReconciliation"
			],
			"javascript-runtime": ["javaScriptRuntimeObservation"],
			application: [
				"guidance",
				"guidedWorkflow",
				"sourceToBundle",
				"staticObservedEndpoints",
				"analysisView",
				"evidence",
				"environment",
				"process",
				"desktopCapture",
				"javaScriptRecovery",
				"webScript",
				"webModule",
				"webSourceLocation",
				"application"
			],
			session: ["nativeFunctionMatching"]
		};
		CLI_REGISTRATION_ORDER = ["setup", ...TOOL_FAMILY_IDS].flatMap((family) => CLI_FAMILY_REGISTRATIONS[family]);
	})))();
}

export { CLI_COMMAND_REGISTRATIONS, CLI_REGISTRATION_ORDER, init_cliCommandRegistrations };
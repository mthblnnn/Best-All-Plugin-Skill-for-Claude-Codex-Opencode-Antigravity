import { __esmMin, __exportAll } from "./rolldown-runtime-CR2hJxCW.js";
import { HOST_PLATFORM, init_HostPlatform } from "./cliOutput-BndVLmI3.js";
import { init_snapshotEnvironment, snapshotEnvironment } from "./snapshotEnvironment-CCshyBUB.js";
import { init_parseConfig, parseConfig } from "./parseConfig-q1NKWHoc.js";

// dist/composition/directAnalysis.js
var directAnalysis_exports = /* @__PURE__ */ __exportAll({
	bindDirectAnalysis: () => bindDirectAnalysis,
	createDirectAnalysis: () => createDirectAnalysis,
	runManagedProviderExecution: () => runManagedProviderExecution
});
var createManagedBinarySession, createDirectAnalysis, bindDirectAnalysis, runManagedProviderExecution;
function init_directAnalysis() {
	return (init_directAnalysis = __esmMin((() => {
		init_snapshotEnvironment();
		init_HostPlatform();
		init_parseConfig();
		createManagedBinarySession = async () => {
			const binary = await import("./binary-CNAwb_Da.js").then((n) => (n.init_binary(), n.binary_exports));
			return binary.createManagedBinarySession();
		};
		createDirectAnalysis = (selectedEnvironment) => {
			const environment = snapshotEnvironment(selectedEnvironment, HOST_PLATFORM.platform);
			const artifactPathInspection = async () => (await import("./composition__artifactSession-DxEFMfiU.js")).createArtifactPathInspection(environment);
			const dependencies = {
				readConfiguration: () => parseConfig(environment),
				createBinarySession: async (config, logger) => {
					const { createBinarySession } = await import("./binary-CNAwb_Da.js").then((n) => (n.init_binary(), n.binary_exports));
					return createBinarySession(config, logger, environment);
				},
				createManagedBinarySession,
				createNativeDispatchBinarySession: async (config, logger) => {
					const { createNativeDispatchBinarySession } = await import("./binary-CNAwb_Da.js").then((n) => (n.init_binary(), n.binary_exports));
					return createNativeDispatchBinarySession(config, logger, environment);
				},
				createNativeBinarySession: async () => {
					const { createNativeBinarySession } = await import("./binary-CNAwb_Da.js").then((n) => (n.init_binary(), n.binary_exports));
					return createNativeBinarySession(environment);
				},
				createArtifactBinarySession: async () => (await artifactPathInspection()).createArtifactBinarySession(),
				inspectArtifactDirectory: async (...args) => (await artifactPathInspection()).inspectArtifactDirectory(...args)
			};
			return bindDirectAnalysis(dependencies);
		};
		bindDirectAnalysis = (dependencies) => {
			const runDirectAnalysis = async (...args) => {
				const { runDirectAnalysis } = await import("./DirectAnalysis-Rt3WljuP.js").then((n) => (n.init_DirectAnalysis(), n.DirectAnalysis_exports));
				return runDirectAnalysis(dependencies, ...args);
			};
			const runProviderAnalysis = async (...args) => {
				const { runProviderAnalysis } = await import("./DirectAnalysis-Rt3WljuP.js").then((n) => (n.init_DirectAnalysis(), n.DirectAnalysis_exports));
				return runProviderAnalysis(dependencies, ...args);
			};
			const runManagedProviderEvidence = async (...args) => {
				const { runManagedProviderEvidence } = await import("./DirectAnalysis-Rt3WljuP.js").then((n) => (n.init_DirectAnalysis(), n.DirectAnalysis_exports));
				return runManagedProviderEvidence(dependencies, ...args);
			};
			const runSessionStatus = async (...args) => {
				const { runSessionStatus } = await import("./application__DirectAnalysisStatus-3JN4z0e1.js");
				return runSessionStatus(dependencies, ...args);
			};
			return {
				runDirectAnalysis,
				runProviderAnalysis,
				runManagedProviderEvidence,
				runSessionStatus
			};
		};
		runManagedProviderExecution = async (...args) => {
			const { runManagedProviderExecution } = await import("./DirectAnalysis-Rt3WljuP.js").then((n) => (n.init_DirectAnalysis(), n.DirectAnalysis_exports));
			return runManagedProviderExecution({ createManagedBinarySession }, ...args);
		};
	})))();
}

export { createDirectAnalysis, directAnalysis_exports, init_directAnalysis };
import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { decodeLimit, init_parseFailure, malformedInput } from "./cliOutput-BndVLmI3.js";
import { err, init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { Budget, init_budget } from "./budget-Bg4JEgzH.js";
import { init_xmlDocument, parseXmlDocumentWithinNodeLimit, xmlFirstChildNamed } from "./xmlDocument-BKmbOpyr.js";
import { SVD_PARAMETER_BUDGETS, init_firmwareSvdBudgets } from "./firmwareMmio-lt-KGZTp.js";

// dist/domain/firmware/firmwareSvdXml.js
var readSvdDeviceElement, readSvdPeripherals, createSvdExpansionCharge;
function init_firmwareSvdXml() {
	return (init_firmwareSvdXml = __esmMin((() => {
		init_budget();
		init_parseFailure();
		init_result();
		init_xmlDocument();
		init_firmwareSvdBudgets();
		readSvdDeviceElement = (xml, maximumNodes, limitLabel = "ceiling") => {
			const parsed = parseXmlDocumentWithinNodeLimit(xml, {
				maximumNodes,
				lineEndings: "normalize"
			});
			if (!parsed.ok) {
				const failure = parsed.error;
				return "kind" in failure && failure.kind === "node-limit" ? err(decodeLimit("cmsis-svd", `svd_xml exceeded the ${String(failure.maximum)}-node XML ${limitLabel}`, {
					name: "max_svd_xml_nodes",
					maximum: failure.maximum
				})) : err(failure);
			}
			const root = parsed.value.documentElement;
			return root === null || root.localName !== "device" ? err(malformedInput("cmsis-svd", "CMSIS-SVD root element must be <device>.")) : ok(root);
		};
		readSvdPeripherals = (xml, options) => {
			const maxXmlNodes = options?.maxXmlNodes ?? SVD_PARAMETER_BUDGETS.max_svd_xml_nodes.default_value;
			const maxExpandedChars = options?.maxExpandedChars ?? SVD_PARAMETER_BUDGETS.max_svd_expanded_chars.default_value;
			const root = readSvdDeviceElement(xml, maxXmlNodes);
			if (!root.ok) return root;
			return ok({
				peripheralsEl: xmlFirstChildNamed(root.value, "peripherals"),
				maxExpandedChars
			});
		};
		createSvdExpansionCharge = (maximum, detail) => {
			const budget = new Budget(maximum);
			return (chars) => budget.tryCharge(chars) ? null : decodeLimit("cmsis-svd", detail(), {
				name: "max_svd_expanded_chars",
				maximum,
				required: budget.used + chars
			});
		};
	})))();
}

export { createSvdExpansionCharge, init_firmwareSvdXml, readSvdDeviceElement, readSvdPeripherals };
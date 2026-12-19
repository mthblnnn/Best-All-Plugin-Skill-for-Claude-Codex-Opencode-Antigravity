import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { z } from "zod";

// dist/domain/artifactIntegrityPolicy.js
var artifactIntegrityPolicySchema;
function init_artifactIntegrityPolicy() {
	return (init_artifactIntegrityPolicy = __esmMin((() => {
		artifactIntegrityPolicySchema = z.enum(["fail", "record-and-continue"]).default("fail");
	})))();
}

export { artifactIntegrityPolicySchema, init_artifactIntegrityPolicy };
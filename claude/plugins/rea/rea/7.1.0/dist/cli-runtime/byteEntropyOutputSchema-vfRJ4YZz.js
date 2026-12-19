import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { analysisDetailOutputSchemaOf, init_analysisDetail } from "./analysisDetail-CErIObOz.js";
import { byteEntropySchema, byteEntropySummaryViewResultSchema, init_byteEntropy, init_byteEntropySummarySchema } from "./firmwareMmio-lt-KGZTp.js";

// dist/contracts/native/byteEntropyOutputSchema.js
var byteEntropyOutputSchema;
function init_byteEntropyOutputSchema() {
	return (init_byteEntropyOutputSchema = __esmMin((() => {
		init_byteEntropySummarySchema();
		init_byteEntropy();
		init_analysisDetail();
		byteEntropyOutputSchema = analysisDetailOutputSchemaOf(byteEntropySchema, byteEntropySummaryViewResultSchema);
	})))();
}

export { byteEntropyOutputSchema, init_byteEntropyOutputSchema };
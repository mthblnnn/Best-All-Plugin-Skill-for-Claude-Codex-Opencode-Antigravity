import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";

// dist/contracts/catalog/recordedCatalogDigests.js
var RECORDED_CATALOG_DIGEST_PROFILES, RECORDED_DEFAULT_CATALOG_IDENTITY;
function init_recordedCatalogDigests() {
	return (init_recordedCatalogDigests = __esmMin((() => {
		RECORDED_CATALOG_DIGEST_PROFILES = Object.freeze({
			"off": Object.freeze({
				"tools_sha256": "939809dc20135726567fcc9b327abd8fcd2df5e1bd9d9c6b8a9b4b331cbf2db4",
				"prompts_sha256": "60078bd8ef8bd152b51440e7579fba2059beec18fec5148dd0ec10ef013213fe",
				"combined_sha256": "a9abf2e3e81d0d423d7ac76571b0c2a65220e4c74a31de540b237c14fb29eb61"
			}),
			"compact": Object.freeze({
				"tools_sha256": "b9eb2516194077c113f7cbe1fd4779ba0f44e4115c5a5c2a03d90ff2fa887766",
				"prompts_sha256": "60078bd8ef8bd152b51440e7579fba2059beec18fec5148dd0ec10ef013213fe",
				"combined_sha256": "45f2aa9e4a85019edc84355d83b527c707578ccbf3db0a947096402ea99fee36"
			})
		});
		RECORDED_DEFAULT_CATALOG_IDENTITY = Object.freeze({
			counts: Object.freeze({
				"cli_commands": 228,
				"mcp_tools": 285,
				"mcp_prompts": 6
			}),
			digests: Object.freeze({
				"tools_sha256": "939809dc20135726567fcc9b327abd8fcd2df5e1bd9d9c6b8a9b4b331cbf2db4",
				"prompts_sha256": "60078bd8ef8bd152b51440e7579fba2059beec18fec5148dd0ec10ef013213fe",
				"combined_sha256": "a9abf2e3e81d0d423d7ac76571b0c2a65220e4c74a31de540b237c14fb29eb61"
			})
		});
	})))();
}

export { RECORDED_CATALOG_DIGEST_PROFILES, RECORDED_DEFAULT_CATALOG_IDENTITY, init_recordedCatalogDigests };
import { isAbsolute } from "node:path";
import { ConfigurationError } from "../domain/configurationErrors.js";
import { err, ok } from "../domain/result.js";
import { parseEnvironmentValues } from "./environment.js";
/**
 * User-owned provider configuration persisted at
 * `${XDG_CONFIG_HOME:-~/.config}/rea/rea.json`.
 *
 * Precedence is env > config file > auto-detect. Values are merged into the
 * environment snapshot for provider inspection and execution. Retain the
 * names filled in from the file so client registrations can inherit them.
 */
export const USER_CONFIG_FILE_NAME = "rea.json";
/** Settings a user may persist; env vars keep winning over these. */
export const PERSISTED_SETTINGS = [
    "GHIDRA_INSTALL_DIR",
    "JAVA_HOME",
    "REA_IDA_MCP_CONFIG",
    "REA_JADX_MCP_JAR",
    "REA_GHIDRA_NATIVEAOT_JAR",
    "REA_ILSPY_CMD_PATH",
    "HOPPER_LAUNCHER_PATH",
    "REA_WABT_BIN_DIRECTORY",
];
/**
 * Absolute paths whose environment value the owning provider admits, so a
 * relative value there fails only that provider's lane. A saved value is
 * still refused before it is written.
 */
const PROVIDER_OWNED_ABSOLUTE_SETTINGS = [
    "REA_JADX_MCP_JAR",
    "REA_WABT_BIN_DIRECTORY",
];
/**
 * Parse and validate the persisted settings. Unknown keys and non-string
 * values are rejected so a typo'd edit fails loudly instead of silently
 * being ignored.
 */
export const parseUserConfig = (raw) => {
    if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
        return err(new ConfigurationError("Invalid REA user configuration", {
            settings: [
                {
                    setting: USER_CONFIG_FILE_NAME,
                    constraint: "must be a JSON object of provider settings",
                },
            ],
        }));
    }
    const settings = [];
    const parsed = {};
    for (const [key, value] of Object.entries(raw)) {
        if (!PERSISTED_SETTINGS.includes(key)) {
            settings.push({
                setting: key,
                constraint: "is not a persistable REA setting; supported: " +
                    PERSISTED_SETTINGS.join(", "),
            });
            continue;
        }
        if (typeof value !== "string" || value.length === 0) {
            settings.push({
                setting: key,
                constraint: "must be a non-empty string",
            });
            continue;
        }
        parsed[key] = value;
    }
    if (settings.length > 0) {
        return err(new ConfigurationError("Invalid REA user configuration", { settings }));
    }
    const native = parseEnvironmentValues(parsed);
    if (!native.ok)
        return native;
    const relative = PROVIDER_OWNED_ABSOLUTE_SETTINGS.filter((setting) => {
        const value = parsed[setting];
        return value !== undefined && !isAbsolute(value);
    });
    if (relative.length > 0)
        return err(new ConfigurationError("Invalid REA user configuration", {
            settings: relative.map((setting) => ({
                setting,
                constraint: "must be absolute",
            })),
        }));
    return ok(parsed);
};
/** Fill unset variables from validated defaults and retain their origins. */
export const applyUserConfigurationDefaults = (environment, defaults) => {
    const savedDefaults = new Set();
    const merged = { ...environment };
    for (const [key, value] of Object.entries(defaults)) {
        if (merged[key] !== undefined)
            continue;
        merged[key] = value;
        savedDefaults.add(key);
    }
    return {
        environment: savedDefaults.size === 0 ? environment : Object.freeze(merged),
        savedDefaults,
    };
};
export const parseUserConfigText = (contents) => {
    let raw;
    try {
        raw = JSON.parse(contents);
    }
    catch (cause) {
        return err(new ConfigurationError("Invalid REA user configuration", {
            cause,
            settings: [
                {
                    setting: USER_CONFIG_FILE_NAME,
                    constraint: "must be valid JSON",
                },
            ],
        }));
    }
    return parseUserConfig(raw);
};

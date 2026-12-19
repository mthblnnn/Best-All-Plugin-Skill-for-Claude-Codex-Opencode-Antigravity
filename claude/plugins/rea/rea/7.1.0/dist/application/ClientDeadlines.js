import { MCP_STARTUP_POLICY, mcpProviderDeadlineAllowanceMs, mcpProviderDeadlineControl, recommendedMcpToolTimeoutMs, } from "../config/mcpStartupPolicy.js";
const unitMs = (setting) => setting.unit === "seconds" ? 1000 : 1;
/**
 * Marks a deadline value the dialect parser found to be a caller-owned
 * expression, whose value REA cannot read. A malformed literal is unset.
 */
export const CLIENT_DEADLINE_EXPRESSION = Symbol("client deadline expression");
const readDeadline = (deadline, entry) => {
    // The client selects the first key that is present, valid or not.
    const setting = deadline.settings.find(({ key }) => entry[key] !== undefined);
    if (setting === undefined)
        return deadline.defaultMs === undefined
            ? { kind: "unset" }
            : { kind: "default", ms: deadline.defaultMs };
    const value = entry[setting.key];
    if (value === CLIENT_DEADLINE_EXPRESSION)
        return { kind: "expression", setting };
    // TOML integers arrive as bigint. Values too large for exact Number
    // conversion already exceed any requirement.
    const number = typeof value === "bigint" || typeof value === "number"
        ? Number(value)
        : Number.NaN;
    if (!(Number.isFinite(number) && number > 0))
        return { kind: "unset" };
    const ms = number * unitMs(setting);
    return {
        kind: "configured",
        setting,
        ms: deadline.maximumMs === undefined ? ms : Math.min(ms, deadline.maximumMs),
    };
};
const requiredDeadlineMs = (deadline, inputs) => deadline.covers === "startup"
    ? MCP_STARTUP_POLICY.clientStartupTimeoutMs
    : Math.max(recommendedMcpToolTimeoutMs(inputs), deadline.covers === "startup_and_tool_call"
        ? MCP_STARTUP_POLICY.clientStartupTimeoutMs
        : 0);
/**
 * Compare each deadline with REA's requirement. Setup raises a shorter or
 * unset value to the requirement, within the client's maximum, and never
 * lowers a longer one. A deadline that progress restarts is covered by REA's
 * provider heartbeats, and an expression keeps the caller's value.
 */
export const planClientDeadlines = (deadlines, entry, inputs) => deadlines.map((deadline) => {
    const current = readDeadline(deadline, entry);
    const requiredMs = requiredDeadlineMs(deadline, inputs);
    if (deadline.progressResets === true || current.kind === "expression")
        return { deadline, current, requiredMs };
    const currentMs = current.kind === "unset" ? undefined : current.ms;
    if (currentMs !== undefined && currentMs >= requiredMs)
        return { deadline, current, requiredMs };
    const [setting] = deadline.settings;
    const targetMs = Math.min(requiredMs, deadline.maximumMs ?? requiredMs);
    const value = Math.ceil(targetMs / unitMs(setting));
    const writtenMs = value * unitMs(setting);
    const write = currentMs === undefined || writtenMs > currentMs
        ? { setting, value }
        : undefined;
    const resultMs = write === undefined ? currentMs : writtenMs;
    return {
        deadline,
        current,
        requiredMs,
        ...(write === undefined ? {} : { write }),
        ...(resultMs < requiredMs ? { shortfallMs: resultMs } : {}),
    };
});
const formatValue = (ms, setting) => setting.unit === "seconds"
    ? `${String(Math.ceil(ms / 1000))} seconds`
    : `${String(ms)} ms`;
const coverage = (deadline) => deadline.covers === "startup"
    ? "startup"
    : deadline.covers === "tool_call"
        ? "tool-call"
        : "startup and tool-call";
/**
 * Explain each deadline that falls short of REA's requirement, with both
 * numbers and the one change that fixes it. Setup applies a writable change;
 * a client maximum below the requirement leaves REA's provider deadline as
 * the setting to lower.
 */
export const clientDeadlineAdvisories = (clientName, plans, inputs) => plans.flatMap((plan) => {
    const { deadline, current, requiredMs, write, shortfallMs } = plan;
    if (current.kind === "expression")
        return [
            `The effective timeout is unknown because ${current.setting.key} is a caller-owned expression.`,
        ];
    if (write === undefined && shortfallMs === undefined)
        return [];
    const [setting] = deadline.settings;
    const observed = current.kind === "configured"
        ? `The configured ${current.setting.key} (${formatValue(current.ms, current.setting)})`
        : current.kind === "default"
            ? `${clientName}'s built-in ${coverage(deadline)} timeout (${formatValue(current.ms, setting)}, used while ${setting.key} is unset)`
            : `${setting.key} is unset, so the ${coverage(deadline)} timeout`;
    const need = deadline.covers === "startup"
        ? `REA's ${formatValue(requiredMs, setting)} client startup recommendation`
        : `the ${formatValue(requiredMs, setting)} REA recommends: its known provider allowance (${String(mcpProviderDeadlineAllowanceMs(inputs))} ms) plus ${formatValue(MCP_STARTUP_POLICY.toolOperationHeadroomMs, setting)} of operation headroom`;
    const repair = write === undefined
        ? ""
        : ` Setup writes ${setting.key} = ${String(write.value)}; it never lowers a longer value.`;
    const limit = shortfallMs === undefined || deadline.maximumMs === undefined
        ? ""
        : ` ${clientName} caps ${setting.key} at ${formatValue(deadline.maximumMs, setting)}, so lower ${mcpProviderDeadlineControl(inputs)} or split long work into smaller calls.`;
    return [`${observed} is shorter than ${need}.${repair}${limit}`];
});

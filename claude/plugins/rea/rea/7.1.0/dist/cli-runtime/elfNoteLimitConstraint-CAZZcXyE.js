import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { fixedAllowanceOptions, init_fixedAllowanceRemediation } from "./cliOutput-BndVLmI3.js";
import { init_parseFailureAnalysisError, isParseLimit, parseLimitConstraint } from "./budget-Bg4JEgzH.js";
import { elfReadBudgetLimit, init_elfReadBudgets } from "./peResources-DNMs54NP.js";
import { elfSectionNameBudget, init_elfSectionNameTable } from "./elfSectionNameTable-CziOg_L0.js";
import { ELF_NOTE_TEXT_ALLOWANCE, init_ElfNoteParser } from "./ElfNoteParser-BFcJtA5f.js";

// dist/native/elf/elfNoteLimitConstraint.js
var elfNoteLimitConstraint;
function init_elfNoteLimitConstraint() {
	return (init_elfNoteLimitConstraint = __esmMin((() => {
		init_fixedAllowanceRemediation();
		init_elfReadBudgets();
		init_elfSectionNameTable();
		init_parseFailureAnalysisError();
		init_ElfNoteParser();
		elfNoteLimitConstraint = (operation, failure, input, budgets) => {
			const sectionNameBudget = elfSectionNameBudget(failure);
			if (isParseLimit(failure, "elf") && sectionNameBudget !== undefined) return parseLimitConstraint(operation, "memory", failure, {
				retryable: false,
				limit: elfReadBudgetLimit(budgets, "max_file_bytes", input.max_file_bytes, sectionNameBudget.required)
			});
			if (!isParseLimit(failure, "elf-notes")) return undefined;
			const entryBudget = failure.failure.limit.name === "max_entries";
			return parseLimitConstraint(operation, entryBudget ? "capacity" : "memory", failure, entryBudget ? {
				retryable: false,
				limit: elfReadBudgetLimit(budgets, "max_entries", input.max_entries)
			} : fixedAllowanceOptions(ELF_NOTE_TEXT_ALLOWANCE, "parser", {
				limit: failure.failure.limit.maximum,
				unit: "bytes"
			}));
		};
	})))();
}

export { elfNoteLimitConstraint, init_elfNoteLimitConstraint };
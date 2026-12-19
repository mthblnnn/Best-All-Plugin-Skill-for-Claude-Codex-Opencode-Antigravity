---
name: large-file-editing
description: Use when a requested change concerns a large file, many matches, generated data, repetitive edits, or a transformation likely to exceed a normal editor context. Inspect narrowly, choose a streaming or structured method, preserve data, and verify the full result.
---

# Reliable large-file changes

Treat file size as a tooling choice, not as a reason to refuse a requested change.

## Before editing

1. Confirm the exact path, file size, file type, encoding/BOM, and newline style with metadata or a small binary/text sample. Do not load the whole file into the conversation just to inspect it.
2. Search for the relevant symbols/records and read only sufficient surrounding context. Identify callers, schema, or other dependencies when relevant.
3. Select the least risky method: a contextual patch for local changes; a parser for structured formats; streaming/chunked processing for line-oriented data; or a deterministic script for many repeated changes.
4. State or encode invariants before a bulk transformation: which records must change, which must stay untouched, expected counts, uniqueness, ordering, and references.
5. Do not confuse your context budget with the file-size limit. If the entire file is too large to read, inspect metadata, search target patterns, process bounded sections or records, and ask a local tool to report counts and validation results.
6. Check for repository guidance (`AGENTS.md`, project instructions, format-specific docs and tests) and use them. Check working-tree status before changes so existing user edits are not mistaken for yours or overwritten.

## Applying changes

- Prefer a minimal targeted patch. Do not reformat or rewrite unrelated parts of a large file.
- For generated/binary/structured files, use the format's real tooling; do not emulate edits using fragile string replacement when a parser is available.
- Make bulk transformations idempotent or guard against applying them twice. Process in bounded chunks when possible, and write to a temporary sibling file before an atomic replace when the format and platform permit it.
- Create a backup before destructive, broad, or hard-to-reverse changes. Avoid redundant backups for a small, easily reverted patch.
- Preserve encoding, BOM, line endings, metadata, permissions, and final newline unless the task requires a change.
- Never claim to have inspected, changed, or validated records that were outside the actual scan. If output or tool limits are reached, split the work or use a local streaming tool.
- If a patch fails to match, do not broaden it into a blind replace. Refresh the relevant context, locate the changed text, then adapt the patch; preserve concurrent/user edits.
- If a parser or streaming transformation is impractical, write a small, auditable script with dry-run/count mode first, then apply it only to the requested scope and verify the resulting file.

## Verify

1. Check the diff or compare unchanged regions; reject unrelated churn.
2. Recount expected and actual matches/records. Validate invariants and detect truncation, duplicates, malformed encoding, or broken references.
3. Run the appropriate parser, syntax check, tests, or format-specific validation.
4. Report precisely what was verified and any remaining uncertainty. If a check fails, fix from the latest verified state rather than abandoning the task.
5. For repetitive/global edits, compare pre/post record counts and representative unchanged samples; run the checker over the complete output, not merely a displayed preview.

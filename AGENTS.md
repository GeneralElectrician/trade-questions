# Repository guide

This repository contains Markdown teaching material and research on the electrical trades.

- `BOOK.md` contains the conduit-bending lesson. Keep procedures, worked examples, and checks readable for someone learning the trade.
- `reports/` contains reader-facing research reports. Follow the existing pattern of one Markdown report per topic.
- `research_notes/<topic>/` contains the supporting research for the matching report. Use focused Markdown files for distinct subtopics and record source details and unresolved questions there.

## Editing and verification

- Keep edits scoped to the requested topic. Follow the surrounding Markdown conventions and preserve citations that still support the text.
- Verify new or changed technical claims against primary sources. Use the applicable code text for requirements and manufacturer documentation for tool-specific procedures. Cite the source close to the claim.
- Identify the code edition and section or table for each code claim. Distinguish enforceable requirements, informational notes, and field recommendations. When discussing applicability, account for the locally adopted edition and amendments. Label draft language and unverified section numbers explicitly.
- Recalculate changed worked examples. Include units, assumptions, and enough intermediate steps to reproduce the result. For voltage-drop calculations, identify the circuit type and whether the stated distance is one-way or round-trip.
- When changing a finding that appears in both a report and its research notes, check the related passages for consistency.
- There is no build or automated test suite. Review the Markdown, verify changed links and calculations, and check whitespace with `git diff --check` for tracked edits and `git diff --no-index --check /dev/null <file>` for new files. Quote paths containing spaces in shell commands.

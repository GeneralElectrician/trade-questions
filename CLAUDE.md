# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

`AGENTS.md` (imported above) is the authoritative repository guide: content layout, editing rules, code-citation rules, and verification steps. The notes below add structure that you only see by reading several files.

## How the content fits together

- **Report ↔ notes pairing is by exact name.** `reports/<Topic>.md` is backed by the folder `research_notes/<Topic>/`, which uses the same title string, spaces included. Example: `reports/NEC voltage drop and conductor sizing.md` ↔ `research_notes/NEC voltage drop and conductor sizing/`. A new topic needs both, named identically.
- **Research-note file layout.** Each notes file opens with an H1 title and a *Scope note* that names the editions covered, the primary sources used, and what could not be accessed. It then has numbered `## N.` or `## Qn:` sections. Each section has the same four subsections:
  - `### Takeaway`: the short answer
  - `### Cited Findings`: quoted or paraphrased evidence, each ending `— [source](url)`, with secondary sources labeled as such
  - `### Inferences`: reasoning that goes beyond the sources
  - `### Gaps`: open questions and anything unverified
- **Reports are the reader-facing synthesis.** Each `##` heading states a finding as a sentence, such as "Size for ampacity, then upsize for voltage drop". Report claims should trace back to the Cited Findings in the matching notes. When you change one, check the other (see AGENTS.md).
- **Uncertainty markers.** Notes mark draft code language (for example NFPA First/Second Draft reports) and unconfirmed numbering with `UNVERIFIED`. Keep those labels unless you confirm the item against the published edition text.
- **`BOOK.md`** is a standalone hands-on lesson (conduit bending with hand benders), not part of the report/notes system. It cites manufacturer documents (for example the Klein Tools Conduit Bender Guide) inline next to procedures, and its worked examples use `text` code blocks for layout formulas. It is currently untracked in git.
- **`INDEX.html`** (untracked) is a hand-maintained, self-contained landing page (inline CSS, no JS) linking the lesson, reports, notes and a question bank. It repeats `BOOK.md` section titles and each report's `##` finding headings verbatim, and links files with `%20`-encoded paths. When you rename a heading or add or rename a report or notes file, update `INDEX.html` to match. Its question-bank links point to `Electrical Trades Vault/` (an Obsidian vault, described as 21 topics × 10 cases × 10 questions), which does not exist in this checkout. Don't treat those links as broken content to "fix" without asking.

## Checks

There is no build, lint, or test suite. Check whitespace with:

```sh
git diff --check                                   # tracked files
git diff --no-index --check /dev/null "BOOK.md"    # new/untracked file (quote paths with spaces)
```

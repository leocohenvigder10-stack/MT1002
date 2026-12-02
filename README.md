# MT1002 Mathematics — Revision site

A static study site for MT1002 (St Andrews). Topics follow the lecture order:
Hyperbolics → Matrices → Vectors → Complex numbers → Proof → Sequences & series → Limits → ODEs.

- **Notes** for every section, rebuilt from the lecture handouts (definitions, theorems, worked examples, methods, common mistakes).
- **Every tutorial-sheet question** and **every past-paper part** (Dec 2024, May 2025, Dec 2025), each with hints and a full worked solution.
- **Past papers** sat under timed conditions (2 h) with self-marking, plus a **mock exam** generator that keeps the real paper structure.
- **Review queue**, flashcards, formula sheet, search (`/`), dark mode. Progress is saved in the browser (export/import from *Progress*).

## Run locally
Open `index.html` in a browser (internet needed for fonts and KaTeX).

## Structure
- `index.html`: page shell
- `assets/app.js`: routing, questions, papers, flashcards; `assets/style.css`
- `data/tN-*.js`: one file per topic, schema in `SCHEMA.md`

## Deploy
Static site, no build step. On Vercel: import this repo with framework preset "Other" and no build command.

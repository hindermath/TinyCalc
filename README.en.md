# TinyCalc / MicroCalc

[Deutsche Einführung](README.md) · [First exercise in English](docs/lernweg.en.md)

A cell holds a value or a formula. MicroCalc brings an older spreadsheet to a modern terminal. Start with its built-in smoke test, a quick check of basic functions.

## Spreadsheet

1. Open a local copy of `TinyCalc` in a terminal.
2. Follow the [exercise and troubleshooting steps](docs/lernweg.en.md).
3. Compare your observation with the [source](./src/MicroCalc.Tui/Program.cs).

Look for `SMOKE_OK`. The test exits on its own. It leaves keyboard and screen reader use to be checked separately.

## Take the next step

To try the controls, run the same command without `-- --smoke`. The grid runs from A1 to G21. Press `/` in the grid to open the command palette. In a cell editor the same key enters text. Why must instructions tell you which part has focus?

- [Controls and historic help](./docs/help/microcalc-help.md)
- [Project reference and maintenance history (German and English)](README.md)

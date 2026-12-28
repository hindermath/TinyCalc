# MicroCalc – Spreadsheet

[Deutsch](lernweg.md) · [Project overview](../README.en.md)

A cell holds a value or a formula. MicroCalc brings an older spreadsheet to a modern terminal. Start with its built-in smoke test, a quick check of basic functions.

## Where to start

Open your local copy of `TinyCalc`. Run `git rev-parse --show-toplevel` and open the
printed directory in your terminal. It contains `src/MicroCalc.Tui/Program.cs`.

Use `dotnet --version` to check for the .NET development kit (SDK) 11. The first run may download packages and create local build files.

## Try it

PowerShell 7 and Bash use the same commands here.

```powershell
dotnet run --project src/MicroCalc.Tui/MicroCalc.Tui.csproj -- --smoke
```

## Check the result

Look for `SMOKE_OK`. The test exits on its own. It leaves keyboard and screen reader use to be checked separately.

For `SMOKE_FAIL`, read the next error line. If neither message appears, check `dotnet --version` and the project path first.

## Explain your observation

To try the controls, run the same command without `-- --smoke`. The grid runs from A1 to G21. Press `/` in the grid to open the command palette. In a cell editor the same key enters text. Why must instructions tell you which part has focus?

[Read the source for this exercise](../src/MicroCalc.Tui/Program.cs) · [Controls and historic help](../docs/help/microcalc-help.md)

# MicroCalc – Tabellenkalkulation

[English](lernweg.en.md) · [Projektübersicht](../README.md)

Eine Zelle speichert einen Wert oder eine Formel. MicroCalc überträgt eine ältere Tabellenkalkulation in ein modernes Terminal. Prüfe zuerst, ob der eingebaute Kurztest funktioniert.

## Wo fange ich an?

Öffne deine lokale Kopie von `TinyCalc`. Gib `git rev-parse --show-toplevel` ein.
Öffne den angezeigten Ordner im Terminal. Er enthält `src/MicroCalc.Tui/Program.cs`.

Prüfe mit `dotnet --version`, ob das .NET-Entwicklungspaket (SDK) 11 verfügbar ist. Der erste Lauf kann Pakete aus dem Internet laden und lokale Build-Dateien erzeugen.

## Ausprobieren

PowerShell 7 und Bash verwenden hier denselben Befehlssatz.

```powershell
dotnet run --project src/MicroCalc.Tui/MicroCalc.Tui.csproj -- --smoke
```

## Ergebnis prüfen

Suche nach `SMOKE_OK`. Der Test endet selbst. Er bestätigt noch keine Bedienung mit Tastatur oder Sprachausgabe.

Bei `SMOKE_FAIL` lies die nächste Fehlerzeile. Fehlt jede Testmeldung, prüfe zuerst die Ausgabe von `dotnet --version` und den Projektpfad.

## Beobachtung erklären

Starte für die Bedienübung denselben Befehl ohne `-- --smoke`. Die Tabelle reicht von A1 bis G21. Drücke im Raster die Taste `/`. Sie öffnet die Befehlspalette. Im Eingabefeld gehört dasselbe Zeichen zum Inhalt. Warum muss eine Anleitung den aktiven Bereich nennen?

[Quelle der Übung lesen](../src/MicroCalc.Tui/Program.cs) · [Bedienung und historische Hilfe](../docs/help/microcalc-help.md)

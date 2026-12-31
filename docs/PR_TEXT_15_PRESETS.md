# TinyCalc und die 15 Governance-Presets / TinyCalc and its 15 governance presets

## Deutsch

### Problem und Lösung

TinyCalc nutzt ältere Versionen als die freigegebene [Level-0-Matrix](https://github.com/hindermath/home-baseline/blob/ce2b87c454a83a75fa698f2ef21527e8ab353dc0/scripts/config/spec-kit-constitution-governance-presets.json). Der PR gleicht die 15 Pakete, die Versionsangaben und die Routing-Skripte ab. Die [Quellbindung](maintenance/preset-source-lock.json) beschreibt die veröffentlichten Archive. Die [Installationsbindung](maintenance/preset-installed-lock.json) erfasst die im Projekt erzeugten Dateien. Die fünf Agentenanleitungen und beide Verfassungskopien verwenden dieselben Versionsangaben.

### Risiken und Prüfung

- Prüfe, dass alle 38 Befehle weiterhin verfügbar sind. Der Inhalt der drei lokalen Arbeitsabläufe muss beim Aktualisieren der sechs Governance-Ergänzungen erhalten bleiben.
- Prüfe Paketversionen, Prioritäten, Prüfsummen, beide Verfassungskopien und die Zuordnung der Befehle zu den Agenten.
- Führe die Tests für Modellwahl mit Testdaten aus. Prüfe die Sicherheitsdokumentation, die Negativtests und die Geheimnissuche.
- Dokumentationsentscheidung `UpdateRequired` für die Versionsverweise und `GeneratedUpdate` für den separat erzeugten Statistikblock.

Rechenkern, Bedienung und Pascal-Referenz bleiben unverändert. Die Änderung startet keine automatischen Arbeitsläufe. Ein manueller Test der Tabellenkalkulation und Bildschirmaufnahmen gehören daher nicht zur Werkzeugprüfung. Die Plattformtests werden im PR ausgewiesen.

## English

### Problem and solution

TinyCalc uses older versions than the approved [Level 0 matrix](https://github.com/hindermath/home-baseline/blob/ce2b87c454a83a75fa698f2ef21527e8ab353dc0/scripts/config/spec-kit-constitution-governance-presets.json). This PR aligns the 15 packages, version references and routing scripts. The [source lock](maintenance/preset-source-lock.json) identifies the published archives. The [installation lock](maintenance/preset-installed-lock.json) covers project-generated files. The five agent guides and both constitution copies use the same versions.

### Risks and test plan

- Check that all 38 commands remain available. Preserve the three local workflows when updating the six governance contributions.
- Verify package versions, priorities, hashes, both constitution copies and agent command mappings.
- Run the model routing tests with fixtures. Check security documentation, negative tests and secret scanning.
- Record `UpdateRequired` for current references and `GeneratedUpdate` for separately rendered statistics.

The engine, interface and Pascal reference are unchanged. This change starts no automated workflows in the application. Manual spreadsheet testing and screenshots are therefore outside this tooling check. See the pull request for platform checks.

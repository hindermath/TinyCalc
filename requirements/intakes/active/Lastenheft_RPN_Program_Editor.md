<!-- intake-authoring:begin -->
# B5 · RPN im Funktionsmanager bearbeiten / Edit RPN in the function manager

[Begriffe und Lieferbedingungen / Terms and delivery conditions](../../roadmap.md) · Formeln und Tabellen / Formulas and sheets

Für Auszubildende ab Jahr 1 genügt eine einfache Rechnung. Der erste Schritt ist die Prüfung der Vorgänger. Zellen speichern double-Werte. Sprachadapter schützen die Tabelle vor fremdem Programmzustand.
Voraussetzung für die Umsetzung / Required before implementation: [RPN_Program_Execution](../active/Lastenheft_RPN_Program_Execution.md) + M3.

*First-year learners need only basic arithmetic. Check predecessors first. Cells hold double values. Language adapters isolate the sheet from program state.*

## Auftrag und Grenzen / Scope and limits

**B5-FR** · Ergänze den A6-Dialog um Modellauswahl, Quelltext, Prüfung, Import und Export. Bewahre unbekannte Dateien und ersetze keinen Entwurf bei Abbruch.

*Extend A6 with model selection, source, validation, import and export. Preserve unknown files and keep drafts when cancelled.*

Ausgenommen sind weitere Arbeiten am Thema „Eigene Grammatik“. / *Excluded here: Separate grammar.*

## Übung und Abnahme / Exercise and acceptance

**B5-AC** · Erstelle ein Programm, exportiere es und öffne es erneut. Modell und Befehle bleiben erhalten. Ein unbekanntes Label erhält eine Zeilenangabe und startet nichts.

*Create, export and reopen a program. Keep profile and commands. An unknown label reports a line without running.*

```mermaid
flowchart LR
  P["M3 + B4"] --> S["RPN im Funktionsmanager bearbeiten / Edit RPN in the function manager"]
  S --> T["B5-AC · Vergleich / Check"]
```

Nach den oben genannten Voraussetzungen folgt „RPN im Funktionsmanager bearbeiten“. Vergleiche anschließend Soll und Ist in B5-AC und halte Abweichungen offen.

*Once the listed prerequisites hold, complete “Edit RPN in the function manager”. Compare expected and actual results in B5-AC and keep differences open.*

## Nachweis / Evidence

**Mac-first · 2026-12-13** — Verbindlich ist macOS auf Apple Silicon mit .NET 11 und C# 15. Rider ist primär, VS Code optional. Windows, WSL2/Ubuntu und Linux sind optionale Kompatibilitätsprüfungen. Fehlende oder fehlgeschlagene Läufe dokumentieren. Sicherheits-, Integritäts- und Lieferkettenprüfungen bleiben unabhängig vom Runner Pflicht.

*Require macOS on Apple Silicon with .NET 11 and C# 15. Prefer Rider. VS Code is optional. Windows, WSL2/Ubuntu and Linux compatibility checks are optional. Report missing or failed runs. Security, integrity and supply-chain checks remain mandatory on any runner.*

Liefere den betroffenen Entwurf, Testfälle und eine zweisprachige Erklärung mit Revision, Eingabe, Soll, Ist und Grenze des Nachweises. Prüfe fehlerhafte Eingaben und Abbruch ohne Datenverlust. Keine privaten Daten in Beispielen oder Protokollen. Nutze den [Prüfrahmen](../../consolidation.md) einschließlich Sicherheits- und Barrierefreiheitsregeln. Das Manifest entscheidet über den Status.

*Deliver the affected design, tests and a bilingual explanation with revision, input, expected and actual results and evidence limits. Check invalid input and cancellation without data loss. Keep private data out of examples and logs. Apply the linked security and accessibility checks. The manifest determines status.*

<!-- intake-authoring:prompts -->
## Getrennte Folgeaufträge / Separate follow-up requests

Spec Kit führt von der Anforderung zur Spezifikation. Wähle erst nach Prüfung der Reihenfolge und eigenem Auftrag eine Alternative. Specify beschreibt das Feature. Autonomous bearbeitet genau dieses Feature lokal.

*Spec Kit turns a requirement into a specification. Check order and obtain a separate request before choosing. Specify describes the feature. Autonomous handles that single feature locally.*

### Specify
<!-- spec-kit-command-id: speckit.specify -->
```text
$speckit-specify Verwende requirements/intakes/active/Lastenheft_RPN_Program_Editor.md und alle zugehörigen Voraussetzungen. Nur Spezifikation. Keine Implementierung, Commits oder Remote-Aktionen.
```

### Autonomous
<!-- spec-kit-command-id: speckit.autonomous -->
```text
$speckit-autonomous Bearbeite genau requirements/intakes/active/Lastenheft_RPN_Program_Editor.md im Modus LocalImplementation unter Beachtung aller Abhängigkeiten und Abnahmeregeln. Keine Veröffentlichung, Remote-Aktion, Umgehung, Geheimnisse oder Folgefeatures.
```
<!-- intake-authoring:end -->

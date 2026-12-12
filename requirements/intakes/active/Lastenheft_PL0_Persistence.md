<!-- intake-authoring:begin -->
# A5 · Quelltext sicher speichern / Persist source safely

[Begriffe und Lieferbedingungen / Terms and delivery conditions](../../roadmap.md) · Formeln und Tabellen / Formulas and sheets

Für Auszubildende ab Jahr 1 genügt eine einfache Rechnung. Der erste Schritt ist die Prüfung der Vorgänger. Zellen speichern double-Werte. Sprachadapter schützen die Tabelle vor fremdem Programmzustand.
Voraussetzung für die Umsetzung / Required before implementation: [PL0_Formula_Integration](../active/Lastenheft_PL0_Formula_Integration.md) + M1.

*First-year learners need only basic arithmetic. Check predecessors first. Cells hold double values. Language adapters isolate the sheet from program state.*

## Auftrag und Grenzen / Scope and limits

**A5-FR** · Lies Dateien ohne Versionsangabe als Format 1. Speichere in JSON 2 nur Definitionen und Metadaten einschließlich Zahlenmodus und Sprache. Erhalte alte Ganzzahlfunktionen. Prüfe vor dem Austausch des Blatts und berechne danach gemäß AutoCalc neu.

*Read unversioned files as format 1. In JSON 2 save only definitions and metadata including numeric mode and language. Preserve old integer functions. Validate before replacing the sheet and recalculate per AutoCalc.*

Ausgenommen sind weitere Arbeiten am Thema „Ausführen beim Parsen“. / *Excluded here: Execution during parsing.*

## Übung und Abnahme / Exercise and acceptance

**A5-AC** · Öffne Format 1 und prüfe eine Rundreise mit Int32, Float64 und ungültigem Entwurf. Kein P-Code oder VM-Zustand gelangt in die Datei. Eine unbekannte Version erhält das offene Blatt.

*Open format 1 and round-trip Int32, Float64 and an invalid draft. Exclude P-code and VM state. Unknown versions preserve the open sheet.*

```mermaid
flowchart LR
  P["M1 + A4"] --> S["Quelltext sicher speichern / Persist source safely"]
  S --> T["A5-AC · Vergleich / Check"]
```

Nach den oben genannten Voraussetzungen folgt „Quelltext sicher speichern“. Vergleiche anschließend Soll und Ist in A5-AC und halte Abweichungen offen.

*Once the listed prerequisites hold, complete “Persist source safely”. Compare expected and actual results in A5-AC and keep differences open.*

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
$speckit-specify Verwende requirements/intakes/active/Lastenheft_PL0_Persistence.md und alle zugehörigen Voraussetzungen. Nur Spezifikation. Keine Implementierung, Commits oder Remote-Aktionen.
```

### Autonomous
<!-- spec-kit-command-id: speckit.autonomous -->
```text
$speckit-autonomous Bearbeite genau requirements/intakes/active/Lastenheft_PL0_Persistence.md im Modus LocalImplementation unter Beachtung aller Abhängigkeiten und Abnahmeregeln. Keine Veröffentlichung, Remote-Aktion, Umgehung, Geheimnisse oder Folgefeatures.
```
<!-- intake-authoring:end -->

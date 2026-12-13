<!-- intake-authoring:begin -->
# A4 · Formeln neu berechnen / Recalculate formulas

[Begriffe und Lieferbedingungen / Terms and delivery conditions](../../roadmap.md) · Formeln und Tabellen / Formulas and sheets

Für Auszubildende ab Jahr 1 genügt eine einfache Rechnung. Der erste Schritt ist die Prüfung der Vorgänger. Zellen speichern double-Werte. Sprachadapter schützen die Tabelle vor fremdem Programmzustand.
Voraussetzung für die Umsetzung / Required before implementation: [PL0_Compiler_VM_Host](../active/Lastenheft_PL0_Compiler_VM_Host.md) + M1.

*First-year learners need only basic arithmetic. Check predecessors first. Cells hold double values. Language adapters isolate the sheet from program state.*

## Auftrag und Grenzen / Scope and limits

**A4-FR** · Werte null oder mehr durch Komma getrennte Ausdrücke vor dem Aufruf aus. Erhalte Zyklenerkennung und AutoCalc. Speichere P-Code nur im Arbeitsspeicher gebunden an Quellhash, Signatur, Optionen und Paketversion. Verwerfe ihn bei Änderungen und Ladewechsel.

*Evaluate zero or more comma-separated expressions before calling. Preserve cycle checks and AutoCalc. Cache code only in memory by source hash, signature, options and package version. Invalidate on edits and loads.*

Ausgenommen sind weitere Arbeiten am Thema „Manueller Debugger“. / *Excluded here: Manual debugger.*

## Übung und Abnahme / Exercise and acceptance

**A4-AC** · PL0.RABATT(A1,B1) mit 100 und 5 liefert beim Beispielpreis mit fünf Prozent Rabatt 95. Nur die Zielzelle erhält das Ergebnis. Fehlerhafte Änderungen nutzen nie alten Code. Ein Zyklus startet keine VM.

*PL0.RABATT(A1,B1) with 100 and 5 gives 95 for a five percent discount. Only the target receives the result. Invalid edits never run stale code. Cycles start no VM.*

```mermaid
flowchart LR
  P["M1 + A3"] --> S["Formeln neu berechnen / Recalculate formulas"]
  S --> T["A4-AC · Vergleich / Check"]
```

Nach den oben genannten Voraussetzungen folgt „Formeln neu berechnen“. Vergleiche anschließend Soll und Ist in A4-AC und halte Abweichungen offen.

*Once the listed prerequisites hold, complete “Recalculate formulas”. Compare expected and actual results in A4-AC and keep differences open.*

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
$speckit-specify Verwende requirements/intakes/active/Lastenheft_PL0_Formula_Integration.md und alle zugehörigen Voraussetzungen. Nur Spezifikation. Keine Implementierung, Commits oder Remote-Aktionen.
```

### Autonomous
<!-- spec-kit-command-id: speckit.autonomous -->
```text
$speckit-autonomous Bearbeite genau requirements/intakes/active/Lastenheft_PL0_Formula_Integration.md im Modus LocalImplementation unter Beachtung aller Abhängigkeiten und Abnahmeregeln. Keine Veröffentlichung, Remote-Aktion, Umgehung, Geheimnisse oder Folgefeatures.
```
<!-- intake-authoring:end -->

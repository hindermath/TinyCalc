<!-- intake-authoring:begin -->
# B6 · Registeränderungen erklären / Explain register changes

[Begriffe und Lieferbedingungen / Terms and delivery conditions](../../roadmap.md) · Formeln und Tabellen / Formulas and sheets

Für Auszubildende ab Jahr 1 genügt eine einfache Rechnung. Der erste Schritt ist die Prüfung der Vorgänger. Zellen speichern double-Werte. Sprachadapter schützen die Tabelle vor fremdem Programmzustand.
Voraussetzung für die Umsetzung / Required before implementation: [RPN_Program_Editor](../active/Lastenheft_RPN_Program_Editor.md) + M3.

*First-year learners need only basic arithmetic. Check predecessors first. Cells hold double values. Language adapters isolate the sheet from program state.*

## Auftrag und Grenzen / Scope and limits

**B6-FR** · Nutze die M3-Schrittschnittstelle im gemeinsamen Manager. Zeige Programmzeile, Haltepunkt, Register vor und nach dem Schritt und Aufrufebene als Text.

*Use M3 stepping in the shared manager. Show line, breakpoint, registers before and after each step and call depth in text.*

Ausgenommen sind weitere Arbeiten am Thema „Ausführung im AutoCalc-Zustand“. / *Excluded here: Debugging in AutoCalc state.*

## Übung und Abnahme / Exercise and acceptance

**B6-AC** · Halte vor 7 ENTER 2 - am Minus an. Nach einem Schritt sind X=5 und LAST X=2. Abbruch verändert weder Rechner noch Arbeitsblatt.

*Break before minus in 7 ENTER 2 -. After one step X=5 and LAST X=2. Cancellation affects neither calculator nor worksheet.*

```mermaid
flowchart LR
  P["M3 + B5"] --> S["Registeränderungen erklären / Explain register changes"]
  S --> T["B6-AC · Vergleich / Check"]
```

Nach den oben genannten Voraussetzungen folgt „Registeränderungen erklären“. Vergleiche anschließend Soll und Ist in B6-AC und halte Abweichungen offen.

*Once the listed prerequisites hold, complete “Explain register changes”. Compare expected and actual results in B6-AC and keep differences open.*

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
$speckit-specify Verwende requirements/intakes/active/Lastenheft_RPN_Debugger.md und alle zugehörigen Voraussetzungen. Nur Spezifikation. Keine Implementierung, Commits oder Remote-Aktionen.
```

### Autonomous
<!-- spec-kit-command-id: speckit.autonomous -->
```text
$speckit-autonomous Bearbeite genau requirements/intakes/active/Lastenheft_RPN_Debugger.md im Modus LocalImplementation unter Beachtung aller Abhängigkeiten und Abnahmeregeln. Keine Veröffentlichung, Remote-Aktion, Umgehung, Geheimnisse oder Folgefeatures.
```
<!-- intake-authoring:end -->

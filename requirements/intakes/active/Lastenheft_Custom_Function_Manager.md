<!-- intake-authoring:begin -->
# A6 · Definitionen gemeinsam verwalten / Manage definitions together

[Begriffe und Lieferbedingungen / Terms and delivery conditions](../../roadmap.md) · Formeln und Tabellen / Formulas and sheets

Für Auszubildende ab Jahr 1 genügt eine einfache Rechnung. Der erste Schritt ist die Prüfung der Vorgänger. Zellen speichern double-Werte. Sprachadapter schützen die Tabelle vor fremdem Programmzustand.
Voraussetzung für die Umsetzung / Required before implementation: [PL0_Persistence](../active/Lastenheft_PL0_Persistence.md) + M1.

*First-year learners need only basic arithmetic. Check predecessors first. Cells hold double values. Language adapters isolate the sheet from program state.*

## Auftrag und Grenzen / Scope and limits

**A6-FR** · Biete sprachabhängige Editoren über einen gemeinsamen Tastaturdialog an. Ermögliche Anlegen, Auswahl, Kompilieren, expliziten Test und Entfernen. Zeige betroffene Referenzen vor destruktiven Änderungen als Text.

*Use one keyboard dialog with language-specific editors. Support creation, selection, compilation, explicit tests and removal. Show affected references as text before destructive edits.*

Ausgenommen sind weitere Arbeiten am Thema „RPN-Editor bis B5“. / *Excluded here: RPN editor until B5.*

## Übung und Abnahme / Exercise and acceptance

**A6-AC** · Teste 3.75 und 3 in den jeweiligen Profilen. Kompilieren startet nichts. Abbruch beim Löschen erhält alle Referenzen. VoiceOver liest die erste Diagnose vor.

*Test 3.75 and 3 in matching profiles. Compilation never starts execution. Cancelling deletion preserves references. VoiceOver reads the first diagnostic.*

```mermaid
flowchart LR
  P["M1 + A5"] --> S["Definitionen gemeinsam verwalten / Manage definitions together"]
  S --> T["A6-AC · Vergleich / Check"]
```

Nach den oben genannten Voraussetzungen folgt „Definitionen gemeinsam verwalten“. Vergleiche anschließend Soll und Ist in A6-AC und halte Abweichungen offen.

*Once the listed prerequisites hold, complete “Manage definitions together”. Compare expected and actual results in A6-AC and keep differences open.*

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
$speckit-specify Verwende requirements/intakes/active/Lastenheft_Custom_Function_Manager.md und alle zugehörigen Voraussetzungen. Nur Spezifikation. Keine Implementierung, Commits oder Remote-Aktionen.
```

### Autonomous
<!-- spec-kit-command-id: speckit.autonomous -->
```text
$speckit-autonomous Bearbeite genau requirements/intakes/active/Lastenheft_Custom_Function_Manager.md im Modus LocalImplementation unter Beachtung aller Abhängigkeiten und Abnahmeregeln. Keine Veröffentlichung, Remote-Aktion, Umgehung, Geheimnisse oder Folgefeatures.
```
<!-- intake-authoring:end -->

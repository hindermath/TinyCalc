<!-- intake-authoring:begin -->
# A3 · Zellcode kontrolliert ausführen / Run cell code under limits

[Begriffe und Lieferbedingungen / Terms and delivery conditions](../../roadmap.md) · Formeln und Tabellen / Formulas and sheets

Für Auszubildende ab Jahr 1 genügt eine einfache Rechnung. Der erste Schritt ist die Prüfung der Vorgänger. Zellen speichern double-Werte. Sprachadapter schützen die Tabelle vor fremdem Programmzustand.
Voraussetzung für die Umsetzung / Required before implementation: [PL0_Function_Catalog](../active/Lastenheft_PL0_Function_Catalog.md) + M1.

*First-year learners need only basic arithmetic. Check predecessors first. Cells hold double values. Language adapters isolate the sheet from program state.*

## Auftrag und Grenzen / Scope and limits

**A3-FR** · Verlange Extended mit führenden ?-Eingaben in Parameterreihenfolge und einer letzten !-Ausgabe im Hauptblock. Verbiete weitere Ein- und Ausgabe auch in Prozeduren. Trenne Kompilieren und Start. Begrenze Schritte und Stack pro Aufruf.

*Require Extended with leading ? inputs in parameter order and one final ! output in the main block. Forbid other I/O including inside procedures. Separate compilation and execution. Limit steps and stack per call.*

Ausgenommen sind weitere Arbeiten am Thema „Interaktive Konsoleneingaben“. / *Excluded here: Interactive console input.*

## Übung und Abnahme / Exercise and acceptance

**A3-AC** · 3.75 funktioniert nur als Float64. Weise nicht endliche Werte, Int32-Überlauf und ungenutzte Eingaben ab. Schleifen und Stacküberlauf enden kontrolliert. Fehler nennen Code, Zeile und Spalte.

*Accept 3.75 only as Float64. Reject non-finite numbers, Int32 overflow and unused input. Stop loops and stack overflow safely. Errors carry code, line and column.*

```mermaid
flowchart LR
  P["M1 + A2"] --> S["Zellcode kontrolliert ausführen / Run cell code under limits"]
  S --> T["A3-AC · Vergleich / Check"]
```

Nach den oben genannten Voraussetzungen folgt „Zellcode kontrolliert ausführen“. Vergleiche anschließend Soll und Ist in A3-AC und halte Abweichungen offen.

*Once the listed prerequisites hold, complete “Run cell code under limits”. Compare expected and actual results in A3-AC and keep differences open.*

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
$speckit-specify Verwende requirements/intakes/active/Lastenheft_PL0_Compiler_VM_Host.md und alle zugehörigen Voraussetzungen. Nur Spezifikation. Keine Implementierung, Commits oder Remote-Aktionen.
```

### Autonomous
<!-- spec-kit-command-id: speckit.autonomous -->
```text
$speckit-autonomous Bearbeite genau requirements/intakes/active/Lastenheft_PL0_Compiler_VM_Host.md im Modus LocalImplementation unter Beachtung aller Abhängigkeiten und Abnahmeregeln. Keine Veröffentlichung, Remote-Aktion, Umgehung, Geheimnisse oder Folgefeatures.
```
<!-- intake-authoring:end -->

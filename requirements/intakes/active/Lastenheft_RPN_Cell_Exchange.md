<!-- intake-authoring:begin -->
# B3 · Zellen und Register verbinden / Exchange cells and registers

[Begriffe und Lieferbedingungen / Terms and delivery conditions](../../roadmap.md) · Formeln und Tabellen / Formulas and sheets

Für Auszubildende ab Jahr 1 genügt eine einfache Rechnung. Der erste Schritt ist die Prüfung der Vorgänger. Zellen speichern double-Werte. Sprachadapter schützen die Tabelle vor fremdem Programmzustand.
Voraussetzung für die Umsetzung / Required before implementation: [RPN_Calculator_TUI](../active/Lastenheft_RPN_Calculator_TUI.md) + M2.

*First-year learners need only basic arithmetic. Check predecessors first. Cells hold double values. Language adapters isolate the sheet from program state.*

## Auftrag und Grenzen / Scope and limits

**B3-FR** · Übernimm einen endlichen Zellwert nach X. Schreibe X nur nach ausdrücklichem Auftrag über die normale Zellbearbeitung zurück. Zeige Rundung und Überschreiben einer Formel vorab an.

*Copy a finite cell value to X. Write X back only on request through normal cell editing. Preview rounding and formula replacement.*

Ausgenommen sind weitere Arbeiten am Thema „Automatischer Zellzugriff“. / *Excluded here: Implicit sheet access.*

## Übung und Abnahme / Exercise and acceptance

**B3-AC** · Lies 3.75, verdopple den Wert und übertrage 7.5. Abbruch, Textzellen und ein nicht darstellbarer Wert lassen das Blatt unverändert.

*Read 3.75, double it and transfer 7.5. Cancellation, text cells and unrepresentable values preserve the sheet.*

```mermaid
flowchart LR
  P["M2 + B2"] --> S["Zellen und Register verbinden / Exchange cells and registers"]
  S --> T["B3-AC · Vergleich / Check"]
```

Nach den oben genannten Voraussetzungen folgt „Zellen und Register verbinden“. Vergleiche anschließend Soll und Ist in B3-AC und halte Abweichungen offen.

*Once the listed prerequisites hold, complete “Exchange cells and registers”. Compare expected and actual results in B3-AC and keep differences open.*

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
$speckit-specify Verwende requirements/intakes/active/Lastenheft_RPN_Cell_Exchange.md und alle zugehörigen Voraussetzungen. Nur Spezifikation. Keine Implementierung, Commits oder Remote-Aktionen.
```

### Autonomous
<!-- spec-kit-command-id: speckit.autonomous -->
```text
$speckit-autonomous Bearbeite genau requirements/intakes/active/Lastenheft_RPN_Cell_Exchange.md im Modus LocalImplementation unter Beachtung aller Abhängigkeiten und Abnahmeregeln. Keine Veröffentlichung, Remote-Aktion, Umgehung, Geheimnisse oder Folgefeatures.
```
<!-- intake-authoring:end -->

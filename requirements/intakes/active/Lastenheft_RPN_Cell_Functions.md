<!-- intake-authoring:begin -->
# B8 · RPN-Zellfunktionen ausführen / Run RPN cell functions

[Begriffe und Lieferbedingungen / Terms and delivery conditions](../../roadmap.md) · Formeln und Tabellen / Formulas and sheets

Für Auszubildende ab Jahr 1 genügt eine einfache Rechnung. Der erste Schritt ist die Prüfung der Vorgänger. Zellen speichern double-Werte. Sprachadapter schützen die Tabelle vor fremdem Programmzustand.
Voraussetzung für die Umsetzung / Required before implementation: [RPN_Formula_Integration](../active/Lastenheft_RPN_Formula_Integration.md) + M3.

*First-year learners need only basic arithmetic. Check predecessors first. Cells hold double values. Language adapters isolate the sheet from program state.*

## Auftrag und Grenzen / Scope and limits

**B8-FR** · Verbinde RPN.Name mit A0, Katalog, JSON 2, Manager und Debugger. Ordne bis zu vier endliche Float64-Argumente von links nach rechts dem frischen Stapel zu, das letzte liegt in X. Liefere genau X. Erhalte Zyklenerkennung und Budget.

*Connect RPN.Name to A0, catalog, JSON 2, manager and debugger. Push up to four finite Float64 arguments left to right on a fresh stack with the last in X. Return only X. Keep cycle checks and budget.*

Ausgenommen sind weitere Arbeiten am Thema „Implizite Zelländerungen“. / *Excluded here: Implicit cell writes.*

## Übung und Abnahme / Exercise and acceptance

**B8-AC** · RPN.DIFF(7,2) mit Minus liefert auch nach erneutem Laden 5. PL0.DIFF bleibt unabhängig. Fünf Argumente oder ein Zyklus starten nichts. Interaktive Register bleiben unverändert.

*RPN.DIFF(7,2) with subtraction returns 5 even after reload. PL0.DIFF stays independent. Five arguments or a cycle start nothing. Interactive registers remain intact.*

```mermaid
flowchart LR
  P["M3 + B7"] --> S["RPN-Zellfunktionen ausführen / Run RPN cell functions"]
  S --> T["B8-AC · Vergleich / Check"]
```

Nach den oben genannten Voraussetzungen folgt „RPN-Zellfunktionen ausführen“. Vergleiche anschließend Soll und Ist in B8-AC und halte Abweichungen offen.

*Once the listed prerequisites hold, complete “Run RPN cell functions”. Compare expected and actual results in B8-AC and keep differences open.*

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
$speckit-specify Verwende requirements/intakes/active/Lastenheft_RPN_Cell_Functions.md und alle zugehörigen Voraussetzungen. Nur Spezifikation. Keine Implementierung, Commits oder Remote-Aktionen.
```

### Autonomous
<!-- spec-kit-command-id: speckit.autonomous -->
```text
$speckit-autonomous Bearbeite genau requirements/intakes/active/Lastenheft_RPN_Cell_Functions.md im Modus LocalImplementation unter Beachtung aller Abhängigkeiten und Abnahmeregeln. Keine Veröffentlichung, Remote-Aktion, Umgehung, Geheimnisse oder Folgefeatures.
```
<!-- intake-authoring:end -->

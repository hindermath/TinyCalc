<!-- intake-authoring:begin -->
# A0 · Zellfunktionen austauschbar machen / Make cell functions replaceable

[Begriffe und Lieferbedingungen / Terms and delivery conditions](../../roadmap.md) · Formeln und Tabellen / Formulas and sheets

Für Auszubildende ab Jahr 1 genügt eine einfache Rechnung. Der erste Schritt ist die Prüfung der Vorgänger. Zellen speichern double-Werte. Sprachadapter schützen die Tabelle vor fremdem Programmzustand.
Voraussetzung für die Umsetzung / Required before implementation: [Secure-Development-Hardening](../active/Lastenheft_Secure-Development-Hardening.md) + M1.

*First-year learners need only basic arithmetic. Check predecessors first. Cells hold double values. Language adapters isolate the sheet from program state.*

## Auftrag und Grenzen / Scope and limits

**A0-FR** · Der Formelauswerter verarbeitet bisher eingebaute Funktionen. Definiere eine Schnittstelle für Namensraum, Argumentliste, Abbruch und Wert oder Diagnose. Wähle den Anbieter nach PL0 oder RPN. Erkläre Abhängigkeitsumkehr, Adapter und Strategie am Beispiel in XML und Lernhilfe.

*The evaluator handles built-ins. Define an interface for namespace, arguments, cancellation and value or diagnostic. Select a provider by PL0 or RPN. Explain dependency inversion, adapters and strategy in XML and learner help.*

Ausgenommen sind weitere Arbeiten am Thema „Reale Laufzeiten“. / *Excluded here: Real runtimes.*

## Übung und Abnahme / Exercise and acceptance

**A0-AC** · Zwei Testanbieter liefern für denselben Namen unterschiedliche Ergebnisse. Unbekannte Präfixe starten keinen Anbieter. Bestehende Formeln laufen ohne installierten Anbieter.

*Two test providers return different results for the same name. An unknown prefix starts neither. Existing formulas work without providers.*

```mermaid
flowchart LR
  P["M1 + TC1-04"] --> S["Zellfunktionen austauschbar machen / Make cell functions replaceable"]
  S --> T["A0-AC · Vergleich / Check"]
```

Nach den oben genannten Voraussetzungen folgt „Zellfunktionen austauschbar machen“. Vergleiche anschließend Soll und Ist in A0-AC und halte Abweichungen offen.

*Once the listed prerequisites hold, complete “Make cell functions replaceable”. Compare expected and actual results in A0-AC and keep differences open.*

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
$speckit-specify Verwende requirements/intakes/active/Lastenheft_Custom_Cell_Function_Architecture.md und alle zugehörigen Voraussetzungen. Nur Spezifikation. Keine Implementierung, Commits oder Remote-Aktionen.
```

### Autonomous
<!-- spec-kit-command-id: speckit.autonomous -->
```text
$speckit-autonomous Bearbeite genau requirements/intakes/active/Lastenheft_Custom_Cell_Function_Architecture.md im Modus LocalImplementation unter Beachtung aller Abhängigkeiten und Abnahmeregeln. Keine Veröffentlichung, Remote-Aktion, Umgehung, Geheimnisse oder Folgefeatures.
```
<!-- intake-authoring:end -->

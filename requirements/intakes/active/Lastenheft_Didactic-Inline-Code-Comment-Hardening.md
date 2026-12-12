<!-- intake-authoring:begin -->
# TC1-03 · Rechenwege erklären / Explain formula evaluation

[Begriffe und Lieferbedingungen / Terms and delivery conditions](../../roadmap.md) · Formeln und Tabellen / Formulas and sheets

Für Auszubildende ab Jahr 1 genügt eine einfache Rechnung. Der erste Schritt ist die Prüfung der Vorgänger. Die vorhandene Terminalanwendung ist Ausgangspunkt.
Voraussetzung für die Umsetzung / Required before implementation: [Rename_MicroCalc_TinyCalc](../active/Lastenheft_Rename_MicroCalc_TinyCalc.md).

*First-year learners need only basic arithmetic. Check predecessors first. Start from the existing terminal application.*

## Auftrag und Grenzen / Scope and limits

**TC1-03-FR** · Beschreibe Abhängigkeiten, Reihenfolge und Abbruch der Formelauswertung in XML und kurzen Warum-Kommentaren.

*Explain dependencies, order and termination in XML and short rationale comments.*

Ausgenommen sind weitere Arbeiten am Thema „Neue Funktionen“. / *Excluded here: New functions.*

## Übung und Abnahme / Exercise and acceptance

**TC1-03-AC** · Verfolge eine zyklische Referenz in Code und Lernhilfe. Die Erklärung nennt den Abbruchgrund und ändert kein Zellverhalten.

*Trace a cycle in code and learner help. Explain termination without changing cells.*

```mermaid
flowchart LR
  P["TC1-02"] --> S["Rechenwege erklären / Explain formula evaluation"]
  S --> T["TC1-03-AC · Vergleich / Check"]
```

Nach den oben genannten Voraussetzungen folgt „Rechenwege erklären“. Vergleiche anschließend Soll und Ist in TC1-03-AC und halte Abweichungen offen.

*Once the listed prerequisites hold, complete “Explain formula evaluation”. Compare expected and actual results in TC1-03-AC and keep differences open.*

## Nachweis / Evidence

**Mac-first · 2026-12-13** — Verbindlich ist macOS auf Apple Silicon mit .NET 11 und C# 15. Rider ist primär, VS Code optional. Windows, WSL2/Ubuntu und Linux sind optionale Kompatibilitätsprüfungen. Fehlende oder fehlgeschlagene Läufe dokumentieren. Sicherheits-, Integritäts- und Lieferkettenprüfungen bleiben unabhängig vom Runner Pflicht.

*Require macOS on Apple Silicon with .NET 11 and C# 15. Prefer Rider. VS Code is optional. Windows, WSL2/Ubuntu and Linux compatibility checks are optional. Report missing or failed runs. Security, integrity and supply-chain checks remain mandatory on any runner.*

Liefere den betroffenen Entwurf, Testfälle und eine zweisprachige Erklärung mit Revision, Eingabe, Soll, Ist und Grenze des Nachweises. Prüfe fehlerhafte Eingaben und Abbruch ohne Datenverlust. Keine privaten Daten in Beispielen oder Protokollen. Nutze den [Prüfrahmen](../../consolidation.md) einschließlich Sicherheits- und Barrierefreiheitsregeln. Das Manifest entscheidet über den Status.

*Deliver the affected design, tests and a bilingual explanation with revision, input, expected and actual results and evidence limits. Check invalid input and cancellation without data loss. Keep private data out of examples and logs. Apply the linked security and accessibility checks. The manifest determines status.*

## Fortgeltende Details / Retained details

**Erstellt:** 2026-06-05\
**Betrifft:** `src/`, relevante TUI-/Engine-Test-Helfer in `tests/`, sowie Evidence-/Guide-Oberflaechen, wenn sie durch den Lauf beruehrt werden.

## 1. Ziel / Goal

Deutsch:
TinyCalc ist ein Lernprojekt fuer Tabellenkalkulationslogik und TUI-Bedienung. XML-Kommentare bleiben die primaere API- und DocFX-Erklaerung. Dieses Lastenheft ergaenzt kurze Code-nahe Kommentare dort, wo Lernende oder Maintainer sonst nicht erkennen, warum eine Engine-, Formel-, Recalc-, Textoverflow- oder TUI-Entscheidung so umgesetzt wurde.

English:
TinyCalc is a learning project for spreadsheet logic and TUI interaction. XML comments remain the primary API and DocFX explanation. This requirements document adds short code-near comments where learners or maintainers would otherwise not see why an engine, formula, recalculation, text-overflow, or TUI decision was implemented in that way.

## 2. Vorkenntnisse und Begriffe / Prior Knowledge and Terms

Deutsch:
Lernende sollen einfache C#-Methoden, Bedingungen und Schleifen lesen koennen. Spezielle Vorkenntnisse ueber Tabellenkalkulations-Engines, Terminal.Gui oder DocFX sind nicht erforderlich. Die folgenden Begriffe gelten im weiteren Dokument:

- Eine **Zelle (Cell)** ist ein einzelnes Feld der Tabelle. Sie kann Text, eine Zahl oder eine Formel enthalten.
- Eine **Formel (Formula)** ist ein Ausdruck in einer Zelle, der aus Werten oder anderen Zellen ein Ergebnis berechnet.
- **Neuberechnung (Recalc)** bedeutet, dass TinyCalc Formeln nach einer Aenderung erneut auswertet und abhaengige Ergebnisse aktualisiert.
- **Textueberlauf (Textoverflow)** bedeutet, dass langer Zelltext optisch in freie Nachbarzellen hineinragt, ohne deren gespeicherten Inhalt zu veraendern.
- Ein **Bereich (Range)** ist eine zusammenhaengende Gruppe von Zellen.
- Das **Laufzeitverhalten (Runtime-Verhalten)** beschreibt, was das ausgefuehrte Programm tut. Dieser Kommentar-Lauf darf es nicht veraendern.
- Eine **Programmierschnittstelle (API)** sind oeffentlich nutzbare Typen und Funktionen, ueber die andere Programmteile TinyCalc verwenden.
- **XML-Kommentare** sind strukturierte C#-Dokumentationskommentare fuer oeffentliche APIs. **DocFX** erzeugt daraus die API-Dokumentation.
- Eine **TUI** ist eine textbasierte Benutzeroberflaeche im Terminal.
- **A11Y** ist eine Kurzform fuer Barrierefreiheit. Die Zeichen zwischen `A` und `Y` werden durch die Zahl `11` ersetzt.
- **CEFR B2** bezeichnet ein mittleres Sprachniveau des Gemeinsamen Europaeischen Referenzrahmens. Texte auf diesem Niveau sollen klar und ohne unnoetig komplizierte Saetze verstaendlich sein.
- Ein **Proof-Pfad** ist der dokumentierte Test- oder Evidence-Weg, mit dem eine Aussage nachvollziehbar belegt wird.
- **Spec Kit** ist der geregelte Arbeitsablauf, der dieses Lastenheft schrittweise in Spezifikation, Plan, Aufgaben und Umsetzung ueberfuehrt. Jeder Schritt benoetigt seine eigene Freigabe oder die zuvor festgelegte Ausfuehrungsberechtigung.

English:
Learners should be able to read simple C# methods, conditions, and loops. No specialist knowledge of spreadsheet engines, Terminal.Gui, or DocFX is required. The following terms apply throughout this document:

- A **cell** is one field in the spreadsheet. It can contain text, a number, or a formula.
- A **formula** is an expression in a cell that calculates a result from values or other cells.
- **Recalculation (Recalc)** means that TinyCalc evaluates formulas again after a change and updates dependent results.
- **Text overflow** means that long cell text is displayed across empty neighbouring cells without changing their stored content.
- A **range** is a connected group of cells.
- **Runtime behaviour** describes what the running program does. This comment-only run must not change it.
- An **application programming interface (API)** is the set of public types and functions through which other program parts use TinyCalc.
- **XML comments** are structured C# documentation comments for public APIs. **DocFX** uses them to generate the API documentation.
- A **TUI** is a text-based user interface in a terminal.
- **A11Y** is a short form of accessibility. The number `11` replaces the letters between `A` and `Y`.
- **CEFR B2** is an intermediate language level in the Common European Framework of Reference. Text at this level should be clear and understandable without unnecessarily complex sentences.
- A **proof path** is the documented test or evidence route that makes a statement verifiable.
- **Spec Kit** is the governed workflow that turns this intake into a specification, plan, tasks, and implementation step by step. Each step needs its own approval or previously defined execution authority.

## 3. Scope

Deutsch - im Scope:
- Formula-, Cell-, Recalc-, Textoverflow- und Range-Flows;
- TUI-Interaktionspfade und Status-/Fehlergrenzen;
- Test-Helfer fuer Engine- und TUI-Proofs;
- vorhandene Kommentare, die im geprueften Bereich veraltet, trivial oder irrefuehrend sind.

Deutsch - nicht im Scope:
- keine Runtime-Verhaltensaenderung;
- keine neue Tabellenkalkulationsfunktion;
- keine breite TUI-Migration;
- keine flaechenhafte Kommentierung jeder Methode;
- keine DocFX-Regeneration, solange nur `//`- oder `/* */`-Kommentare ohne XML-Kommentar- oder API-Aenderung betroffen sind.

English - in scope:
- formula, cell, recalculation, text-overflow, and range flows;
- TUI interaction paths and status or error boundaries;
- test helpers for engine and TUI proof paths;
- existing comments in the reviewed area that are outdated, trivial, or misleading.

English - out of scope:
- no runtime behaviour change;
- no new spreadsheet function;
- no broad TUI migration;
- no blanket commenting of every method;
- no DocFX regeneration while only `//` or `/* */` comments change and no XML comment or API changes are involved.

## 4. Kommentar-Intensitaet / Comment Intensity

Deutsch:
- 1 bis 3 Zeilen vor einem nicht-trivialen Block reichen im Regelfall.
- Mehrzeilig nur bei komplexen Engine-/TUI-Flows, historischen Calc-Abweichungen, Sicherheits-/A11Y-Randbedingungen oder Test-Proof-Pfaden.
- Kommentare erklaeren Warum, Trade-off, Randbedingung, historische Abweichung oder Proof-Grenze.
- Keine Kommentare, die nur offensichtlichen Code nacherzaehlen.
- German-first/English-second und CEFR-B2 fuer didaktische Erklaerbloecke.

English:
- One to three lines before a non-trivial block are normally sufficient.
- Use more lines only for complex engine or TUI flows, historical Calc differences, security or accessibility constraints, or test proof paths.
- Comments explain why, a trade-off, a constraint, a historical difference, or a proof boundary.
- Do not add comments that only repeat obvious code.
- Use German first, English second, and CEFR B2 language for didactic explanation blocks.

## 5. Review-Modell / Review Model

Deutsch:
- `CommentAdequate`: vorhandene Kommentare reichen.
- `CommentNeeded`: nicht-triviale Logik braucht eine kurze didaktische Erklaerung.
- `NoCommentNeeded`: Code ist selbsterklaerend; ein Kommentar waere Rauschen.
- `UpdateExistingComment`: vorhandener Kommentar ist veraltet oder zu ungenau.
- `FollowUpHardening`: beim Review wurde ein echtes Code-, Test- oder Architekturproblem sichtbar, das nicht in diesen Kommentar-Lauf gehoert.

English:
- `CommentAdequate`: the existing comments are sufficient.
- `CommentNeeded`: non-trivial logic needs a short didactic explanation.
- `NoCommentNeeded`: the code is self-explanatory, so a comment would add noise.
- `UpdateExistingComment`: an existing comment is outdated or too imprecise.
- `FollowUpHardening`: the review exposed a real code, test, or architecture problem that is outside this comment-only run.

## 6. Akzeptanzkriterien / Acceptance Criteria

Deutsch:
- Das Lastenheft nennt die benoetigten Vorkenntnisse und erklaert seine Fachbegriffe vor ihrer normativen Verwendung.
- Alle normativen Scope-, Review- und Abnahmeregeln liegen gleichwertig auf Deutsch und Englisch vor.
- Feature-Evidence dokumentiert gepruefte Dateien oder Flow-Bereiche, Entscheidung, Kommentarbedarf, Aenderung und Follow-up-Grenzen.
- Neue oder geaenderte didaktische Kommentare bleiben kurz und fachlich nuetzlich.
- Veraltete Kommentare in geprueften Bereichen werden aktualisiert oder entfernt.
- Agent-Guidance haelt die Regel fuer kuenftige neue oder geaenderte nicht-triviale Logik fest.
- XML-Kommentar- oder API-Aenderungen ziehen den normalen DocFX-/A11Y-Nachweispfad nach sich.

English:
- The requirements document states the required prior knowledge and explains specialist terms before using them normatively.
- All normative scope, review, and acceptance rules are equivalent in German and English.
- Feature evidence records the reviewed files or flow areas, the decision, the comment need, the change, and follow-up boundaries.
- New or changed didactic comments remain short and technically useful.
- Outdated comments in reviewed areas are updated or removed.
- Agent guidance retains the rule for future new or changed non-trivial logic.
- XML comment or API changes trigger the normal DocFX and accessibility evidence path.

<!-- intake-authoring:prompts -->
## Getrennte Folgeaufträge / Separate follow-up requests

Spec Kit führt von der Anforderung zur Spezifikation. Wähle erst nach Prüfung der Reihenfolge und eigenem Auftrag eine Alternative. Specify beschreibt das Feature. Autonomous bearbeitet genau dieses Feature lokal.

*Spec Kit turns a requirement into a specification. Check order and obtain a separate request before choosing. Specify describes the feature. Autonomous handles that single feature locally.*

### Specify
<!-- spec-kit-command-id: speckit.specify -->
```text
$speckit-specify Verwende requirements/intakes/active/Lastenheft_Didactic-Inline-Code-Comment-Hardening.md und alle zugehörigen Voraussetzungen. Nur Spezifikation. Keine Implementierung, Commits oder Remote-Aktionen.
```

### Autonomous
<!-- spec-kit-command-id: speckit.autonomous -->
```text
$speckit-autonomous Bearbeite genau requirements/intakes/active/Lastenheft_Didactic-Inline-Code-Comment-Hardening.md im Modus LocalImplementation unter Beachtung aller Abhängigkeiten und Abnahmeregeln. Keine Veröffentlichung, Remote-Aktion, Umgehung, Geheimnisse oder Folgefeatures.
```
<!-- intake-authoring:end -->

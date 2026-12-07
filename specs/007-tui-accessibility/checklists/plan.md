# Planungsprüfung / Planning Review

**Datum / Date:** 2026-10-12. Prüfung durch planenden Agenten; keine menschliche Freigabe, keine Produktabnahme.

*Reviewed by the planning agent; not human approval or product acceptance.*

**Durchführungshinweise präzisiert / Verification instructions refined:** 2026-10-18. Die Häkchen bewerten Dokumentenqualität, nicht die Ausführung der beschriebenen Produktprüfungen.

*Checked items assess document quality, not execution of the described product verification.*

- [x] PL-001 Vollständige zehn Anforderungen, acht Abnahmen und 17 Familien erhalten.
  Durchführungshinweis: Die Plan-Traceability gegen alle zehn R-IDs, acht AK und 17 Familien der Spec prüfen. Bestanden, wenn jede Pflicht einen geplanten Prüfpfad besitzt und keine Familie, Alias- oder Grenzpflicht durch eine Auswahl ersetzt wird.
  *Verification instructions: Compare plan traceability with all specification requirements, criteria and families; require planned verification for every obligation without narrowing paths.*
- [x] PL-002 Revidiertes CQ-001 und bestehendes CQ-002 einheitlich übernommen.
  Durchführungshinweis: CQ-001/CQ-002 in Spec, Plan, Research, Quickstart und Contracts vergleichen. Bestanden bei gleicher Hostwahlregel, vollständigem Nachweis je Hostwechsel und unmittelbarer Aktionsansage ohne Leseschritte. Technische Machbarkeit wird im nativen Lauf geprüft.
  *Verification instructions: Compare both decisions across all design artefacts. Require a consistent host choice, a complete affected rerun after host changes and unchanged speech obligations. Verify feasibility in the native run.*
- [x] PL-003 Reale Architekturpfade benannt.
  Durchführungshinweis: Benannte Klassen/Dateien im Repository öffnen und Rollen prüfen: TuiSession für produktive Interaktion, Program für Start/Smoke, Core unabhängig. Bestanden ohne erfundene APIs, zweite Test-Fachlogik oder unnötiges Zusatzprojekt.
  *Verification instructions: Inspect named implementation files and their actual roles. Require existing interaction/lifecycle/domain separation without invented APIs, duplicate test logic or unnecessary projects.*
- [x] PL-004 Native Machbarkeit vor breiter Korrektur.
  Durchführungshinweis: In der Ausführungsfolge das native Machbarkeitsgate vor breiter Korrektur suchen. Bestanden, wenn Beobachtung/Erwartung und Fail/Open-Stopp bei fehlender unmittelbarer Ansage vorgesehen sind; hier keine Sitzung starten.
  *Verification instructions: Check that native feasibility precedes broad corrections and specifies observation, expectation and failure handling. Review the plan only; do not start a reader session.*
- [x] PL-005 B01 ohne End-Regressionsweg geplant.
  Durchführungshinweis: UiContractActions.FinishTyping und geplanten neuen Tippweg vergleichen. Bestanden, wenn der neue Test Folgezeichen ohne End sendet, VO aus/an trennt und zuerst beobachtbar rot sein soll; keine Ursache aus dem Helfer ableiten.
  *Verification instructions: Compare the existing helper with planned direct typing. Require no inserted End, separate reader states and observable initial failure without assuming causality.*
- [x] PL-006 Versionsneutraler Preflight und Versionsregeln geplant.
  Durchführungshinweis: Projektdeklarationen, vier Locks und genehmigte Pin-Entscheidung als geplante Preflight-Quellen identifizieren. Bestanden bei neutralem Vergleich, Locked Restore erst nach Auftrag, Vollgates bei Drift und korrekter Versions-/Buildzählerregel; jetzt nichts bauen oder upgraden.
  *Verification instructions: Identify dependency approval and lock sources. Require neutral comparison, later authorised locked restore, complete drift gates and version discipline; run no build or upgrade now.*
- [x] PL-007 Quellen-/Archivpfad-Befund sichtbar.
  Durchführungshinweis: Den festen aktiven Intake-Pfad im Validator und die aktuelle Archivquelle read-only prüfen. Bestanden, wenn der Plan eindeutige lifecycle-feste Auflösung mit Positiv-/Negativtests vorsieht und weder den Hashschutz noch Governance durch einen Workaround umgeht.
  *Verification instructions: Inspect the validator's active path and archived source. Require unique lifecycle-aware resolution with positive/negative tests, retaining hashes and governance.*
- [x] PL-008 Vollständige Matrix und additive IDs geplant.
  Durchführungshinweis: Alle bestehenden IDs und acht neuen Designanker in Contracts gegen Plan/Data Model prüfen. Bestanden bei additiver Einzelweg-/Plattformzuordnung, unabhängigem Nenner und unveränderter Impact-Matrix; Designanker sind keine ausgeführten Resultate.
  *Verification instructions: Compare existing IDs and all eight design anchors across contracts, plan and model. Require additive individual-path mappings and unchanged impact rules without treating anchors as execution.*
- [x] PL-009 TDD, Coverage und Nachweisintegrität getrennt.
  Durchführungshinweis: Teststrategie auf kompilierbares Rot, minimale grüne Korrektur und Vollregression prüfen. Bestanden bei getrennter 70/80-Prozent-Changed-Code-Regel, 100-Prozent-Pflichtwegen und Negativfällen für Skip, Drift, Hashmanipulation und geschwächte Orakel.
  *Verification instructions: Review the red/green/regression sequence, independent coverage obligations and negative proof-integrity cases. Line coverage cannot replace complete path coverage.*
- [x] PL-010 Security-/Architektur-/Regulierungsanwendbarkeit aufgezeichnet.
  Durchführungshinweis: Jede Gatezeile im Constitution Check auf Applicable/N/A/Open, Begründung und erwarteten Evidenzpfad prüfen. Bei offenen Punkten Owner, Folgeaktion und Wiedervorlage verlangen; regulatorische Aussagen nur aus bestehender Security-Evidenz übernehmen.
  *Verification instructions: Inspect every constitution gate for applicability, rationale and evidence path. Require owned follow-up for gaps and preserve the existing regulatory evidence source.*
- [x] PL-011 Skript-/Agentenparität bedingt geplant.
  Durchführungshinweis: Für geplante Skriptänderungen Bash/PowerShell, Verb-Noun, Hilfe/Manpage und native Verifikation je Variante suchen. Guidance-/Templateparität nur bei tatsächlichem Regeltrigger verlangen; Bestanden ohne einseitige Regelpflege oder unnötige Governanceänderung.
  *Verification instructions: Check conditional paired scripting, help and native verification. Require atomic guidance parity only when shared rules actually change.*
- [x] PL-012 Dokumentation, Sprachen und A11Y abgegrenzt.
  Durchführungshinweis: Documentation Impact, Leserpfad und betroffene Hilfen/Nachweise prüfen. Bestanden bei DE/EN-B2, klarer DocFX-Regeneration samt Snapshot/axe/lynx und separat protokollierten nativen Kriterien; Incomplete bleibt unvollständig.
  *Verification instructions: Review documentation scope and reader path. Require bilingual accessible docs, matching HTML verification and separate native proof with incomplete outcomes retained.*
- [x] PL-013 Permission- und Seriengrenzen erhalten.
  Durchführungshinweis: Plan/Quickstart auf erlaubte jetzige Aktionen und spätere Freigaben lesen; Git-Diff auf Produkt/Intake/Serie prüfen. Bestanden, wenn Dokumentenarbeit keine Tests/Implementierung/Provideraktion startet; der vorangestellte Commit ist durch den Auftrag vom 18.10.2026 separat erlaubt.
  *Verification instructions: Review present versus future authority and changed paths. Documentation work starts no product or provider execution; the preceding local commit has separate authority from the 18 October request.*
- [x] PL-014 Statistik ohne Dirty-Guard-Bypass geplant.
  Durchführungshinweis: Ledgerdatum/-reihenfolge und letzte Gesamtstatistik prüfen; Renderer-Vorschau mit gebundenem Quellencommit vergleichen. Bestanden ohne Dirty-Guard-Bypass, Selbstreferenz-Commit oder Darstellung der 80/125-Referenzen als gemessene Arbeitszeit.
  *Verification instructions: Review ledger chronology and generated source binding. Reject dirty-guard bypass, self-reference commits or reference baselines presented as measured effort.*

## Nachprüfung der Durchführungshinweise / Verification Instruction Recheck

18.10.2026, Basis `f373437`, Prüfung durch den bearbeitenden Agenten, kein unabhängiger Produktreview. Pass bedeutet hier Dokumentenkonsistenz nach Korrektur, nicht ausgeführte Produktprüfung. Owner verbleibender Produkt-/Plattformnachweise: Thorsten, Wiedervorlage vor Umsetzung/finalem Kandidaten.

*Authoring-agent document review, not independent product acceptance. Passing rows establish corrected document consistency only; Thorsten owns future execution before implementation/final acceptance.*

| Prüfpunkt / Item | Ergebnis und Beleg / Result and evidence |
|---|---|
| PL-001 | Pass — Plan-Traceability gegen zehn R/acht AK/17 Familien abgeglichen / complete plan mapping checked. |
| PL-002 | Pass — Zwei CQ-Antworten durch Spec/Plan/Research/Contracts/Quickstart erhalten / both decisions retained across design files. |
| PL-003 | Pass — Program/TuiSession/Core und produktiver Testadapter statisch geprüft / actual existing architecture reviewed. |
| PL-004 | Pass — Frühes natives Gate und unabhängige Fokus-/Sprachzuordnung präzisiert / early feasibility and actual observation clarified. |
| PL-005 | Pass — FinishTyping sendet End; neue Insert-Orakel ohne Navigation, Overwrite separat / direct typing and separate overwrite obligations. |
| PL-006 | Pass — Vier Lock-Hashes/Pin 2.4.17/net10.0 lesend bestätigt, kein Restore/Produkt-Pass / current inspected declarations without execution claims. |
| PL-007 | Pass — Fester aktiver Pfad bestätigt; Bash delegiert an PS, gemeinsame Quellenkorrektur geplant / verified shared-engine archive-path repair design. |
| PL-008 | Pass — Acht Designanker bleiben additiv; Expansion jetzt vor Produktcode eingeordnet / all anchors retained with binding before code. |
| PL-009 | Pass — Rot/Grün/Refactor und 70/80/100-Prozent-Pflichten getrennt; Orakel vor Korrektur / test-first and independent coverage gates. |
| PL-010 | Pass — Planmatrix: Begründung/Evidencepfad, Open-Owner und Wiedervorlage; keine neue Rechtsentscheidung / applicability and follow-up retained. |
| PL-011 | Pass — Bash/PS/Hilfe/Manpage/native Parität bei Änderung; keine gemeinsame Regel geändert / conditional parity without guidance changes. |
| PL-012 | Pass — Lokaler DocFX-Pin und nicht veröffentlichte 007-Quellen benannt; 3.1.2 separat / current documentation tooling and proof boundaries. |
| PL-013 | Pass — Aktueller Auftrag: nur Dokumentenkorrekturen, keine Implementierung oder Lieferung / current document-only authority. |
| PL-014 | Pass — Ledger/Vorschau und historischer Gesamtblock getrennt; kein Render-Bypass / historical generated metrics distinguished from current review. |

## Ergebnis / Result

14/14 Planungsprüfpunkte erfüllt. Keine unbeantwortete fachliche Entscheidung oder beantragte Verfassungsausnahme. Native Machbarkeit, Validatorreparatur und Produkt-/Plattformnachweise sind zukünftige Ausführungsgates, sämtlich `Not Assessed` in diesem Lauf. Ownerprüfung und separater Umsetzungsauftrag bleiben erforderlich; kein Tasks-/Implementierungs- oder Lieferkommando gestartet.

*All fourteen planning checks are covered. No unresolved product decision or constitutional exception is requested. Native feasibility, validator repair and product/platform proof remain future unassessed gates. Owner review and separate execution authority remain required; no next workflow command has started.*

## Governance-Nachprüfung 2026-10-21 / Governance Recheck 2026-10-21

Frühere Checkboxen und Ergebnisse bleiben historische Dokumentenprüfungen. Die folgenden neuen Punkte sind bis zum unabhängigen Review offen, keine Produktabnahme.

*Earlier checks remain historical document reviews. New checks below are pending independent review, not product acceptance.*

- [x] GOV007-01 Sind GA-007-01–03 in Spec, Plan und T003/T005/T047/T048 vollständig abgebildet? Durchführung: Quellen 3.4.4/0.1.5 und alle 50 Kontroll-IDs mit der Impact-Matrix vergleichen; Statusachsen, Metadatenpflicht und Nachweisgrenzen prüfen. Bestanden nur ohne ausgelassene Kontrolle oder übertragene Produkt-Erfüllung.
  *Are GA-007-01–03 fully mapped? Compare checked sources and all 50 IDs with the impact map, status axes, metadata and proof boundaries. Pass only without missing controls or transferred product fulfilment.*
- [x] GOV007-02 Bleiben Intake, CQ-001/CQ-002, zehn Anforderungen, acht Kriterien, 17 Familien und mindestens 364 Wege je Plattform erhalten? Durchführung: Diff und Quellenhashes prüfen, 60 offene Aufgaben zählen; historische Abnahmen und fehlende native Nachweise nicht umdeuten. Ein Dokumenten-Pass bestätigt keine Screenreader-Kompatibilität.
  *Are intake, clarified decisions and the complete baseline preserved? Check diffs/hashes and 60 unchecked tasks; do not reinterpret history or missing native evidence. A document pass proves no screenreader compatibility.*

Dokumentennachprüfung am 21.10.2026 durch den unabhängigen Reviewer: GOV007-01 und GOV007-02 nach Korrektur IR001 erfüllt. Nur Dokumentenqualität, keine Umsetzung oder Produkt-/Screenreader-Abnahme. Hashgebundener Nachweis: `specs/intake-authoring-operations/44f5901d-e5d9-42b8-b975-4693195d034f/independent-review.json`.

*Independent document recheck on 21 October 2026: both new checks passed after correction IR001. This confirms document quality only, not implementation or product/screenreader acceptance. The separate review evidence binds the final source hashes.*

## Dokumentennachprüfung 2026-11-30 / Document Recheck 2026-11-30

- [x] GOV007-03 Aktuelle Governance- und Umgebungsbindung ist additiv abgedeckt.
  Durchführung am 30.11.2026: damaliges SDK und Zielframework (net10.0), Assurance-Vertrag und
  GA-007-04 mit T003/T005/T047/T048 vergleichen; scope/rationale, gültiges
  nicht abgelaufenes UTC-reviewDue und assessmentIds-Abdeckung kontrollieren.
  Die zehn A11Y-Anforderungen, acht Abnahmen, CQ-001/CQ-002 und 60 offenen
  Tasks müssen erhalten bleiben. Ergebnis: als Dokumentenprüfung durch den
  aktuellen Agenten erfüllt; keine unabhängige oder native Produktabnahme.
  *Instructions: compare SDK/runtime, current Assurance contract and
  GA-007-04 with the four tasks. Check risk fields and full obligation mapping;
  retain all intake criteria, decisions and unchecked tasks. Passed as current
  author-agent document review only, not independent/native acceptance.*

## Repository-Basis am 06.12.2026 / Repository baseline on 6 December 2026

Deutsch: Die TinyCalc-Registry und die Projektdateien weisen das Zielframework
`net11.0` aus. `Directory.Build.props` setzt C# auf 15. `global.json` definiert
das Build-SDK `11.0.100`. Das sind getrennte, datierte Angaben für T003. Vor
der Umsetzung werden sie zusammen mit dem freigegebenen Terminal.Gui-Pin,
den vier Lockdateien und den bestehenden Plattform- und A11Y-Gates geprüft.

English: The TinyCalc registry and project files declare target framework
`net11.0`. `Directory.Build.props` sets C# to 15. `global.json` declares build
SDK `11.0.100`. These are separate, dated observations for T003. Before
implementation, recheck them with the approved Terminal.Gui pin, four lock
files and the existing platform and accessibility gates.

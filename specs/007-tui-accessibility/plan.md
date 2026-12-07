# Technische Planung: barrierefreie TUI / Technical Plan: Accessible TUI

**Branch:** `007-tui-accessibility` | **Datum / Date:** 2026-10-12
**Basis / Basis:** [geklärte Spezifikation](spec.md), CQ-001 revidiert am 07.12.2026, CQ-002 wie am 12.10.2026 geklärt. / CQ-001 revised on 7 December 2026, CQ-002 as resolved on 12 October 2026.
**Status:** Planungsentwurf zur Owner-Prüfung; keine Umsetzung oder Lieferung freigegeben.

**Nachtrag / Addendum 2026-10-18:** `tasks.md` wurde separat beauftragt erstellt; zwei `/speckit.analyze`-Läufe führten zu beauftragten Korrekturen dieses Plans (Evidence-Pfad nach Verfassungskonvention, B01-Reihenfolge). Die Stopp-Klausel am Ende bleibt die historische Grenze des Planlaufs, kein Verbot dieser späteren Aufträge. / Tasks were generated separately; two analysis runs led to authorised plan corrections. The final stop clause remains the historical limit of the planning run.

**Dokumentennachprüfung / Document recheck:** 2026-10-18, Basis `f373437`; Korrekturen aus CHK-001–020 und PL-001–014, kein neuer Plan-/Tasks-Lauf.

*Planning draft for owner review; neither implementation nor delivery is authorised.*

## Zusammenfassung / Summary

Die vorhandene TUI wird innerhalb ihrer bestehenden Session-/Core-Grenze verbessert. Vollständiger Umfang: zehn R-A11Y-CALC-Anforderungen, acht AK-Abnahmen und alle 17 Funktionsfamilien aus Feature 006; 364 bestehende Pflichttupel je Plattform sind die Baseline, kein Deckel für additive Wege. Migration → Funktionsabnahme → A11Y → Rename bleibt bindend. Issue #107 ist ergänzende Evidenz, kein neuer Auftrag.

*Improve the existing TUI within its current session/Core boundary. Preserve all ten requirements, eight criteria and 17 functional families. The 364 existing obligation tuples per platform are a baseline, not a cap. Keep migration → functional acceptance → accessibility → rename. Issue #107 supplements evidence without granting additional work.*

Die Umsetzung beginnt erst nach separatem Auftrag mit Quellen-/Dependency-Preflight und ID-/Orakelbindung vor jeder Produktkorrektur, danach einem frühen nativen VoiceOver-Machbarkeitsgate und direkten Eingaberegressionen. Kleine Änderungen an Beschriftung, Fokus, Rückmeldung, Hilfe und Kontrast folgen nur bei belegtem Bedarf. Keine neue öffentliche API, native Bridge, linearer Ersatzmodus, Frameworkmigration oder Paketaktualisierung wird vorab beschlossen. Eine nicht erfüllbare Fokusansage bleibt Fail/Open und verlangt eine neue Entscheidung, keinen stillen Ersatz durch Zeilenlesen.

*Future authorised execution starts with source/dependency preflight and ID/oracle binding before any product correction, then early native feasibility and direct-input regression. Make small evidence-driven changes to labels, focus, feedback, help and contrast. No public API, native bridge, replacement mode, framework migration or package upgrade is selected. An unattainable focus announcement remains Fail/Open and requires a new decision rather than substitution with line reading.*

## Technischer Kontext / Technical Context

| Bereich / Area | Verbindlicher Kontext / Binding context |
|---|---|
| Sprache / Language | Ist-Stand 06.12.2026: Build-SDK `11.0.100` aus `global.json`, Zielframework `net11.0` aus den Projektdateien und C# 15 aus `Directory.Build.props`. T003 prüft die freigegebene Basis erneut. / Observed on 6 December 2026: build SDK `11.0.100` from `global.json`, target framework `net11.0` from the project files and C# 15 from `Directory.Build.props`. T003 rechecks the approved baseline. |
| Abhängigkeiten / Dependencies | Historischer Planungsstand: Terminal.Gui `2.4.17`; späteren freigegebenen Pin samt vier Locks prüfen, keine normative Dauerbindung / inspect the later approved pin and four locks without permanent pinning here |
| Produkt / Product | Lokale TUI; `Program`, interne `TuiSession`, `GridColorScheme`, `TerminalStateLease`, `HelpDocument`; getrennte Core-Engine / local TUI with separate Core |
| Speicherung / Storage | Bestehende einzelne JSON-Tabelle, Textdruck und Hilferessource; kein neues Produktformat / existing JSON sheet, text print and help resource |
| Tests / Tests | xUnit, produktive Views über `LegacyProgramUiAdapter`, tatsächliche PTY-Prozesse, getrennte native VoiceOver-Sitzung / product views, real PTY and separate native reader session |
| Plattformen / Platforms | macOS, Linux, Windows; je nativer Abnahme ein geeigneter Mac A, B oder C mit Terminal.app/VoiceOver / one suitable Mac A, B or C with Terminal.app and VoiceOver per native acceptance run |
| Größen / Sizes | 80x24 und 120x40 Pflicht; 120x28 zusätzlich für #107 / baseline sizes plus reproduction |
| Leistung / Performance | Bestehende Ressourcen-/Timeoutgrenzen erhalten; kein neues SLA und keine erfundene Millisekundenschwelle für Sprache / retain resource limits, no new SLA or speech timer |
| Qualität / Quality | Alle aktiven Wege erhalten; null unbeabsichtigte Datei-/Tabellenänderungen; unmittelbare eindeutige Aktionsansage ohne zusätzliche Leseschritte / preserve every path and data invariant, immediate clear action naming |

Der bindende Registereintrag ist `RiderProjects/TinyCalc` in [constitution.md](../../constitution.md), Level-2 Project Environment Registry, mit Spiegel [.specify/memory/constitution.md](../../.specify/memory/constitution.md): .NET 11 und C# 15 (Ist-Stand 06.12.2026), xUnit/Smoke, DocFX mit Text-A11Y und Referenzen 80/125 Zeilen je Arbeitstag. Runtime, Version, Verfassung und Agentenguidance bleiben in diesem Planlauf unverändert.

*Use the TinyCalc Level-2 registry row and its mirror: .NET 11 and C# 15 (observed on 6 December 2026), xUnit/smoke, text-accessible DocFX and 80/125-line reference baselines. This planning run changes no runtime, assembly version, constitution or agent guidance.*

## Verfassungsprüfung / Constitution Check

Vor Forschung und nach Design geprüft am 12.10.2026. `Erfüllt` in dieser Tabelle bezeichnet Planabdeckung, niemals bestandene Produktprüfungen. Owner aller Folgeaktionen: Thorsten; Dokumentenreview: planender Agent, kein unabhängiger Review. Produktumsetzung und Produktnachweise: `Not Assessed`. Allgemeines Restrisiko: spätere Ausführung fehlt. Wiedervorlage: vor Umsetzung und bei Scope-/Pin-/Quelländerung.

*Checked before research and after design. Fulfilled here means planning coverage, not passed product checks. Thorsten owns follow-up; the planning agent performs document review only. Product implementation/evidence is Not Assessed; missing future execution is the residual risk. Re-evaluate before implementation or scope/pin/source changes.*

| Gate | Anwendbarkeit, Planentscheidung und erwartete Evidenz / Applicability, planned disposition and expected evidence |
|---|---|
| Branch/PR | Applicable; bestehender Branch 007, später fokussierter PR nur nach Lieferauftrag. Keine Git-Aktion jetzt / no delivery now |
| .NET/C#/MSL | Applicable; bestehende Projekte behalten; später SDK/Compiler und Registry abgleichen, `evidence/dependency-preflight.md` / retain projects and verify toolchain |
| Versionierung / Versioning | Applicable vor späterem Build/Test/Commit: Minor 7, Patch nach Branch-Commitzahl, Build vor jedem Build/Test erhöhen; alle drei Felder synchron. Jetzt keine Versionsänderung / align all fields only at the authorised boundary |
| Schichtgrenzen / Layers | Applicable; Core kennt weder Screenreader noch Nachweisdateien; `docs/architecture/007-tui-accessibility.md` später / Core remains independent |
| DE/EN, CEFR B2 | Applicable; Spezifikation, Planung, Laufzeithilfe und Evidenz deutsch zuerst; Begriffe beim ersten Gebrauch / bilingual learner-oriented delivery |
| XML/DocFX | Applicable bei öffentlichen API/XML-Änderungen, derzeit keine geplant. Hilfen/Dokumentationsinhalt löst DocFX + Snapshot/axe/lynx aus / conditional API docs and mandatory documentation checks |
| TDD/Coverage | Applicable bei späteren Produktkorrekturen: ausführbares Rot → Grün → Refactor; Changed-Code mindestens 70 %, Ziel 80 %. Jetzt N/A mangels Codeänderung; Trigger Produktcode / no execution now |
| Dependency/Locks | Applicable; Locked Restore erst später. `AlreadySatisfied` nur bei freigegebenem unverändertem Graph und gültigen Nachweisen; Drift verlangt Vollprüfung, kein Upgrade / neutral preflight |
| Serialisierung / Serialization | Applicable als Erhaltungspflicht: JSON-Rundreise, Fehler/Abbruch ohne Teilwirkung; kein Produktformatwechsel / preserve existing storage semantics |
| Security | Applicable; SSDF, CWE Top 25, sichere C#-Eingaben/Dateipfade/Fehler, synthetische Daten; `docs/security/security-checklist.md`, featurebezogener Nachweis gemäß Verfassungskonvention `<datum>-<scope>` unter `docs/security/secure-development/<JJJJ-MM-TT>-007-tui-accessibility/`, Datum der Ordneranlage in T005; der undatierte 006-Ordner bleibt historisch unverändert / scoped future evidence in a dated folder per constitution convention |
| Architektur/STRIDE/CAPEC | Applicable; bestehende Eingabe-, Datei-, Terminal- und Evidenzgrenzen prüfen; `docs/security/threat-model.md`, `docs/security/arc42-security.md`. Relevante CAPEC-Muster bei konkreten Risikoflows binden, keine IDs erfinden / review existing boundaries and actual threats |
| ADR/S-ADR | N/A für eine neue Architekturentscheidung in dieser Dokumentennachprüfung; keine Bridge/Trust-Boundary-Änderung beschlossen. Trigger: notwendiger materieller Entwurf; dann stoppen, Owner Thorsten entscheidet über ADR unter `docs/architecture/adr/` und S-ADR unter `docs/security/adr/` / no new design now; significant later design requires a separate decision |
| ASVS | N/A, kein Web/API/HTTP-/Auth-Dienst; Level N/A. `docs/security/asvs-verification.md`; Trigger neuer Dienst / local TUI only |
| SBOM/SLSA | Applicable für spätere Releases/CI-Artefakte, keine Erzeugung jetzt; `docs/security/supply-chain-evidence.md`, Provenienz mindestens L1 soweit machbar, keine erreichte Stufe behauptet / later artefact evidence |
| VEX | Open, bedingt durch bekannte relevante Schwachstelle; vor Umsetzung/Release Audit prüfen, Owner Thorsten, `docs/security/dependency-audit.md` / actual vulnerability disposition remains unassessed |
| AI-SBOM | N/A, KI nur Entwicklungswerkzeug, keine KI-Runtime; Supply-Chain-Notiz, Trigger Produkt-KI / development tooling only |
| Zero Trust | N/A, lokale TUI ohne verteilten/remote-verwalteten Produktfluss; `docs/security/zero-trust-applicability.md`, Trigger neue Dienste / retain local scope |
| BSI C3A/C5 | N/A, keine Cloud-Auswahl oder Deploymentänderung; `docs/security/cloud-autonomy-applicability.md`, erwarteter Assurance-Pfad `docs/security/cloud-compliance-assurance.md`; Trigger Cloudintegration / no assurance claim |
| SAMM | Applicable als vorhandener langlebiger Prozesskontext; Befunde in `docs/security/samm-assessment.md`, kein Voll-Reassessment jetzt / retain process context |
| Cheat Sheets/Proactive Controls/Scorecard | Applicable als Entwicklungs-/OSS-Reviewreferenzen; später im Dependency-/Securityreview, kein aktueller Score behauptet / supporting references, no invented audit |
| Datenschutz/regulatorischer Scope / Regulatory scope | Applicable als Verweis auf bestehende `docs/security/regulatory-applicability.md`: DS-GVO/KI-VO/CRA/NIS2/DORA getrennt für Produkt, Tools, Organisation. Keine neue Rechtsentscheidung; unbekannt bleibt Open mit bestehendem Owner/Frist / applicability reference only; preserve dated dispositions |
| A11Y | Applicable; gesamtes Intake, CQ-001/002, Kriterienmatrix und native Nachweise nach `contracts/README.md`; kein Voll-WCAG-Zertifikat / full intake and actual native proof |
| Skriptparität / Script parity | Applicable für die geplante Validatorpflege; Bash und PowerShell, Advanced Function Verb-Noun, bilinguale Hilfe, Manpage und native manuelle Prüfung je Variante; `evidence/script-parity.md` später. Ausführung jetzt N/A mangels Skriptänderung; Trigger spätere Änderung / plan paired verification; no script execution/change now |
| Agentenparität / Agent parity | N/A jetzt, keine Regeländerung. Trigger gemeinsame Guidance/Templateänderung: alle fünf Agentenflächen, Vorlagen und Spiegel atomar prüfen; `evidence/agent-parity.md` später, falls betroffen / no needless governance churn |
| Statistik / Statistics | Applicable; Ledger jetzt, commitgebundener Profil-2-Block unverändert. Später sauberer Quellencommit nur nach Auftrag; Preview/Render/Check / preserve clean-source guard |
| Autonom/parallel / Autonomous/parallel | N/A für Ausführung, kein delegierter Lauf; keine Run-State-Datei und keine Provideraktion / installation grants no authority |

Die acht Basis-Presets sind Security, Architecture, iSAQB, A11Y, Cross-platform, Agent parity, Autonomous und Parallel-autonomous mit den Versionen der Verfassung. Ergänzend installiert: Intake Authoring/Review/Sequencing, Secure Development Assurance, Model Routing und Project Statistics. Anwendbare Vorgaben sind oben gebunden; Model Routing ist operative Guidance, keine Modellbindung in Featureartefakten. Keine Preset-/Templatepflege im Arbeitspaket.

*The eight baseline presets and six installed intake/assurance/routing/statistics extensions retain their constitution versions and scoped applicability above. Model routing is operational guidance, not a feature model pin. This work changes no preset or template.*

## Projektstruktur / Project Structure

```text
specs/007-tui-accessibility/
  spec.md
  plan.md
  research.md
  data-model.md
  quickstart.md
  tasks.md
  contracts/README.md
  checklists/requirements.md
  checklists/plan.md
  checklists/a11y.md
src/MicroCalc.Tui/
  TuiSession.cs                 vorhandene Dialog-/Fokus-/Feedbackwege
  GridColorScheme.cs            vorhandene Farben/Kontrast
  TerminalStateLease.cs         vorhandene Terminalrücksetzung
  Help/HelpDocument.cs
  Resources/CALC.HLP
tests/MicroCalc.Tui.Tests/       vorhandene Vertrags-/Dialog-/Editor-/PTY-Tests
scripts/lib/tui-contract/       vorhandene lesende Validatorbausteine
scripts/tests/tui-contract/     vorhandene Negativ-/PTY-Fixtures
docs/contracts/tui/             unabhängige Baseline und aktive Vertrags-IDs
```

Die textuelle Zuordnung ist vollständig: TuiSession verantwortet Bedienkontext, Widgets vermitteln Eingaben, Core bleibt Fachlogik, Terminalhost/Reader liefern getrennt nachzuweisende Ausgabe. Keine zusätzliche Bibliothek oder neues Projekt. `tasks.md` und `checklists/a11y.md` wurden durch separat beauftragte Folgeläufe ergänzt. Spätere neue Tests bleiben im bestehenden Testprojekt, ausführungsgebundene Paritätschecklisten (`checklists/script-parity.md`, `checklists/agent-parity.md`) und Nachweise unter `evidence/`; diese Orte werden jetzt nicht als ausgeführte Evidenz angelegt.

*The structure preserves interaction in TuiSession, widgets for input and Core for domain logic, with separately verified host/reader output. Add no library/project. Separate authorised runs added tasks.md and checklists/a11y.md. Future tests stay in the existing test project, and execution-bound parity checklists (checklists/script-parity.md, checklists/agent-parity.md) plus actual proof go in evidence; no execution evidence is fabricated now.*

## Phase 0: Forschung und Vorprüfung / Research and Preflight

Die Ergebnisse stehen in [research.md](research.md). Read-only Alignment am Basiscommit `935fce0d6946748bea4119877fecab43a88ae8cb`: 13 aktuelle Receipts, Serie Active mit 13 Zielen/4 Roots/9 Kanten, A11Y Eligible, Migration/Funktionsabnahme Completed, Review `30ca6838-1bdf-49e3-8f94-d72e990c6728` Ready. Kein Governance-Drift festgestellt. Vor Umsetzung wiederholen.

*Research records repository inspection and current receipt/series/review checks at the named base. Revalidate before execution; no lifecycle changes are made.*

Besonderer technischer Befund: `scripts/test-tinycalc-contract.ps1` löst das Funktions-Intake noch über einen festen aktiven Pfad auf, obwohl das Intake archiviert wurde. Dieser Plan führt den Validator nicht als bestanden aus. Vor Regression muss eine spätere autorisierte Korrektur die bestehende Quellenbindung lifecycle-fest auflösen und alte Hash-/Negativprüfungen bewahren. Kein Wiederherstellen eines zweiten aktiven Intakes und kein Governance-Update als stiller Workaround.

*The existing contract validator still resolves the functional intake through a fixed active path after archival. This plan does not claim that validator passes. Future authorised execution must make resolution lifecycle-aware while preserving hashes and negative checks. Do not recreate an active intake or silently modify governance.*

## Phase 1: Design und Ausführungsreihenfolge / Design and Execution Order

1. **Vorprüfung und Testbindung:** Quellen-/Review-Frische, freigegebene Pakete, vier Lockdateien, genehmigte Funktionsbaseline und Impact `A11yImpact` binden. Vor jeder neuen Produktkorrektur additive IDs in Einzelwege/Plattformen expandieren, unabhängig zugeordnete Orakel und kompilierbare rote Regressionen vorbereiten. Native Erwartungen zusätzlich vor der Sitzung festhalten; eine fehlende Sitzung ist kein fachliches Rot. Validatorpfad-Befund test-first beheben, soweit durch späteren Auftrag gedeckt. Bei Drift verbindlicher Intake-Quellen stoppen und gesondertes Update/Review anfordern.
2. **Native Machbarkeit:** Nach CQ-001 den geeigneten Referenz-Mac und die tatsächliche Umgebung je Lauf protokollieren. Bei Hostwechsel den betroffenen Pflichtumfang auf dem Ersatzgerät vollständig wiederholen. Gate C benötigt dort einen einzelnen bestandenen Lauf. Frühere Befunde behalten ihre Host-, Commit- und Binary-Bindung. B02 an realem Dialog mit Tab/Shift-Tab und direktem Vergleich der aktuellen Aktion prüfen; Kontrolllauf VoiceOver aus. Spätere minimale lokale Korrekturen separat rot/grün belegen. Wenn der vorhandene Stack die Ansage nicht nachweislich ermöglicht: Fail/Open, Ownerentscheidung statt Bridge-/Frameworkwechsel oder Lesefolge als Ersatz.
3. **Direkte Eingabe und Dialoge:** B01 ohne eingeschobenes End reproduzieren, neue Regression vor Korrektur; bestehende Alias-/Einfügen-/Überschreibverträge bleiben erhalten. Weil B01 mit VoiceOver aus berichtet wurde, hängt dieser Tastatur-/Funktionsteil nur von Schritt 1 ab und wird durch ein offenes oder fehlgeschlagenes natives Gate aus Schritt 2 nicht blockiert; der VO-an-Teil folgt nach Schritt 2. Alle Dialogausgänge, Default-Aktion und Rückkehrfokus nach Schritt 2 prüfen.
4. **Text, Hilfe, Kontrast:** Vollständige Befehle/Shortcuts kontextbezogen erklären, Feedback Erfolg/Abbruch/Fehler, aktive Adresse/Typ/AutoCalc und Auswahl ohne Farbabhängigkeit. Geprüfte Reader-Hinweise getrennt von Grenzen dokumentieren. Alle betroffenen Farben und Fokusindikatoren messen, nicht aus CI-Farbnamen ableiten.
5. **Nachweisintegrität konsolidieren:** Die bereits vor Produktkorrekturen gebundenen additiven IDs und alle alten aktiven Einzelwege vollständig mit tatsächlichen Resultaten abgleichen; keine IDs oder Orakel erst nachträglich an grüne Ergebnisse anpassen. Echte Assertion-/Prozessresultate und menschliche Nachweise getrennt. T038–T040 prüfen, dass ein einzelner bestandener VoiceOver-Lauf am Kandidaten alle gebundenen Pflichtwege und Pflichtgrößen abdeckt. Fehlende/stale/inkonsistente/geschwächte Nachweise blockieren Abschluss.
6. **Vollregression und Dokumentation:** Gesamter aktiver Vertrag auf Linux/Windows, macOS-PTY, native VoiceOver-Sitzung und betroffene DocFX-Seiten am gemeinsamen Kandidaten. Security-/Architekturreview und Owner-Abnahme separat. Lieferung/Archivierung/Serienfortschreibung erst nach gesonderter Autorisierung; kein Start Rename.

*The authorised sequence is preflight with individual ID/oracle and red-regression binding, early native feasibility on the selected CQ-001 reference Mac with per-run evidence (clear Gate C after one complete, successful run of the affected mandatory scope on the replacement host, while retaining prior run bindings), direct input/dialog correction (the reader-off B01 input path depends only on preflight, not on the native gate), text/help/contrast, consolidation of actual proof with the single-run check in T038–T040, then complete regression/documentation. Bind expectations before testing; absent native execution is not an observed red failure. Never fit IDs/oracles retrospectively to green results. Stop for source drift or an unsupported native requirement. Delivery, lifecycle changes and rename require separate authority.*

## Traceability und Teststrategie / Traceability and Test Strategy

Der native Machbarkeitsnachweis vergleicht tatsächlich beobachteten Anwendungsfokus mit Sprachansage, nicht nur eine angenommene Tab-Reihenfolge. Feldfokus, Aktionsfokus, Default-Aktion und Rückkehrfokus getrennt protokollieren. Gleichzeitiger Tastendruck, Ansage und Fokus müssen derselben Interaktion zugeordnet sein. Automatisierte UI-/PTY-Belege und ein geplantes Tastaturskript ersetzen keinen gesprochenen nativen Befund.

*Native feasibility compares observed application focus with actual speech, not merely predicted tab order. Record field/action/default/return focus separately and bind key, speech and focus to the same interaction. Automated UI/PTY proof or a planned key sequence cannot replace native observation.*

Die Kurzformen R-01–10 und AK-01–08 stehen für die unveränderten `R-A11Y-CALC-*`- und `AK-A11Y-CALC-*`-IDs. Jede Zeile bezeichnet geplante Nachweise, keine ausgeführten Ergebnisse. Die acht AK werden zusätzlich einzeln ausgewertet; eine gemeinsame Zuordnung erlaubt keinen Ersatz der nativen Prüfung durch Automation.

*R-01–10 and AK-01–08 abbreviate the unchanged requirement and acceptance IDs. Rows describe planned evidence, not executed results. Assess all eight criteria separately; shared mappings do not allow automation to replace native proof.*

| Anforderung / Requirement | Szenarien / Journeys | Geplanter Prüfpfad und Nachweisart / Planned verification and evidence type | Abnahme / Acceptance |
|---|---|---|---|
| R-01 | US-001/003/004 | Vollständige kontextuelle Tasten-/Aliasreferenz; Quellenabgleich, UI-/PTY-Textnachweise / full contextual key reference, source comparison and UI/PTY text | AK-01/03/08 |
| R-02 | US-001/002/004 | Erfolg/Abbruch/Fehler und Zellkontext; UI-/PTY-Text- und Zustandsnachweise / feedback and context, UI/PTY text and state | AK-01/02/08 |
| R-03 | US-003/004 | Alle Hilfeseiten/-wege; Quellenabgleich, UI/PTY, getrennte native Lese-/Fokusbefunde und betroffene HTML-Seiten / full help, distinct native and affected HTML evidence | AK-03/07/08 |
| R-04 | US-004 | Deklaration/Locks/Freigabe, Drift-/fehlender-Pin-Negative; gebundener Preflight-Bericht / neutral source comparison and rejection tests | AK-04/08 |
| R-05 | US-001/002/004 | Raster/Auswahl/Menü/Dialog/Status/Meldung; Farbpaar-/Kontrastmessung je Zustand und Nicht-Farb-Review / measured contrast and non-colour review | AK-05/08 |
| R-06 | US-001/002/004 | Alle Dialogausgänge, direkte Eingabe, Fokus-/Dateninvarianten; UI/PTY plus getrenntes natives Fokus-/Sprachprotokoll / dialogs and direct input with distinct native speech | AK-01/02/05/08 |
| R-07 | US-001–004 | Vollständige echte PTY-Prozesswege und Terminalrücksetzung; Prozess-/Text-/Zustandsnachweise / full real-process PTY evidence | AK-01/02/06/08 |
| R-08 | US-001–004 | Impact-/Drifttrigger; gebundene native VoiceOver-Sitzung zusätzlich zu Plattformautomation / impact decision and actual native reader session | AK-06/08 |
| R-09 | US-003/004 | Tatsächlich erzeugte DocFX-Seiten; Snapshot/axe/lynx plus getrennte manuelle/offene Kriterien / actual HTML automation and manual gaps | AK-07/08 |
| R-10 | US-004 | Unabhängiger Nenner, additive IDs, Einzelweg-/Plattform-/Impact-Matrix und negative Integritätsbelege / full independently bound coverage and integrity checks | AK-01/08; Bindung aller AK / binds all criteria |

Verbindliche Impact-Matrix unverkleinert: NoFunctionalImpact verlangt Drift-/Dokumentationsprüfungen, FunctionalImpact vollständigen aktiven Linux-/Windows-Vertrag, A11yImpact zusätzlich vollständiges A11Y-Intake/macOS-PTY/VoiceOver, TestInfrastructureImpact volle Matrix plus Anti-Testschwächung, ReleaseCloseout alle Funktions-/A11Y-/DocFX-/Plattformnachweise auf demselben Commit. Permanente PR-/Push-Vollautomation aus Feature 006 bleibt erhalten; Impact liefert zusätzliche Pflichten, keinen Skip-Schalter.

*Retain the complete impact matrix, including anti-weakening and common-commit closeout. Feature 006's permanent PR/push automation remains; impact adds gates rather than permitting skips.*

## Risiken und Komplexität / Risks and Complexity Tracking

| Risiko / Risk | Begrenzung und Wiedervorlage / Mitigation and re-evaluation |
|---|---|
| Native Ansage unbekannt / Native speech unproven | Frühes Machbarkeitsgate, Owner Thorsten, vor breiter Produktkorrektur; keine aktuelle Pass-/Fail-Erfindung / native proof before broad changes |
| Historische Testlücke / Historical test gap | Direkter Tippweg ohne End, getrennte Modus-/Aliastests; Ursache erst nach Reproduktion / no assumed causality |
| Validator nach Archivierung / Archived intake path | Lifecycle-feste Bindung mit positiven/negativen Fixtures, kein Ignorieren des Gates / preserve validation |
| Globale Frameworkzustände / Framework global state | Vorhandene serielle Sessions, eigene Prozesse/Tempdaten, begrenzte Laufzeiten und Rücksetzung / owned bounded resources |
| Abnahme über Teilbelege / Partial proof inflation | Pass/Fail/Open/Incomplete getrennt, native/automatisierte/HTML-Evidenz nie austauschbar / distinct evidence types |

Keine Verfassungsverletzung wird beantragt; keine vierte Schicht, kein neues Projekt, keine Framework- oder Paketwahl. Offene technische Nachweise sind geplante Ausführungsgates, keine unbeantworteten Produktentscheidungen. Wenn ein Gate einen neuen Entwurf erzwingt, an dieser Grenze stoppen.

*No constitutional exception is requested. No extra project, layer, framework or package choice is introduced. Unexecuted proof remains an execution gate rather than an unresolved product decision; stop if it requires a new design.*

## Dokumentationsimpact und Stopp / Documentation Impact and Stop

DocFX wird über das versionierte Manifest und `dotnet tool run docfx -- build docfx.json` verwendet, nicht über eine beliebige globale Version. Der aktuelle Pin ist 2.81.0; ein später abweichendes Manifest benötigt erneute Werkzeugprüfung, kein automatisches Update in diesem Feature. Die unveränderte Konfiguration veröffentlicht `specs/007-tui-accessibility/` derzeit nicht. Diese Dateien daher direkt als Markdown prüfen; HTML-Smoke betrifft den Ledger und andere tatsächlich erzeugte Seiten und wird nicht als HTML-Nachweis der 007-Spec ausgegeben. Anwendbarkeit und tatsächliche Prüfung von 3.1.2 (Sprache von Teilen) separat dokumentieren; `html lang=de` allein beweist keine korrekte englische Sprachauszeichnung.

*Use the versioned manifest and explicit local DocFX invocation, currently pinned to 2.81.0. Recheck later manifest changes rather than updating automatically. Unchanged configuration does not publish Feature 007 sources: review them as Markdown and limit HTML claims to actually generated pages. Separately assess language-of-parts applicability and evidence; German page language alone does not prove English part markup.*

**Documentation Impact: `UpdateRequired`.** Quelle Spec/Intake, Owner Thorsten, Deutsch kanonisch mit direkt folgendem Englisch, Zielgruppe ab erstem Lehrjahr/CEFR B2. Leserpfad Serie → Intake → Spec → Plan → Contracts → Einzelweg-/Plattformnachweis; Issue #107 ergänzt den Befundkontext. Jetzt neue Planungsdateien und Ledger, keine Navigation/README/API-Ausgabe ändern; `sourceOnly`, kein Home-sync. Später Laufzeithilfe und `docs/accessibility/007-tui-accessibility.md`, Architektur-/Security-Nachweise und ggf. DocFX. Geänderte öffentliche XML-APIs lösen API-Regeneration aus. Jeder erfolgreiche DocFX-Lauf erhält Snapshot/axe/lynx im selben Arbeitspaket; unvollständige Regeln sind kein Pass.

*UpdateRequired: the intake/spec own scope; Thorsten owns review. Use bilingual B2 text and the reader path above. Planning files and the ledger change now, not navigation, README or APIs; source-only distribution with no Home sync. Future authorised implementation updates help and scoped accessibility/architecture/security evidence. API/XML changes trigger API regeneration; every DocFX build needs text-accessibility review with incomplete checks retained.*

Regulatorische Wiedervorlage folgt der bestehenden Security-Evidenz, ohne zusätzliche externe Rollen-/Scope-Planfreigabe. Keine privaten Tabellen, gesprochenen privaten Inhalte, Secrets oder Agentenlogs speichern; synthetische Daten, minimale Transkripte und zweckgebundene Aufbewahrung. Keine Telemetrie hinzufügen.

*Follow existing regulatory review triggers without reintroducing the removed external role/scope approval gate. Use synthetic data, minimal transcripts and purpose-bound retention; store no secrets, private sheets or agent logs and add no telemetry.*

Dieser Lauf endet nach Dokumentenvalidierung. Keine Implementierung, Build/Test/Restore des Produkts, `tasks.md`, Folgefeature, Commit/Push/PR/Merge oder Admin-Bypass. `sheet.mcalc.json` unverändert. Optionale Git-Hooks vor/nach Plan werden übersprungen. Ein vollständiger Feature-Abschlussbericht ist N/A für diesen einzelnen Planungslauf; Trigger vollständiger beauftragter Featureabschluss. Zusätzliche Mermaid-Grafik N/A, weil Struktur und Gatefolge vollständig in Text/Tabellen vorliegen und kein Lastenheft erstellt wird.

*Stop after planning validation. Do not implement, build/test/restore the product, create tasks, deliver or start another feature. Preserve sheet.mcalc.json and skip optional Git hooks. A whole-feature completion report is N/A for one planning command. No additional Mermaid diagram is needed: text and tables fully describe structure and gate order.*

## Governance-Abgleich 2026-10-21 / Governance Alignment 2026-10-21

Deutsch: GA-007-01–03 aus der Spezifikation werden durch bestehende Aufgaben T003, T005, T047 und T048 abgedeckt. Keine neue Architektur, API oder Produktfunktion. T003 bindet aktuelle GSDB-/Assurance-Quellen, den 50-Kontrollen-Abgleich und den Nachfolger des historischen Serienreviews; T005 führt getrennte Anwendbarkeits-/Umsetzungs-/Gate-Status mit Owner, Termin und Trigger. T047 prüft exakte Metadaten der gebundenen Quelldokumente und DE-/EN-Richtlinienabschnitte fail-closed; T048 bindet tatsächliche Supply-Chain-Nachweise ohne Übertragung alter Positivaussagen. Der versionierte Quellstand ist 3.4.4/0.1.5, kein Upgradeauftrag und keine dauerhafte Paketbindung.

Deutsch: Akzeptanz dieses Dokumentenabgleichs bedeutet nur vollständige Zuordnung GA-007-01–03 zu T003/T005/T047/T048 und eine unabhängige Dokumentenprüfung. Alle 60 Aufgaben bleiben offen. Historische Nachweise, Reihenfolge, native Machbarkeitsgates, vollständige Regressionsnenner und fehlende menschliche Produktfreigaben bleiben unverändert. Allgemeine regulatorische Fragen verbleiben in ihrem bestehenden Kontext, ohne neue externe Rollenfreigabe. Der genehmigte Auftrag erlaubt nun ausschließlich diesen Governance-Abgleich und getrennten Serienreview; frühere datierte Arbeitsgrenzen bleiben historische Aussagen.

English: Existing tasks T003/T005/T047/T048 cover GA-007-01–03 without a new architecture, API or product capability. Bind current sources, the impact map and successor Series review; separate all three status axes with owned deadlines/triggers; validate exact bound-source metadata and bilingual guideline sections fail-closed; bind actual supply-chain proof without transferring old positives. The checked 3.4.4/0.1.5 sources are not an upgrade order or permanent dependency pin.

English: Document acceptance requires complete mappings and independent document review only. All 60 tasks remain open. Preserve historical evidence, order, native feasibility gates, full regression denominators and human product boundaries. Existing regulatory questions do not create an external role gate. Current authority covers this alignment and separate Series review only; earlier dated authority statements remain historical.

## Governance-Nachprüfung 2026-11-30 / Governance Recheck 2026-11-30

Deutsch: GA-007-04 wird T005/T047/T048 zugeordnet: nur bei späterer ausdrücklich
befugter menschlicher Risikoannahme scope/rationale, gültiges noch nicht
abgelaufenes UTC-reviewDue und vollständige assessmentIds-Zuordnung prüfen.
Keine Risikoannahme oder neue Produktfunktion in diesem Dokumentenlauf.
Stand 30.11.2026: T003 trennte das Build-SDK aus global.json von der damals
beobachteten Ziellaufzeit net10.0 und den freigegebenen Pins/Locks. Die Tabelle nennt bei Dependencies den historischen
Planungsstand 2.4.17; am 30.11.2026 deklariert das Projekt 2.6.0. Daraus weder
Freigabe noch AlreadySatisfied ableiten: Drift verlangt die bestehende
Vollmatrix und frischen nativen Nachweis. Keine Paket-/Runtimeänderung jetzt.
Prinzipien der Verfassung und aktuelle ausführbare Profilmatrix gemeinsam
prüfen; widersprüchliche Bindungen bleiben ein Preflight-Stopp.

English: Map GA-007-04 to T005/T047/T048: only after separately authorized human
risk acceptance, verify scope/rationale, valid unexpired UTC reviewDue and full
assessmentIds coverage. This document run accepts no risk or product scope.
On 30 November 2026, T003 separated the global.json build SDK from the then
observed net10.0 target and the approved pins and locks. The dependency table retains historical 2.4.17 planning context;
the project declares 2.6.0 on recheck. Infer neither approval nor AlreadySatisfied;
drift requires the existing full matrix and fresh native proof. Change no package
or runtime now. Check constitutional principles and current executable profile
together; contradictory bindings remain a preflight stop.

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

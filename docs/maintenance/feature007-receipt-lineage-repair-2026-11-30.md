# Receipt-Reparatur für Feature 007 / Receipt repair for Feature 007

## Deutsch

Die genehmigte lokale Reparatur beseitigt die 13 unzulässigen
Vorgänger-/Archivbindungen und erneuert sechs fachlich geprüfte Quellenbindungen.
Basis: `d9ab83cfc9a189a7b6f67dfb14fcd9ccf1d5541d`.
Branch: `codex/feature007-receipt-lineage-repair`.
Operation: `7893eb63-d4b5-46cf-9342-c0687a0af569`.
Ein Receipt ist ein Herkunftsnachweis; Lineage bezeichnet die belegte
Vorgängerkette. Ein Hash ist ein Inhaltsfingerabdruck.

### Umfang und Grenzen

13 neue Receipt-IDs, unveränderte Intake-IDs und Zieltexte. Für jedes Receipt
stehen ein eingefrorener Eingangssnapshot und eine physisch getrennte,
byteidentische Archivkopie bereit; zusätzlich ein byteidentisches Intake-Archiv.
Alle bisherigen historischen Dateien bleiben erhalten. Die ursprüngliche
Quellenreihenfolge bleibt hinter zwei unmittelbaren Vorgängerquellen erhalten.

Die sechs erneuerten Bindungen betreffen PL/0, Rename, Sandbox-Härtung,
Secure-Development-Hardening und abgeschlossenes Feature 006. Der Vergleich
ergab Governance-Präzisierungen und aktuelle Umgebungsinformationen, keine
neuen fachlichen A11Y-Anforderungen. Abgeschlossene Intakes bleiben abgeschlossen.
13 Ziele, vier Wurzeln, neun Kanten, Manifest, Serienreceipt und Reihenfolge
Migration → Funktionsabnahme → A11Y → Rename bleiben unverändert.

Der eigene Operationsordner unter specs/intake-authoring-operations enthält
baseline.json, proposal.json, lineage.json, source-assessment.md,
validation-candidates.json und operation.json. Das dokumentierte
IntakeSourceLineageOperation-Format folgt vorhandener administrativer
Provenienzpflege; es ist keine fachliche Intake-Neuveröffentlichung.
Der gewöhnliche IntakeOperation-Validator wird nicht als Nachweis für dieses
andere administrative Format ausgegeben.

### Tatsächliche Validierung

68 Receipt-Prüfungen in PowerShell/Bash: 26 erwartete Altfehler, 26 erfolgreiche
Kandidatenprüfungen und 16 erfolgreiche Ablehnungen von acht Negativfällen.
Geprüft sind identische Dateien, aktuelle Zielaliasse, falsche Intake-Identität,
manipulierter Zielhash, Pfadausbruch, Hardlink, Symlink und veränderte
Archivbytes. Temporäre Alias-Testdateien sind entfernt; Testergebnisse binden
die zum Prüfzeitpunkt verwendeten Inhalte. Validatoren und Presets unverändert.

Beide vollständigen Alignment-Wege bestehen mit Exit 0. Der neue Serienreview
`9b53f8f0-b268-4f75-a716-b8db0fb6eac0` ist Ready für Dokumentenqualität;
beide Reviewvalidatoren bestehen. Der vorherige Review bleibt bytegleich
archiviert und ist supersediert. Pass bedeutet keine Produktabnahme.
Der aktuelle Agent verwendet die frühere Fachprüfung ausschließlich für alle
13 exakt gleichen Zielhashes weiter; kein neuer unabhängiger/humaner Review.

### Getrennter Analyze-Lauf und Korrekturen

Analyze wurde nach der Receipt-Reparatur separat lesend ausgeführt.
I001 (Medium): Build-SDK und Ziellaufzeit waren nicht klar getrennt.
G001 (Medium): Die zusätzlichen Pflichtfelder für spätere akzeptierte Risiken
fehlten in der Aufgabenabdeckung. Beide Befunde wurden im genehmigten
Reparaturschritt minimal korrigiert und anschließend erneut analysiert.

Spec erhält additiv GA-007-04; Plan und Tasks binden SDK/Runtime getrennt und
ordnen die bedingte Risiko-Evidence T005/T047/T048 zu. Scope/rationale,
gültiges nicht abgelaufenes UTC-reviewDue und vollständige assessmentIds
werden nur bei ausdrücklich befugter menschlicher Risikoannahme verlangt.
Keine Risikoannahme in diesem Lauf. T003 bewahrt Quellen-/Profil-/Freigabe-
Stopps und die volle Matrix bei Dependency-Drift.

| Anforderungen | Zugeordnete Aufgaben |
|---|---|
| R-01–03 | T006, T020–T025, T027, T031–T037, T050–T053 |
| R-04 | T002–T004, T007–T012, T038–T040 |
| R-05–06 | T012–T031, T044, T051 |
| R-07–08 | T013–T024, T029–T031, T038–T044 |
| R-09–10 | T006–T012, T035/T037, T038–T045, T050–T054, T057 |
| GA-007-01–04 | T003, T005, T047, T048 |
| CR-001–014 | Vorprüfung T001–T005 sowie Querschnitt T046–T060 |

Ergebnis der Nachprüfung: 28 Anforderungskennungen (10 R, 14 CR, 4 GA),
acht Abnahmen, 60 eindeutige offene Tasks, geplante Abdeckung 100 Prozent.
Null offene Befunde, Duplikate, ungeklärte fachliche Entscheidungen oder
festgestellte Verfassungsverletzungen innerhalb der Feature-Artefakte.
Alle bisherigen IDs, CQ-001/CQ-002, 17 Familien und mindestens 364 Wege je
Plattform bleiben erhalten. Die 55 Checklistenpunkte bestehen als
Dokumentenqualität, kein Produktnachweis. Ein Implementierungs-Preflight
bleibt erforderlich und darf widersprüchliche Registry-/Profilquellen nicht
stillschweigend freigeben.

### Dokumentation, Sicherheit und Abschlussgrenze

Documentation Impact: UpdateRequired. Owner Thorsten; Quelle genehmigter
Reparaturauftrag und Serienmanifest. Leserpfad: Serie → Review → dieser
Bericht → Feature-007-Spec/Plan/Tasks → spätere Nachweise. Deutsch zuerst,
Englisch danach, CEFR B2 und textorientiert. SourceOnly, kein Home-sync.
Keine Navigation, README, API oder Produktdatei geändert.

NIST SSDF/CWE Top 25 gelten für Quellen-/Evidenzintegrität. Produkt-ASVS,
Zero Trust, AI-SBOM und Produkt-TDD/Coverage sind für diese Dokumentenarbeit
N/A mit Wiedervorlage bei Dienst-/Architektur-/KI-/Codeänderung.
Governance-Tests sind ausgeführt; spätere SBOM/VEX/SLSA und native
VoiceOver-/Plattformnachweise bleiben erforderlich.
Kein Build, Produkttest, Restore, Commit, Push, PR oder Folgefeature.
sheet.mcalc.json bleibt ausgeschlossen. Der generierte Statistikblock wird
bis zur gesondert genehmigten sauberen Commit-Grenze nicht gerendert.
Der unveränderte generierte Statistikblock meldet erwarteten Drift. Die
schreibfreie Homogenitätsprüfung erreicht 97 Punkte; ihr einziger Fehler ist
dieser zurückgestellte Statistikdrift. Der erste Aufruf ohne DryRun scheiterte
am gesperrten globalen Statistikschreibweg; der wiederholte DryRun schreibt
keine Home-Statistik. Kein Home-Sync wurde ausgeführt.

DocFX erzeugt HTML mit unveränderter Konfiguration: 126 Warnungen, null Fehler.
Das lokale Manifest ist nicht wiederhergestellt; deshalb lief die vorhandene,
verifizierte globale Version 2.81.0 mit prozesslokalem DOTNET_ROLL_FORWARD=Major
auf .NET 11. Keine Installation oder Wiederherstellung. Fünf Seiten wurden mit
Playwright-Snapshot, axe 4.14.0 und lynx-Dateiansicht geprüft: dieser Bericht,
PR-Entwurf, Statistik, README und A11Y-Intake. Axe meldet null Verstöße, aber
offene Kontrastbewertungen und teilweise offene Link-im-Text-Bewertungen.
Die Statistikseite enthält drei nicht ausgelieferte historische Evidenzlinks
(zwei Review-Markdown-Dateien und einen JSON-Nachweis); ihre HTML-Auflösung
liefert 404. Andere geprüfte Seiten haben keine defekten lokalen Links.
Historie und DocFX-Konfiguration bleiben erhalten; diese Publikationsgrenze
ist offen und wird nicht als Pass ausgewiesen. Feature-Dateien und der
Operationsordner gehören nicht zur DocFX-Ausgabe und wurden als Quellen
geprüft. Sprachwechsel, native Screenreader und Braille sind damit nicht
vollständig geprüft. Keine allgemeine WCAG-AA-Erfüllung.

## English

The authorized local repair replaces thirteen invalid predecessor/archive
bindings and six assessed source hashes at the exact base and branch above.
A receipt records origin, lineage records predecessors and a hash fingerprints
content. Preserve all thirteen intake identities/texts and create new receipt
IDs. Frozen predecessors and archive copies have identical bytes but distinct
physical identities; intake archives preserve bytes too. Retain all history
and original relative source order after two immediate predecessor sources.

Six source renewals affect five named intakes, with no new functional A11Y
scope or reactivation. Preserve 13 targets, four roots, nine edges, manifest,
series receipt and order. The operation directory records baseline, proposal,
lineage, source assessment and validation. Its existing administrative
IntakeSourceLineageOperation form is not falsely reported as validated by the
different ordinary IntakeOperation validator.

Sixty-eight shell checks cover original failures, positive candidates and
eight rejected negative scenarios. Both full alignment and review-validator
paths pass. The new Series review is Ready for document quality; retain and
explicitly supersede its predecessor. Reuse earlier semantic assessment only
for thirteen exact target hashes; claim no new independent or human review.

Separate read-only Analyze found two Medium gaps: SDK/runtime separation and
conditional risk-evidence coverage. Authorized minimal edits resolved both.
GA-007-04 maps to existing tasks, adds no task or product scope and accepts no
risk. A second analysis finds no open findings: 28 requirement IDs, eight
criteria, 60 unchecked tasks and complete planned coverage. Retain all existing
IDs, clarified decisions, 17 families and at least 364 paths per platform.
All 55 checklist items concern document quality. Future implementation
preflight still stops on inconsistent registry/profile/approval bindings.

Documentation Impact is UpdateRequired, owned by Thorsten. Follow the reader
path above with bilingual B2 text, source-only distribution and no Home sync.
SSDF/CWE govern integrity; product-only standards/coverage exclusions have
explicit reassessment triggers. Retain future supply-chain/native evidence.
Change no product, API, README or navigation. Run no product build/test/restore,
commit, push, PR or subsequent feature. Exclude the private sheet and defer
generated statistics until a separately authorized clean commit boundary.
The unchanged generated statistics block has expected deferred drift. Read-only
homogeneity scores 97; statistics drift is its only failure. The first call
without DryRun failed on the locked global statistics write; repeating with
DryRun writes no Home statistics. No Home sync was performed.

Unchanged DocFX configuration produces HTML with 126 warnings and no errors.
The manifest tool is not restored, so the existing verified global 2.81.0 ran
with process-only DOTNET_ROLL_FORWARD=Major on .NET 11, without installation
or restore. Playwright snapshots, axe 4.14.0 and direct-file lynx checks cover
this report, PR draft, statistics, README and A11Y intake. Axe reports zero
violations but incomplete contrast and some link-in-text assessments. Three
historical evidence links on statistics are not published (two review Markdown
files and one JSON record), returning 404; other checked pages have no broken
local links. Preserve history/configuration and retain this publication gap
as open. Feature and operation files are outside DocFX and reviewed as source.
Language changes, native screenreaders and Braille remain incomplete; this
does not establish general WCAG AA conformance.

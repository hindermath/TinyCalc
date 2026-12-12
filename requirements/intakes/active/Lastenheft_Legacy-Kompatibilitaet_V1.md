<!-- intake-authoring:begin -->
# TC3-13 · Alte Blätter schützen / Protect legacy sheets

[Begriffe und Lieferbedingungen / Terms and delivery conditions](../../roadmap.md) · Formeln und Tabellen / Formulas and sheets

Für Auszubildende ab Jahr 1 genügt eine einfache Rechnung. Der erste Schritt ist die Prüfung der Vorgänger. Zellen speichern double-Werte. Sprachadapter schützen die Tabelle vor fremdem Programmzustand.
Voraussetzung für die Umsetzung / Required before implementation: [PL0_Debugger](../active/Lastenheft_PL0_Debugger.md).

*First-year learners need only basic arithmetic. Check predecessors first. Cells hold double values. Language adapters isolate the sheet from program state.*

## Auftrag und Grenzen / Scope and limits

**TC3-13-FR** · Nach Abnahme von A0–A7 in temporären Zustand importieren. Erhalte Katalog und AutoCalc bei Fehlern.

*After A0–A7 acceptance import into temporary state. Preserve catalog and AutoCalc on failure.*

Ausgenommen sind weitere Arbeiten am Thema „Einbettung von VM-Zustand“. / *Excluded here: Embedding VM state.*

## Übung und Abnahme / Exercise and acceptance

**TC3-13-AC** · Vergleiche ein belegtes Original mit dem Import und wiederhole mit abgeschnittener Datei. Bei Fehler bleiben Auswahl, Zellen und Katalog gleich.

*Compare an authentic fixture with the import and repeat with truncated data. Errors preserve selection, cells and catalog.*

```mermaid
flowchart LR
  P["A7"] --> S["Alte Blätter schützen / Protect legacy sheets"]
  S --> T["TC3-13-AC · Vergleich / Check"]
```

Nach den oben genannten Voraussetzungen folgt „Alte Blätter schützen“. Vergleiche anschließend Soll und Ist in TC3-13-AC und halte Abweichungen offen.

*Once the listed prerequisites hold, complete “Protect legacy sheets”. Compare expected and actual results in TC3-13-AC and keep differences open.*

## Nachweis / Evidence

**Mac-first · 2026-12-13** — Verbindlich ist macOS auf Apple Silicon mit .NET 11 und C# 15. Rider ist primär, VS Code optional. Windows, WSL2/Ubuntu und Linux sind optionale Kompatibilitätsprüfungen. Fehlende oder fehlgeschlagene Läufe dokumentieren. Sicherheits-, Integritäts- und Lieferkettenprüfungen bleiben unabhängig vom Runner Pflicht.

*Require macOS on Apple Silicon with .NET 11 and C# 15. Prefer Rider. VS Code is optional. Windows, WSL2/Ubuntu and Linux compatibility checks are optional. Report missing or failed runs. Security, integrity and supply-chain checks remain mandatory on any runner.*

Liefere den betroffenen Entwurf, Testfälle und eine zweisprachige Erklärung mit Revision, Eingabe, Soll, Ist und Grenze des Nachweises. Prüfe fehlerhafte Eingaben und Abbruch ohne Datenverlust. Keine privaten Daten in Beispielen oder Protokollen. Nutze den [Prüfrahmen](../../consolidation.md) einschließlich Sicherheits- und Barrierefreiheitsregeln. Das Manifest entscheidet über den Status.

*Deliver the affected design, tests and a bilingual explanation with revision, input, expected and actual results and evidence limits. Check invalid input and cancellation without data loss. Keep private data out of examples and logs. Apply the linked security and accessibility checks. The manifest determines status.*

## Fortgeltende Details / Retained details

## Lesehilfe und Workflow / Reading Guide and Workflow

Deutsch: Grundlegende Tabellen-, Datei- und Tastaturbedienung genügt zum Einstieg;
Spec-Kit- oder Security-Erfahrung wird nicht vorausgesetzt. Ein Intake legt den
Umfang fest. `Specify` erstellt nur `spec.md` (Anforderungen), `plan.md` beschreibt
den Lösungsweg und `tasks.md` einzelne Schritte. `Autonomous` führt einen separat
beauftragten Lauf aus. `LocalImplementation` erlaubt lokale Arbeit, keine
Veröffentlichung. `Eligible` bezeichnet einen Kandidaten, keine Startfreigabe.
Ein Receipt ist ein Herkunftsnachweis; Evidence ein prüfbarer Beleg und ein Hash
ein Inhaltsfingerabdruck. Preflight bedeutet Vorprüfung, Gate eine Prüfschranke.

Deutsch: Secure Coding schützt Codepfade, Secure Architecture ihre
Vertrauensgrenzen (Trust Boundaries). Eine MSL ist eine speichersichere Sprache,
ersetzt aber keine Eingabeprüfung. I/O heißt Ein-/Ausgabe, Auth Anmeldung und
Berechtigung, Crypto Kryptografie. Eine Sandbox begrenzt Prozesszugriffe;
Mounts stellen Host-Dateien bereit, Tokens sind Zugriffsschlüssel, Caches
Zwischenspeicher. SBOM listet Software, AI-SBOM KI-Komponenten, VEX die
Betroffenheit von bekannten Schwachstellen, SLSA Build-Herkunft und Integrität.
NIST SSDF beschreibt sichere Entwicklung, CWE Fehlerarten, STRIDE Bedrohungen,
CAPEC Angriffsmuster, ASVS Web-Prüfungen, Zero Trust Zugriffe ohne stilles
Vertrauen, SAMM Security-Reife und Scorecard OSS-Sicherheitspraktiken. C3A/C5
betreffen Cloud-Autonomie/Nachweise. WCAG AA ist die anwendbare A11Y-Basis;
CEFR B2 bezeichnet verständliche Sprache. CI automatisiert Prüfungen, DocFX
erzeugt Dokumentation, axe prüft Barrieren und lynx liest Seiten als Text.
Ein Lockfile fixiert Abhängigkeiten. Diese Erläuterungen erweitern den Umfang nicht.

English: Basic spreadsheet, file and keyboard use is enough to begin. Prior
Spec Kit/security experience is not assumed. The intake defines scope. Specify
creates only spec.md (requirements), plan.md describes the approach and tasks.md
lists work steps. Autonomous executes a separately requested run.
LocalImplementation permits local work, not publication. Eligible identifies a
candidate, not start permission. A receipt records provenance; evidence is
verifiable proof and a hash a content fingerprint. Preflight means preliminary
check; a gate is a mandatory checkpoint.

English: Secure coding protects code paths, secure architecture their trust
boundaries. An MSL is memory-safe but still needs validation. I/O means input/output,
Auth authentication/authorization and Crypto cryptography. A sandbox limits
process access; mounts expose host files, tokens are access keys and caches
store intermediate results. SBOM inventories software, AI-SBOM AI components,
VEX vulnerability impact and SLSA build origin/integrity. NIST SSDF covers secure
development, CWE weaknesses, STRIDE threats, CAPEC attack patterns, ASVS web
verification, Zero Trust access without implicit trust, SAMM security maturity
and Scorecard OSS practices. C3A/C5 concern cloud autonomy/assurance. WCAG AA is
the applicable A11Y baseline; CEFR B2 the readability level. CI automates checks,
DocFX generates documentation, axe checks accessibility and lynx reads pages as
text. A lockfile fixes dependencies. These explanations add no scope or authority.


**Status:** ReadyForReview
**Zielgruppe:** TinyCalc-Anwendende mit historischen Arbeitsblättern, Auszubildende, Lehrende, Entwicklung und Review
**Vorausgesetztes Wissen:** Grundlegende Tabellenkalkulation; keine Kenntnisse historischer Pascal-Binärformate erforderlich
**Profil:** `level2-lastenheft`
**Reihenfolge:** Nach PL/0-Zellfunktionen und vor Formelkopie und Tabellenoperationen

*Status: Ready for review. This intake follows PL/0 cell functions and precedes
formula copy and structural spreadsheet operations.*

## Begriffe beim ersten Gebrauch / Terms At First Use

### Deutsch

- **Legacy-Kompatibilität:** Übernahme fachlich nutzbarer Funktionen und Daten
  des Pascal-Originals ohne unnötige Emulation alter Hardware.
- **`.MCS`:** das binäre Arbeitsblattformat des historischen MicroCalc.
- **Dialekt:** eine unterscheidbare Formatvariante, hier insbesondere die
  Zahlenrepräsentation von `TURBO.COM` und `TURBO-87.COM`.
- **Atomarer Import:** Das aktive Blatt ändert sich erst, wenn die komplette
  Eingabedatei erfolgreich geprüft und umgewandelt wurde.

### English

- **Legacy compatibility:** preservation of useful Pascal-era behavior and
  data without unnecessary emulation of old hardware.
- **`.MCS`:** the binary worksheet format used by historical MicroCalc.
- **Dialect:** a distinguishable format variant, especially the number
  representations used by `TURBO.COM` and `TURBO-87.COM`.
- **Atomic import:** the active sheet changes only after the complete input has
  been validated and converted successfully.

## Zweck / Purpose

TinyCalc soll nach der PL/0-Erweiterung historische Arbeitsblätter sicher in
das moderne JSON-Format übernehmen und noch fehlende, fachlich sinnvolle
Bediensemantik des Originals zugänglich machen. Moderne Barrierefreiheit und
plattformübliche Zwischenablage bleiben vorrangig.

*After PL/0, TinyCalc shall safely import historical worksheets into the modern
JSON format and expose useful missing interaction semantics while preserving
modern accessibility and clipboard conventions.*

## Aktueller Zustand / Current State

- TinyCalc liest und schreibt derzeit ausschließlich das moderne JSON-Format.
- Die Pascal-Quellen speichern genau 147 typisierte `CellRec`-Datensätze mit
  Inhalt, Status, Wert, Dezimalstellen und Feldbreite.
- Das historische `CALCDEMO.MCS` wurde mit `TURBO.COM` erstellt; die Hilfe
  weist ausdrücklich auf ein abweichendes `TURBO-87.COM`-Zahlenformat hin.
- Der Quelltext belegt weitere heute noch nicht vollständig angebotene
  Editor-, Formel- und Kommandosemantik.
- Es liegen noch keine geprüften, eincheckbaren Golden Fixtures vor.

*TinyCalc currently supports only JSON. The Pascal sources persist 147 typed
cell records and prove two MicroCalc number-format variants plus additional
useful interaction semantics. No reviewed distributable golden fixtures exist
yet.*

## Zielzustand / Target State

- Standard- und 8087-Dateien werden anhand compiler-authentischer Fixtures
  deterministisch erkannt, begrenzt geprüft und atomar importiert.
- Jede fachlich relevante Legacy-Funktion besitzt eine eindeutige Disposition:
  bereits im Produktvertrag, Bestandteil dieses Intakes oder begründetes
  Nicht-Ziel.
- Importierte Daten lassen sich ohne Bedeutungsverlust im kanonischen
  JSON-Format speichern und erneut laden.
- Historische Bediensemantik bleibt per Tastatur und Screenreader verständlich,
  ohne alte Hardwaremechanik zu emulieren.

*The target state provides safe standard and 8087 import, a complete
source-backed disposition for legacy behaviour, lossless JSON conversion, and
accessible modern interaction paths.*

## Umfang / Scope

- Erkennung und Import nachgewiesener `TURBO.COM`- und `TURBO-87.COM`-`.MCS`-
  Varianten.
- Compiler-authentische Golden Fixtures, die mit der jeweils originalen
  Toolchain aus demselben quelloffenen Fixture-Generator erzeugt und im
  historischen Lauf wieder eingelesen werden.
- Vollständige Validierung von Größe, Zellzahl, Zeichenkettenlängen, Attributen,
  Zahlen, Formatwerten und Dateiende vor Übernahme.
- Konvertierung in das jeweils aktuelle TinyCalc-Datenmodell und anschließende
  Speicherung als JSON.
- Editorsemantik für Anfang/Ende, links/rechts, Löschen links/rechts,
  Insert/Overwrite und `Esc`-Rollback.
- Schutz vorhandener Formeln vor versehentlichem direktem Überschreiben.
- Vollständiger Formelquelltext der aktiven Zelle in einer textuell
  wahrnehmbaren Status-/Detailfläche.
- Direkte Ein-Tasten-Kommandos nach `/`, `Refresh` als moderner Name für
  `Update` sowie der im Pascal-Code belegte Alias `Ctrl-F` nach rechts.

*Scope includes safe import of both evidenced binary dialects and accessible
semantic parity for editing, formula protection, status details, commands, and
the source-backed navigation alias.*

## Verbindliche Legacy-Quellenmatrix / Binding Legacy Source Matrix

| Quellenbefund | Disposition |
|---|---|
| Raster, Werte, Formeln, AutoCalc, Recalculate, Load, Save, Print, Format, Clear, Hilfe und aktuelle Navigation | bereits Bestandteil des wachsenden Produktvertrags; Pflichtregression |
| Editoranfang/-ende, links/rechts, Löschen links/rechts, Insert/Overwrite und `Esc`-Rollback | in diesem Intake übernehmen |
| Bestätigung vor direktem Überschreiben einer Formel | in diesem Intake übernehmen |
| vollständiger Formelquelltext der aktiven Zelle | in einer textuell wahrnehmbaren Status-/Detailfläche übernehmen |
| direkte Ein-Tasten-Kommandos nach `/`, `Update` als `Refresh` und `Ctrl-F` nach rechts | über dasselbe moderne Aktionsmodell übernehmen |
| Gerätenamen, 8.3-/CP/M-/DOS-Pfade, IBM-Scancodes, Blink-/LowVideo und blockierender Startbildschirm | begründete Nicht-Ziele |
| Formelkopie sowie Einfügen/Löschen von Zeilen oder Spalten | eigener harter Nachfolger |

Die Matrix wird vor Spezifikation erneut gegen den vollständigen Inhalt von
`CALC.PAS`, `CALC.INC` und `CALC.HLP` geprüft. Jeder weitere Befund
erhält genau eine dieser Dispositionen; keine Funktion darf still entfallen.

*Every relevant Pascal and help finding receives one explicit disposition:
already contracted, implemented by this intake, or justified as a non-goal.*

## Nicht-Ziele / Non-Goals

- Kein Schreiben oder Exportieren von `.MCS`; JSON bleibt das einzige
  kanonische Schreibformat.
- Keine Formelkopie und keine strukturellen Zeilen-/Spaltenoperationen.
- Kein direkter Drucker- oder Gerätenamenzugriff.
- Keine 8.3-Dateinamenspflicht, CP/M-/DOS-Pfadregeln, IBM-Scancodes,
  Blinkvideo- oder LowVideo-Emulation.
- Kein blockierender historischer Willkommensbildschirm; ein dauerhaft
  sichtbarer Hilfehinweis und ein sofort erreichbarer Hilfepfad gelten als
  barriereärmere Entsprechung.
- Keine Übernahme kollidierender Alt-Tasten, wenn dadurch Zwischenablage oder
  Screenreader-Bedienung beschädigt würde.
- Kein Import eines `TURBOBCD.COM`-Dialekts in Version 1. Turbo Pascal
  dokumentiert zwar ein inkompatibles 10-Byte-BCD-`Real`; `CALC.INC`
  erklärt jedoch ausdrücklich, dass MicroCalc wegen nicht verfügbarer
  Funktionen wie `SQRT` und `SIN` nicht mit `TURBOBCD.COM` kompiliert.
  Eine spätere Wiederaufnahme benötigt ein authentisches
  BCD-MicroCalc-Artefakt und ein genehmigtes Intake-Update.

*The feature neither writes MCS files nor emulates historical devices, names,
video attributes, conflicting shortcuts, or an unproven BCD MicroCalc dialect.
JSON remains canonical.*

## Funktionale Anforderungen / Functional Requirements

- **FR-001:** Der Import muss beide unterstützten Dialekte deterministisch
  erkennen; mehrdeutige oder unbekannte Dateien werden abgelehnt.
- **FR-002:** Import erfolgt in einen temporären Zustand. Ein Fehler darf weder
  aktives Blatt noch AutoCalc, Auswahl oder geladene PL/0-Funktionen verändern.
- **FR-003:** Alle 147 Zellrecords müssen vollständig und innerhalb fester
  Grenzen validiert werden; nachgestellte unerwartete Daten sind ein Fehler.
- **FR-004:** Zellinhalt, Typ, Wert, Dezimalstellen und Feldbreite werden soweit
  fachlich darstellbar verlustfrei übernommen.
- **FR-005:** Nicht darstellbare oder nicht endliche Werte erzeugen eine stabile,
  verständliche Diagnose mit Dialekt und Zellposition.
- **FR-006:** Erfolgreicher Import kann als aktuelles JSON gespeichert und ohne
  Bedeutungsverlust erneut geladen werden.
- **FR-007:** `Esc` verwirft Editoränderungen vollständig; Bestätigen übernimmt
  genau den sichtbaren Inhalt.
- **FR-008:** Insert/Overwrite muss auch ohne eine plattformspezifische
  Insert-Taste über eine fokussierbare, beschriftete Aktion erreichbar sein.
- **FR-009:** Direktes Tippen über eine Formel verlangt Bestätigung; ausdrücklich
  gestartetes Bearbeiten öffnet die Formel ohne redundante Rückfrage.
- **FR-010:** Ein-Tasten-Kommandos und moderne Menü-/Palettenbedienung müssen
  dieselben Aktionen und Ergebnisse verwenden.
- **FR-011:** Historische und moderne Bedienwege werden als neue `LEGACY-*`-IDs
  in den wachsenden Produktvertrag aufgenommen.
- **FR-012:** Jede unterstützte Golden Fixture muss Toolchain, Compilerdatei,
  rechtlich geprüfte Bezugsquelle, SHA-256, erwartete Zellmanifest-Daten und
  erfolgreichen historischen Rücklesetest dokumentieren.
- **FR-013:** Derselbe Fixture-Generator erzeugt logisch gleiche Standard- und
  8087-Blätter mit positiven, negativen und Nullwerten, Textgrenzen,
  Statuskombinationen sowie Dezimal- und Feldbreitenwerten.
- **FR-014:** Aus den authentischen Fixtures abgeleitete Gegenbeispiele prüfen
  mindestens Abschneiden, Zusatzbytes, falsche Zellzahl, ungültige
  Stringlängen, Statusbits, Formatwerte und Zahlenkodierungen.
- **FR-015:** Compilerarchive oder andere nicht zur Weitergabe freigegebene
  historische Binärdateien dürfen nicht eingecheckt werden. Ein vorhandenes
  `CALCDEMO.MCS` ist nur mit dokumentierter Provenienz und Lizenz ein
  zusätzlicher Vergleichsbeleg, aber kein Ersatz für beide Fixtures.

*Requirements bind deterministic dialect detection, bounded atomic import,
round-trip conversion, accessible editing semantics, formula protection, and a
single action model for legacy and modern command paths.*

## Qualität, Sicherheit und A11Y / Quality, Security And A11Y

- `.MCS` ist nicht vertrauenswürdige Binäreingabe und bildet eine neue
  Vertrauensgrenze. Parser verwenden keine unsichere native Deserialisierung.
- NIST SSDF, CWE Top 25, STRIDE und passende CAPEC-Muster gelten für Import,
  Pfade, Ressourcenverbrauch und Fehlerbehandlung.
- ASVS und Zero Trust sind für die lokale TUI `N/A`; AI-SBOM ist `N/A`, weil KI
  nur Entwicklungswerkzeug ist.
- SBOM/SLSA gelten für verteilbare Artefakte; VEX bei bekannten
  Schwachstellen.
- Der spätere Lauf aktualisiert mindestens Bedrohungsmodell,
  Security-Checkliste, Dependency-Audit und Supply-Chain-Evidenz unter
  `docs/security/`. ASVS-, Zero-Trust- und AI-SBOM-Nichtanwendbarkeit wird
  dort ausdrücklich begründet.
- Alle Diagnosen, Editorzustände und Bestätigungen erfüllen die anwendbaren
  WCAG-2.2-AA-Kriterien und sind deutsch zuerst, englisch danach dokumentiert.

*MCS is an untrusted binary boundary. Secure parsing, bounded resources,
text-first diagnostics, WCAG 2.2 AA, and applicable supply-chain evidence are
mandatory.*

## Abhängigkeiten, Risiken und Evidenz / Dependencies, Risks And Evidence

- Harter Vorgänger: vollständig abgenommene PL/0-Zellfunktionen.
- Harter Nachfolger: Formelkopie und Tabellenoperationen.
- Benötigt mindestens eine nachvollziehbare Golden Fixture je Dialekt sowie
  beschädigte, abgeschnittene, übergroße und widersprüchliche Gegenbeispiele.
- Eine mit der originalen Standard- beziehungsweise 8087-Toolchain in einer
  reproduzierbaren DOS-Umgebung erzeugte und dort rückgelesene Datei gilt als
  echte compiler-authentische Fixture.
- Dokumentiert Formatannahmen, Erkennungsgrenzen und bewusst nicht
  rekonstruierbare Informationen.
- Führt vollständige Funktions-, macOS-PTY-, VoiceOver-,
  DocFX/axe/lynx- und Security-Gates aus.

*Evidence includes provenance-bound fixtures, malformed cases, documented
format assumptions, complete regression, platform, accessibility, and security
gates.*

## Erwartete Artefakte / Expected Artifacts

- Begrenzter `.MCS`-Reader und atomarer Konverter in TinyCalc Core.
- Repository-eigener historischer Fixture-Generator, je eine
  compiler-authentische Standard- und 8087-Fixture, erwartete Zellmanifeste und
  synthetische Negativfälle.
- Provenienz-, Lizenz-, Toolchain-, Hash- und Rückleseevidenz ohne
  eingechecktes proprietäres Compilerarchiv.
- Neue `LEGACY-*`-Vertrags-IDs, Core-/Datei-/TUI-/PTY-/A11Y-Tests sowie
  aktualisierte Hilfe, Security-Dokumentation und Projektstatistik.

*Expected artefacts include the bounded importer, authentic fixtures and
generator, malformed cases, provenance evidence, contract IDs, tests,
documentation, security evidence, and statistics.*

## Abnahmekriterien / Acceptance Criteria

- **AC-001:** Jede gültige Fixture beider Dialekte importiert alle 147 Zellen
  mit den erwarteten Inhalten, Werten, Status- und Formatdaten.
- **AC-002:** Jede ungültige Fixture endet mit stabiler Diagnose und
  unverändertem Ausgangsblatt.
- **AC-003:** Importiertes Blatt besteht JSON-Save/Load und vollständige
  Neuberechnung.
- **AC-004:** Alle neuen Editor-, Formel-, Status- und Kommandowege sind per
  Tastatur und VoiceOver bedienbar.
- **AC-005:** Frühere Vertrags-IDs und alle neuen `LEGACY-*`-IDs bestehen auf
  demselben Commit.
- **AC-006:** Standard- und 8087-Fixture werden mit derselben logischen
  Zellbelegung erzeugt, historisch rückgelesen und vollständig importiert.
- **AC-007:** BCD wird reproduzierbar als nicht unterstützter Dialekt
  diagnostiziert; kein Größenheuristik-Pfad darf ihn als Standard oder 8087
  fehlklassifizieren.

*Acceptance proves both dialects, atomic rejection, JSON conversion, accessible
interaction parity, and full old-plus-new contract regression.*

## Annahmen und Entscheidungen / Assumptions And Decisions

- **IAD001 – beantwortet:** Legacy-Parität und neue Tabellenoperationen werden
  als zwei serielle Intakes getrennt.
- **IAD002 – beantwortet:** Beide nachgewiesenen `.MCS`-Dialekte werden
  importiert; `.MCS` wird nicht geschrieben.
- **IAD003 – beantwortet:** Historische Plattformmechanik ist `N/A`, sofern sie
  keinen heute nutzbaren fachlichen Wert besitzt.
- **IAD004 – beantwortet:** Original-compilererzeugte und historisch
  rückgelesene Dateien gelten als echte Format-Fixtures; erhaltene
  Anwenderdateien sind kein zwingender Vorläufer.
- **IAD005 – beantwortet:** BCD ist mangels nachgewiesenem
  BCD-kompatiblem MicroCalc-Build ein belegtes Nicht-Ziel von Version 1 und
  kann nur durch authentischen Gegenbeleg und Intake-Update zurückkehren.
- Delivery Authority bleibt `LocalImplementation`; keine Remote- oder
  Folgefeature-Berechtigung wird erteilt.

## Vollständiger englischer Vertragsblock / Complete English Contract

Deutsch: Die Ergänzung übersetzt den vorhandenen Vertrag einschließlich Fixture-
und BCD-Grenzen. Kein zusätzlicher Dialekt wird freigegeben.

### English: purpose, scope and source matrix

Audience: historical-sheet users, apprentices, teachers/developers/reviewers.
Basic spreadsheet knowledge is assumed, not Pascal binary formats. After PL/0,
import worksheets safely to canonical JSON and expose useful original behavior;
modern A11Y/clipboard conventions take priority. TinyCalc currently only supports
JSON. Pascal stores 147 CellRec records: content/status/value/decimals/width.
CALCDEMO.MCS uses TURBO.COM; help proves different TURBO-87.COM numbers; reviewed
distributable golden fixtures are absent. Target: authentic deterministic bounded
atomic standard/8087 import, explicit source dispositions, lossless JSON/accessibility.
Scope: both evidenced dialects; original-toolchain fixtures from one open-source
generator and historical read-back; size/count/string/attribute/number/format/end
validation; modern conversion/JSON; editor start/end/left/right/delete-left/right/
insert/overwrite/Esc rollback; formula-overwrite confirmation; full formula in
text status/detail; direct one-key commands after /, Update named Refresh,
Pascal-proved Ctrl-F right.
Source matrix: existing grid/value/formula/AutoCalc/Recalculate/Load/Save/Print/
Format/Clear/help/navigation stays mandatory old-contract regression. Editor,
formula protection/full formula, direct commands/Refresh/Ctrl-F belong here.
Devices/8.3/CP-M/DOS/IBM/blink/LowVideo/blocking splash are justified non-goals.
Copy/row-column transforms are separate hard successor. Recheck full CALC.PAS/
INC/HLP before spec; every additional finding gets exactly one disposition,
not silent removal.
Non-goals: MCS export (JSON only), structural operations, device/printer access,
historic filenames/paths/video/scancodes, blocking welcome screen, shortcuts
damaging clipboard/screen readers and TURBOBCD.COM import. Persistent help hint/
immediate help is the accessible splash equivalent. Pascal's incompatible 10-byte
BCD Real does not prove MicroCalc support: CALC.INC says SQRT/SIN are unavailable
for that build. Reopening requires authentic BCD MicroCalc and approved update.

### English: functional requirements

- FR-001: Deterministically detect both supported dialects; reject ambiguous/unknown files.
- FR-002: Import into temporary state; errors preserve sheet/AutoCalc/selection/PL0 catalog.
- FR-003: Fully validate all 147 records within fixed bounds; unexpected trailing data fails.
- FR-004: Preserve representable content/type/value/decimals/width losslessly.
- FR-005: Unrepresentable/non-finite values give stable clear dialect/cell diagnostics.
- FR-006: Imported data round-trips through current JSON with identical meaning.
- FR-007: Esc discards all edits; confirm applies exactly visible content.
- FR-008: Insert/overwrite has focusable labeled action even without Insert key.
- FR-009: Direct typing over a formula needs confirmation; explicit edit opens without redundant question.
- FR-010: Single-key/menu/palette paths share actions/results.
- FR-011: Add historic/modern paths as LEGACY-* IDs.
- FR-012: Each authentic fixture records toolchain/compiler file, legally checked source, SHA-256, expected cell manifest, successful historical read-back.
- FR-013: One generator produces logically equal standard/8087 sheets covering positive/negative/zero, string limits, flags, decimals/width.
- FR-014: Authentic-fixture-derived negatives cover truncation/extra bytes/wrong count/invalid string lengths/status bits/formats/numbers.
- FR-015: No compiler archives/undistributable binaries committed; CALCDEMO.MCS needs provenance/license and supplements, never replaces, both fixtures.

### English: governance, dependencies, artifacts and acceptance

MCS is untrusted binary/new trust boundary; no unsafe native deserialization.
Apply SSDF/CWE/STRIDE/relevant CAPEC to import/paths/resources/errors; local ASVS/
Zero Trust and tooling-only AI-SBOM are justified N/A. SBOM/SLSA apply to releases,
VEX to known vulnerabilities. Update docs/security threat model/checklist/
dependency audit/supply-chain proof and explicit N/A. Diagnostics/editor/confirm
meet applicable WCAG AA and DE-first/EN-second rules.
Hard order: full PL/0 -> Legacy -> sheet operations. Need one authentic fixture
per dialect plus corrupt/truncated/oversized/conflicting negatives. Original
standard/8087 generation/read-back in reproducible DOS proves authenticity;
preserved user files are not required predecessors. Document assumptions,
detection/nonrecoverable limits; run full function/macOS PTY/
VoiceOver/DocFX/axe/lynx/security. Artifacts: bounded reader/atomic converter,
repo generator/two fixtures/manifests/negatives, provenance/license/toolchain/
hash/read-back without proprietary archives, LEGACY-* tests/Core/file/TUI/PTY/
A11Y proof, help/security/statistics.

- AC-001: Both valid dialect fixtures import all 147 cells with expected content/value/status/format.
- AC-002: Every invalid fixture yields stable diagnosis and unchanged sheet.
- AC-003: Import passes JSON save/load and full recalc.
- AC-004: All new editor/formula/status/command paths work with keyboard/VoiceOver.
- AC-005: Old and LEGACY-* IDs pass on one commit.
- AC-006: Both fixtures use same logical cells, historic read-back and complete import.
- AC-007: Reproducibly reject unsupported BCD; size heuristic cannot misclassify it as standard/8087.

IAD001 separates Legacy/operations; IAD002 imports two dialects, no MCS writing;
IAD003 hardware-only mechanics N/A; IAD004 accepts compiler/read-back proof,
no mandatory user file; IAD005 BCD needs authentic counter-proof/approved update.
Specify only prepares the matching spec. Separately requested Autonomous stops
without PL/0 or fixture provenance/license/generator/both authentic fixtures;
LocalImplementation grants no remote/bypass/secrets/follow-up permission.

<!-- intake-authoring:prompts -->
## Getrennte Folgeaufträge / Separate follow-up requests

Spec Kit führt von der Anforderung zur Spezifikation. Wähle erst nach Prüfung der Reihenfolge und eigenem Auftrag eine Alternative. Specify beschreibt das Feature. Autonomous bearbeitet genau dieses Feature lokal.

*Spec Kit turns a requirement into a specification. Check order and obtain a separate request before choosing. Specify describes the feature. Autonomous handles that single feature locally.*

### Specify
<!-- spec-kit-command-id: speckit.specify -->
```text
$speckit-specify Verwende requirements/intakes/active/Lastenheft_Legacy-Kompatibilitaet_V1.md und alle zugehörigen Voraussetzungen. Nur Spezifikation. Keine Implementierung, Commits oder Remote-Aktionen.
```

### Autonomous
<!-- spec-kit-command-id: speckit.autonomous -->
```text
$speckit-autonomous Bearbeite genau requirements/intakes/active/Lastenheft_Legacy-Kompatibilitaet_V1.md im Modus LocalImplementation unter Beachtung aller Abhängigkeiten und Abnahmeregeln. Keine Veröffentlichung, Remote-Aktion, Umgehung, Geheimnisse oder Folgefeatures.
```
<!-- intake-authoring:end -->

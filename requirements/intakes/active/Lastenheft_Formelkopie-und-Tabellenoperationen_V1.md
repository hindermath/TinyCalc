<!-- intake-authoring:begin -->
# TC3-14 · Bezüge korrekt verschieben / Move references correctly

[Begriffe und Lieferbedingungen / Terms and delivery conditions](../../roadmap.md) · Formeln und Tabellen / Formulas and sheets

Für Auszubildende ab Jahr 1 genügt eine einfache Rechnung. Der erste Schritt ist die Prüfung der Vorgänger. Zellen speichern double-Werte. Sprachadapter schützen die Tabelle vor fremdem Programmzustand.
Voraussetzung für die Umsetzung / Required before implementation: [Legacy-Kompatibilitaet_V1](../active/Lastenheft_Legacy-Kompatibilitaet_V1.md).

*First-year learners need only basic arithmetic. Check predecessors first. Cells hold double values. Language adapters isolate the sheet from program state.*

## Auftrag und Grenzen / Scope and limits

**TC3-14-FR** · Passe beim Kopieren relative Argumentbezüge an und erhalte qualifizierte Funktionsnamen. Nutze dieselbe Regel später für RPN.

*Adjust relative argument references on copy and preserve qualified function names. Reuse this rule later for RPN.*

Ausgenommen sind weitere Arbeiten am Thema „RPN-Laufzeit“. / *Excluded here: RPN runtime.*

## Übung und Abnahme / Exercise and acceptance

**TC3-14-AC** · Eine Zeile tiefer wird PL0.F(A1) zu PL0.F(A2). Ein ungültiges Ziel hinterlässt keine Teilkopie.

*One row down PL0.F(A1) becomes PL0.F(A2). An invalid destination leaves no partial copy.*

```mermaid
flowchart LR
  P["TC3-13"] --> S["Bezüge korrekt verschieben / Move references correctly"]
  S --> T["TC3-14-AC · Vergleich / Check"]
```

Nach den oben genannten Voraussetzungen folgt „Bezüge korrekt verschieben“. Vergleiche anschließend Soll und Ist in TC3-14-AC und halte Abweichungen offen.

*Once the listed prerequisites hold, complete “Move references correctly”. Compare expected and actual results in TC3-14-AC and keep differences open.*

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
**Zielgruppe:** TinyCalc-Anwendende, Auszubildende, Lehrende, Entwicklung und Review
**Vorausgesetztes Wissen:** Zelladressen und einfache Formeln; Spec-Kit-Erfahrung wird nicht vorausgesetzt
**Profil:** `level2-lastenheft`
**Reihenfolge:** Nach der Legacy-Kompatibilität

*Status: Ready for review. This intake follows the completed legacy
compatibility feature.*

## Begriffe beim ersten Gebrauch / Terms At First Use

### Deutsch

- **Relativer Bezug:** Eine Zelladresse, die beim Kopieren um denselben Zeilen-
  und Spaltenabstand wie die Formel verschoben wird.
- **AST:** die strukturierte Darstellung einer geparsten Formel. Sie erlaubt
  sichere Referenzänderungen ohne fehleranfälliges Suchen und Ersetzen im Text.
- **Atomare Operation:** Entweder werden alle geplanten Zelländerungen
  übernommen oder keine.
- **`#REF!`:** ein sichtbarer, stabiler Fehler für einen Bezug auf eine
  tatsächlich gelöschte Zelle.

### English

- **Relative reference:** a cell address shifted by the same row and column
  distance as the copied formula.
- **AST:** the structured representation of a parsed formula, allowing safe
  reference changes without fragile text replacement.
- **Atomic operation:** either every planned cell change is applied or none is.
- **`#REF!`:** a visible stable error for a reference to a deleted cell.

## Zweck / Purpose

TinyCalc soll die zwei ausdrücklich nicht implementierten Erweiterungsideen der
historischen Hilfe bereitstellen: Formeln kopieren sowie Zeilen und Spalten
einfügen oder löschen. Das feste Lernraster bleibt erhalten, Formelbezüge
bleiben nachvollziehbar und jeder mögliche Datenverlust wird vorab angezeigt.

*TinyCalc shall implement the two extension ideas explicitly absent from the
historical help: formula copy and row/column insertion or deletion. The fixed
learning grid remains, references stay explainable, and possible data loss is
shown before mutation.*

## Aktueller Zustand / Current State

- TinyCalc besitzt ein festes Raster `A1:G21`, aber keinen Befehl zum
  Formelkopieren und keine strukturelle Zeilen- oder Spaltenoperation.
- Eine Zelle speichert Inhalt, Statusflags, numerischen Wert, Dezimalstellen und
  Feldbreite; Anzeige-, Überlauf- und Berechnungszustände hängen teilweise von
  Nachbarzellen und Recalculate ab.
- Der vorhandene Formelparser wertet Bezüge aus, stellt aber noch keine
  öffentliche AST-Umschreibeschnittstelle bereit.
- JSON, Print, AutoCalc und der wachsende Produktvertrag müssen bei jeder
  strukturellen Änderung konsistent bleiben.

*TinyCalc has a fixed grid and persistent cell records but no formula-copy or
structural row/column operation. Formula rewriting and atomic sheet
transformations do not yet exist.*

## Zielzustand / Target State

- Formelkopie arbeitet aus einem unveränderlichen Quell-Snapshot und passt
  relative Bezüge AST-basiert für jedes Ziel an.
- Einfügen und Löschen verschiebt vollständige persistierte Zellrecords im
  festen Raster und zeigt jeden möglichen Verlust vorab an.
- Referenzen folgen verschobenen fachlichen Zielen; gelöschte Ziele werden
  sichtbar und dauerhaft zu `#REF!`.
- Abbruch und Fehler verändern nichts; Erfolg wird atomar angewendet und genau
  einmal konsistent neu berechnet.

*The target state provides snapshot-based relative copy, whole-cell fixed-grid
shifts, stable REF errors, previews, atomicity, and deterministic recalculation.*

## Umfang / Scope

- Kopieren der Formel der aktiven Zelle in einen gewählten Zielbereich.
- Überlappende Quell- und Zielbereiche mit unveränderlichem Quell-Snapshot,
  sodass eine früh geschriebene Zielzelle keine spätere Kopie beeinflusst.
- Relative Anpassung einfacher Zellbezüge, Bereichsenden und Zellbezüge in
  Argumenten von `PL0.<Name>(...)`.
- Einfügen und Löschen einer ausgewählten Zeile oder Spalte im festen Raster
  `A1:G21`.
- Verschieben des vollständigen persistierten Zellzustands aus Inhalt,
  Statusflags, Wert, Dezimalstellen und Feldbreite.
- Vorschau der betroffenen Zellen, Formeln, Referenzfehler und Randverluste.
- Explizite Bestätigung vor Überschreiben oder Datenverlust.
- Recalculate/AutoCalc, JSON, Print und Hilfe nach jeder Operation.

*Scope covers relative formula copy and atomic fixed-grid row/column
transformations, including PL/0 arguments, impact preview, confirmation, and
all affected product paths.*

## Nicht-Ziele / Non-Goals

- Kein dynamisch wachsendes oder schrumpfendes Raster.
- Keine absoluten Bezüge mit neuer `$`-Syntax in Version 1.
- Kein Kopieren von Zellformaten; die Formatierung des Zielbereichs bleibt
  erhalten.
- Keine stillen Bezugsumleitungen auf Nachbarzellen.
- Kein automatisches Bestätigen destruktiver Operationen.
- Kein allgemeines Undo-/Redo-System in Version 1.

*Version 1 keeps the 7x21 grid, adds no absolute-reference syntax or general
undo system, preserves target formatting, and performs no silent redirection.*

## Funktionale Anforderungen / Functional Requirements

- **FR-001:** Formelkopie akzeptiert nur eine gültige Formelzelle als Quelle
  und einen vollständig innerhalb `A1:G21` liegenden Zielbereich.
- **FR-002:** Jeder relative Zellbezug wird um den Abstand zwischen Quelle und
  jeweiligem Ziel verschoben; ein Bezug außerhalb des Rasters blockiert die
  gesamte Kopieroperation vor Mutation.
- **FR-003:** Bereichsoperatoren und Zellbezüge in verschachtelten eingebauten
  sowie PL/0-Funktionsargumenten werden AST-basiert angepasst.
- **FR-004:** Zielzellen behalten Dezimalstellen, Feldbreite und andere
  Formatattribute. Vorhandene Inhalte werden nur nach Bestätigung ersetzt.
- **FR-005:** Zeile einfügen verschiebt ab der Auswahl nach unten; Spalte
  einfügen verschiebt nach rechts. Dabei bewegt sich jeweils der vollständige
  persistierte Zellrecord. Belegte Randzellen werden als möglicher Verlust
  vollständig aufgelistet.
- **FR-006:** Zeile löschen verschiebt darunterliegende Zellen nach oben;
  Spalte löschen verschiebt rechte Zellen nach links. Auch hier bewegt sich der
  vollständige Zellrecord; der letzte Rand wird mit kanonischen
  Standardwerten leer initialisiert.
- **FR-007:** Referenzen auf mitverschobene Zellen folgen ihrem fachlichen Ziel.
  Referenzen auf tatsächlich gelöschte Zellen werden zu `#REF!`.
- **FR-008:** `#REF!` bleibt im Formeltext und nach JSON-Save/Load sichtbar und
  liefert eine stabile Fehlerdiagnose statt eines veralteten Zahlenwerts.
- **FR-009:** Vorschau und Bestätigung nennen Operation, Bereich,
  Überschreibungen, Randverlust und Anzahl entstehender `#REF!`-Formeln in Text.
- **FR-010:** Abbruch, ungültige Referenz, Parserfehler oder Laufzeitfehler lässt
  Blatt, AutoCalc und aktuelle Auswahl unverändert.
- **FR-011:** Nach Erfolg werden betroffene Formeln genau einmal neu berechnet;
  nicht betroffene Werte bleiben unverändert.
- **FR-012:** Alle neuen Bedienwege erhalten `SHEET-*`-IDs; sämtliche früheren
  Vertrags-IDs bleiben Pflichtregression.
- **FR-013:** Alle Kopierziele werden aus derselben unveränderlichen
  Quellformel und demselben Blatt-Snapshot geplant. Überlappung darf weder
  kaskadieren noch von der Iterationsreihenfolge abhängen.
- **FR-014:** Nach einer strukturellen Verschiebung werden abgeleitete
  `Calculated`-, `OverWritten`- und `Locked`-Zustände aus dem verschobenen
  persistenten Zustand neu validiert; sie dürfen nicht als veraltete
  Anzeigeausnahme stehen bleiben.
- **FR-015:** Nach erfolgreicher Operation bleibt dieselbe gültige
  Zellkoordinate aktiv. Ihr Inhalt darf sich durch die bestätigte Verschiebung
  ändern; bei Abbruch bleiben Koordinate und Inhalt unverändert.
- **FR-016:** Vorschau und Anwendung verwenden denselben unveränderlichen
  Operationsplan einschließlich Referenzänderungen, Zellbewegungen,
  Randverlusten und erwarteter Nachberechnung.

*Requirements bind AST-aware relative copying, fixed-grid shifts, target-format
preservation, explicit impact previews, stable REF errors, atomicity, and full
old-plus-new regression.*

## Qualität, Architektur und Sicherheit / Quality, Architecture And Security

- Referenzen werden über Parser/AST verändert, niemals mit regulären
  Ausdrücken oder unstrukturiertem Textersatz.
- Planung und Ausführung werden getrennt: Eine unveränderliche Vorschau wird
  validiert und danach atomar angewendet.
- Formelkopie bewahrt ausschließlich die Ziel-Formatattribute; strukturelle
  Zeilen-/Spaltenoperationen verschieben dagegen den ganzen persistenten
  Zellrecord und validieren danach abgeleitete Zustände neu.
- Fail-safe defaults verhindern Teiländerungen und nicht bestätigten
  Datenverlust.
- C#/.NET bleibt die speichersichere Hauptlaufzeit; NIST SSDF und CWE Top 25
  gelten. ASVS, Zero Trust und AI-SBOM sind begründet `N/A`.
- TUI-Vorschau, Bestätigung und Fehlerzustände erfüllen die anwendbaren
  WCAG-2.2-AA-Kriterien und sind deutsch zuerst, englisch danach dokumentiert.

*AST-based rewriting, immutable previews, atomic application, fail-safe
defaults, secure C#/.NET, and accessible bilingual interaction are mandatory.*

## Abhängigkeiten, Risiken und Evidenz / Dependencies, Risks And Evidence

- Harter Vorgänger: Legacy-Kompatibilität; dadurch sind PL/0-Syntax und
  historischer Import bereits Bestandteil des aktuellen Produktvertrags.
- Risiken: Off-by-one-Fehler, Bezugskorruption, stiller Randverlust,
  Teilmutation und veraltete AutoCalc-Werte.
- Testfälle umfassen erste, mittlere und letzte Zeile/Spalte, Einzel- und
  Bereichsbezüge, verschachtelte Funktionen, PL/0-Aufrufe, leere und belegte
  Ränder, Abbruch, JSON-Rundreise und `#REF!`.
- Vollständige macOS-PTY-, VoiceOver-, DocFX/axe/lynx- und
  Security-Gates sind erforderlich.

*The feature depends on completed legacy compatibility and requires boundary,
reference, PL/0, atomicity, persistence, platform, accessibility, and security
evidence.*

## Erwartete Artefakte / Expected Artifacts

- AST-basierter Referenz-Umschreiber und unveränderlicher Operationsplan in
  TinyCalc Core.
- Atomare Formelkopie sowie Zeilen-/Spaltentransformationen mit
  verlustanzeigender Vorschau.
- Persistentes `#REF!`-Modell und rückwärtskompatible JSON-Verarbeitung.
- Neue `SHEET-*`-Vertrags-IDs, Unit-, Integrations-, Datei-, PTY- und
  A11Y-Tests sowie aktualisierte Hilfe, API-Dokumentation,
  Security-Evidenz und Projektstatistik.

*Expected artefacts include AST rewriting, immutable plans, atomic copy and
shift operations, persistent REF errors, contract IDs, tests, documentation,
security evidence, and statistics.*

## Abnahmekriterien / Acceptance Criteria

- **AC-001:** Eine Formelkopie in jeden gültigen Zielbereich erzeugt exakt die
  erwarteten relativen Bezüge und verändert keine Zielformatierung.
- **AC-002:** Ein außerhalb des Rasters liegender Zielbezug blockiert ohne
  Teiländerung.
- **AC-003:** Einfügen und Löschen an Anfang, Mitte und Ende jeder Achse liefert
  die erwartete Zell- und Formelzuordnung.
- **AC-004:** Gelöschte Ziele erzeugen reproduzierbar `#REF!`; Save/Load und
  Recalculate bewahren den Fehlerzustand.
- **AC-005:** Jede destruktive Vorschau kann abgebrochen werden; der vorherige
  Zustand bleibt byteweise gleich serialisierbar.
- **AC-006:** Alle bisherigen und neuen Vertrags-IDs bestehen auf demselben
  Commit und allen verbindlichen Plattformen.
- **AC-007:** Überlappende Vorwärts-, Rückwärts- und zweidimensionale
  Kopierbereiche liefern unabhängig von der Iterationsreihenfolge dasselbe
  Ergebnis aus dem ursprünglichen Quell-Snapshot.
- **AC-008:** Einfügen und Löschen verschiebt Inhalt, Status, Wert,
  Dezimalstellen und Feldbreite gemeinsam; abgeleitete Zustände entsprechen
  nach Recalculate den geltenden Zellinvarianten.
- **AC-009:** Nach Erfolg bleibt die aktive Koordinate bestehen; nach Abbruch
  ist die serialisierte Tabelle einschließlich Auswahl- und AutoCalc-Zustand
  unverändert.

*Acceptance proves relative copy, fixed-grid transformations, REF behavior,
atomic cancellation, persistence, and complete contract regression.*

## Annahmen und Entscheidungen / Assumptions And Decisions

- **IAD001 – beantwortet:** Das Raster bleibt fest bei 7 Spalten und 21 Zeilen.
- **IAD002 – beantwortet:** Formelkopie und Verschiebungen passen relative
  Referenzen an.
- **IAD003 – beantwortet:** Bezüge auf gelöschte Zellen werden als `#REF!`
  sichtbar, nicht blockiert oder still umgebogen.
- **IAD004 – beantwortet:** Dieses Feature folgt als eigener serieller Intake
  auf die echte Legacy-Kompatibilität.
- **IAD005 – beantwortet:** Strukturelle Operationen verschieben den
  vollständigen persistenten Zellzustand, während Formelkopie die
  Zielformatierung bewahrt.
- **IAD006 – beantwortet:** Überlappende Kopien verwenden einen
  unveränderlichen Quell-Snapshot und dürfen nicht kaskadieren.
- Delivery Authority bleibt `LocalImplementation`; keine Remote- oder
  Folgefeature-Berechtigung wird erteilt.

## Vollständiger englischer Vertragsblock / Complete English Contract

Deutsch: Die Ergänzung übersetzt Snapshot-, Zustands- und Atomaritätsregeln.
Festes Raster, Bestätigung und Abnahme bleiben unverändert.

### English: purpose, context, scope and boundaries

Audience: users, apprentices, teachers/developers/reviewers. Cell addresses/simple
formulas are assumed, not Spec Kit experience. Implement historic help's absent
copy/row-column operations with fixed learning grid, explainable references and
loss preview. Current A1:G21 stores content/flags/value/decimals/width with derived
display/overflow/calculation states but lacks copy/structural operations/public
AST rewriting. JSON/Print/AutoCalc/contract must stay consistent.
Target: immutable source snapshot, AST-relative copying, whole persistent record
shifts, visible persistent REF for deleted targets, atomic confirm, no change on
cancel/error, one consistent recalc. Scope: active formula to target range,
overlap, single/range/PL0 arguments, selected row/column in A1:G21, all persistent
state, cells/formulas/REF/edge-loss preview, explicit overwrite/loss confirmation,
recalc/AutoCalc/JSON/Print/help. Non-goals: growing/shrinking grid, absolute $
syntax, copied formatting (target format stays), silent neighbor redirects,
automatic destructive confirmation or general undo/redo.

### English: functional requirements

- FR-001: Source is valid formula cell, target range entirely A1:G21.
- FR-002: Relative references shift by source-target offset; any outside-grid reference blocks whole copy before mutation.
- FR-003: AST-rewrite ranges and nested built-in/PL0 references.
- FR-004: Preserve target decimals/width/other format; replace content only after confirmation.
- FR-005: Insert shifts down/right from selection, moving whole persistent records and listing all occupied edge losses.
- FR-006: Delete shifts below up/right-side left, moves whole records, initializes final edge with canonical empty defaults.
- FR-007: References follow moved semantic targets; truly deleted targets become #REF!.
- FR-008: REF persists in formula/JSON; stable diagnosis rather than stale number.
- FR-009: Text preview/confirm names operation/range/overwrite/edge losses/REF formula count.
- FR-010: Cancel/invalid reference/parser/runtime error preserves sheet/AutoCalc/selection.
- FR-011: Recalc affected formulas exactly once after success, preserve unaffected values.
- FR-012: Add SHEET-* IDs; keep old mandatory regression.
- FR-013: All targets planned from same immutable formula/sheet snapshot; overlap cannot cascade/depend on iteration.
- FR-014: Revalidate derived Calculated/OverWritten/Locked from shifted persistent state, no stale display exceptions.
- FR-015: Keep same valid active coordinate after success, content may shift; cancel keeps both.
- FR-016: Preview/application use same immutable plan including reference changes/moves/edge loss/expected recalc.

### English: governance, evidence, acceptance and decisions

No regex/unstructured rewriting. Separate validated immutable planning from
atomic execution. Copy preserves target format; structural moves whole records
and revalidates derived states. Fail-safe avoids partial/unconfirmed loss.
C#/.NET stays memory-safe, SSDF/CWE apply, local ASVS/Zero Trust/tooling AI-SBOM
are justified N/A. UI preview/confirm/errors meet WCAG AA/DE-first/EN-second.
Hard predecessor complete Legacy includes PL/0/import contract. Risks: off-by-one,
corrupted references, silent loss/partial mutations/stale AutoCalc. Test first/
middle/last axes, single/range/nested/PL0, empty/occupied edges, cancel/JSON/REF.
Full macOS PTY/VoiceOver/DocFX/axe/lynx/security gates required.
Artifacts: Core AST rewriter/immutable plan, atomic copy/shifts/loss preview,
persistent REF/backward-compatible JSON, SHEET-* plus old tests/unit/integration/
file/PTY/A11Y, help/API/security/statistics.

- AC-001: Valid copies have exact relative references, unchanged target format.
- AC-002: Outside-grid target references block without partial mutation.
- AC-003: Insert/delete at beginning/middle/end of each axis gives expected cells/formulas.
- AC-004: Deleted targets reproducibly yield REF preserved by save/load/recalc.
- AC-005: All destructive previews cancel; prior state serializes byte-identically.
- AC-006: Old/new IDs pass on one commit/all binding platforms.
- AC-007: Forward/backward/2D overlap has same original-snapshot result independent of iteration.
- AC-008: Content/status/value/decimals/width move together; derived states satisfy invariants after recalc.
- AC-009: Success keeps coordinate; cancel keeps serialized sheet/selection/AutoCalc.

IAD001 keeps 7x21; IAD002 relative rewriting; IAD003 visible REF for deleted cells,
not blocking/silent redirect; IAD004 serial Legacy predecessor; IAD005 whole-record
shifts versus target-format copy; IAD006 immutable/non-cascading overlap.
Specify only prepares matching spec; separately requested Autonomous stops
without full Legacy. Delivery stays LocalImplementation with no remote/bypass/
secrets/follow-up authority on that feature from this maintenance delivery.

<!-- intake-authoring:prompts -->
## Getrennte Folgeaufträge / Separate follow-up requests

Spec Kit führt von der Anforderung zur Spezifikation. Wähle erst nach Prüfung der Reihenfolge und eigenem Auftrag eine Alternative. Specify beschreibt das Feature. Autonomous bearbeitet genau dieses Feature lokal.

*Spec Kit turns a requirement into a specification. Check order and obtain a separate request before choosing. Specify describes the feature. Autonomous handles that single feature locally.*

### Specify
<!-- spec-kit-command-id: speckit.specify -->
```text
$speckit-specify Verwende requirements/intakes/active/Lastenheft_Formelkopie-und-Tabellenoperationen_V1.md und alle zugehörigen Voraussetzungen. Nur Spezifikation. Keine Implementierung, Commits oder Remote-Aktionen.
```

### Autonomous
<!-- spec-kit-command-id: speckit.autonomous -->
```text
$speckit-autonomous Bearbeite genau requirements/intakes/active/Lastenheft_Formelkopie-und-Tabellenoperationen_V1.md im Modus LocalImplementation unter Beachtung aller Abhängigkeiten und Abnahmeregeln. Keine Veröffentlichung, Remote-Aktion, Umgehung, Geheimnisse oder Folgefeatures.
```
<!-- intake-authoring:end -->

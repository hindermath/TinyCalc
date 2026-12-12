<!-- intake-authoring:begin -->
# TC1-01 · Arbeitsblätter ohne Maus bedienen / Use sheets without a mouse

[Begriffe und Lieferbedingungen / Terms and delivery conditions](../../roadmap.md) · Formeln und Tabellen / Formulas and sheets

Für Auszubildende ab Jahr 1 genügt eine einfache Rechnung. Der erste Schritt ist die Prüfung der Vorgänger. Die vorhandene Terminalanwendung ist Ausgangspunkt.
Voraussetzung für die Umsetzung / Required before implementation: [TUI-Funktionsabnahme-und-Regressionsvertrag](../archive/Lastenheft_TUI-Funktionsabnahme-und-Regressionsvertrag.md).

*First-year learners need only basic arithmetic. Check predecessors first. Start from the existing terminal application.*

## Auftrag und Grenzen / Scope and limits

**TC1-01-FR** · Prüfe Zelladresse, Wert, Fokus und Dialogrückkehr mit macOS-Terminal und VoiceOver. Behalte den Produktvertrag für alle neuen Dialoge bei.

*Verify address, value, focus and dialog return on macOS with VoiceOver. Apply the product contract to future dialogs.*

Ausgenommen sind weitere Arbeiten am Thema „Frameworkwechsel“. / *Excluded here: Framework migration.*

## Übung und Abnahme / Exercise and acceptance

**TC1-01-AC** · Bearbeite A1 und verlasse einen Dialog mit Escape. Adresse und Inhalt werden vorgelesen, der Fokus kehrt zurück.

*Edit A1 and dismiss a dialog with Escape. Hear address and value and return focus.*

```mermaid
flowchart LR
  P["Bestand / Baseline"] --> S["Arbeitsblätter ohne Maus bedienen / Use sheets without a mouse"]
  S --> T["TC1-01-AC · Vergleich / Check"]
```

Nach den oben genannten Voraussetzungen folgt „Arbeitsblätter ohne Maus bedienen“. Vergleiche anschließend Soll und Ist in TC1-01-AC und halte Abweichungen offen.

*Once the listed prerequisites hold, complete “Use sheets without a mouse”. Compare expected and actual results in TC1-01-AC and keep differences open.*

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
**Vorausgesetztes Wissen:** Grundlegende Tastaturbedienung; Kenntnisse über Screenreader oder Spec Kit werden nicht vorausgesetzt
**Profil:** `level2-lastenheft`
**Reihenfolge:** Nach der vollständigen TUI-Funktionsabnahme und vor dem internen Rename

*Status: Ready for review. This intake follows complete TUI functional
acceptance and precedes the internal rename.*

## Begriffe beim ersten Gebrauch / Terms At First Use

### Deutsch

- **A11Y:** Kurzform für Barrierefreiheit; zwischen `A` und `Y` stehen elf
  ausgelassene Buchstaben.
- **Screenreader:** Software, die sichtbaren Text und Bedienelemente vorliest
  oder an eine Braillezeile überträgt.
- **PTY:** ein Pseudoterminal für echte, automatisierte oder manuelle
  Terminalbedienung.
- **Fokus:** das aktuell per Tastatur bedienbare Element.
- **Impact-Klasse:** die im Produktvertrag festgelegte Einstufung, welche
  Prüfungen eine Änderung auslöst.

### English

- **A11Y:** short form for accessibility; eleven letters are omitted between
  `A` and `Y`.
- **Screen reader:** software that speaks visible text and controls or sends
  them to a Braille display.
- **PTY:** a pseudo-terminal for real automated or manual terminal interaction.
- **Focus:** the control currently operated from the keyboard.
- **Impact class:** the product-contract category that selects required checks.

## Zweck / Purpose

TinyCalc muss vollständig per Tastatur bedienbar, textuell verständlich und in
den anwendbaren Kriterien mit WCAG 2.2 Level AA vereinbar sein. Farbe, Position
oder Fokusrahmen dürfen nie allein Bedeutung tragen. Die Abnahme verbindet
automatisierte Prüfungen mit echten macOS-PTY- und VoiceOver-Bedienpfaden.

*TinyCalc must remain keyboard-operable, text-first, and conformant with
applicable WCAG 2.2 AA criteria. Automated checks are combined with real macOS
PTY and VoiceOver interaction.*

## Aktueller Zustand / Current State

- Die Terminal.Gui-Migration ist technisch abgeschlossen und kein Auftrag
  dieses Intakes.
- TinyCalc verwendet die jeweils im Repository ausdrücklich gepinnte und
  freigegebene Terminal.Gui-Version.
- Raster, Status- und Nachrichtenzeile, Menüs, Dialoge und mehrseitige Hilfe
  sind vorhanden, aber noch nicht vollständig mit realen Tastatur- und
  Screenreader-Pfaden abgenommen.
- Der vorgelagerte Produktvertrag inventarisiert alle aktuellen Tasten,
  Befehle, Dialoge, Datei-, Formel- und Hilfepfade.
- DocFX besitzt einen eigenen HTML-A11Y-Pfad mit Playwright/axe und lynx, der
  bei DocFX-Änderungen verbindlich ist.

*The migration is complete. Existing UI paths are inventoried by the preceding
product contract, but complete real-keyboard and screen-reader evidence is
still required.*

## Zielzustand / Target State

- Jede aktive Vertrags-ID besitzt eine tastaturbedienbare, textuell erkennbare
  und fokussichere Darstellung.
- Status, Fehler, Bestätigungen, Auswahl und Hilfe bleiben ohne Farbe
  verständlich.
- Automatisierte TUI-/PTY-Prüfungen und impact-gebundene VoiceOver-Nachweise
  beziehen sich auf denselben Commit.
- DocFX-Inhalte erfüllen den dokumentierten axe- und lynx-Nachweis.
- Spätere Features erweitern die A11Y-Vertrags-IDs additiv und führen die
  erforderlichen Gates dauerhaft erneut aus.

*Every active contract path gains keyboard, text, focus, PTY, screen-reader,
and documentation evidence appropriate to its impact.*

## Umfang / Scope

- Hauptfenster, Menü, Raster, aktive Zelle, Status- und Nachrichtenzeile.
- Sämtliche im Produktvertrag aufgeführten Navigationstasten und Aliasse.
- Editor, Befehlspalette sowie Load-, Save-, Print-, Format- und
  Clear-Bestätigungen einschließlich Abbruch.
- Hilfe mit Buttons, `P`/`N`, `Esc`, Seitenstatus und vollständiger
  Shortcut-Referenz.
- Fokusreihenfolge, sichtbarer Fokus, Kontrast, Textfeedback und Terminalgrößen.
- macOS-PTY und impact-gebundene VoiceOver-Sitzung.
- DocFX/axe/lynx bei geänderten Dokumentations- oder API-Seiten.

*Scope covers every current TUI interaction, dialog, help path, focus and text
state, required platforms, real-terminal evidence, and documentation A11Y.*

## Nicht-Ziele / Non-Goals

- Keine erneute Terminal.Gui-Migration und kein automatisches
  Dependency-Upgrade.
- Keine Änderung der Formel- oder Tabellenfachlogik ohne einen während der
  A11Y-Prüfung bestätigten Funktionsdefekt.
- Keine Maus als alleiniger oder primärer Bedienweg.
- Keine Behauptung nativer UI-Automation-Semantik, die Terminal und Framework
  nicht bereitstellen.
- Kein interner Rename; er folgt als eigener Intake nach erfolgreicher A11Y-
  Abnahme.

*This intake does not repeat the migration, upgrade dependencies, redesign
spreadsheet logic, require pointer-only interaction, claim unavailable native
automation semantics, or perform the later rename.*

## Funktionale Anforderungen / Functional Requirements

- **R-A11Y-CALC-01:** Status- und Hilfetexte müssen alle kontextuell verfügbaren
  Tasten aus dem Produktvertrag vollständig und ohne widersprüchliche
  Doppelbelegung erklären.
- **R-A11Y-CALC-02:** Jede benutzerinitiierte Aktion erzeugt eine eindeutige
  sichtbare Textmeldung für Erfolg, Abbruch oder Fehler. Reine Farb- oder
  Positionsänderung genügt nicht.
- **R-A11Y-CALC-03:** Die mehrseitige Hilfe enthält eine strukturierte,
  textbrowser- und screenreadergeeignete Shortcut- und Befehlsreferenz.
- **R-A11Y-CALC-04:** Ein Preflight bestätigt die abgeschlossene Migration und
  löst die aktuell freigegebene Repository-Pin- und Lockquelle auf. Der Zustand
  wird als `AlreadySatisfied` belegt; Drift löst die vollständigen
  Kompatibilitäts-, PTY- und A11Y-Gates aus, aber kein automatisches Upgrade.
- **R-A11Y-CALC-05:** Text erreicht mindestens 4,5:1 Kontrast und große
  Textdarstellung mindestens 3:1, soweit das Terminal Farben kontrollierbar
  wiedergibt. Nicht-Text-Fokus- und Auswahlindikatoren erreichen die
  anwendbaren WCAG-2.2-AA-Anforderungen und besitzen zusätzlich Textbedeutung.
- **R-A11Y-CALC-06:** Alle Dialoge besitzen eine logische Fokusreihenfolge,
  eindeutig beschriftete Aktionen und vollständige Tastaturpfade für
  Bestätigen und Abbrechen.
- **R-A11Y-CALC-07:** Prozessbasierte PTY-Tests führen Navigation, Bearbeitung,
  Befehle, Hilfe, Datei- und Fehlerpfade mit beobachtbaren Textresultaten aus.
- **R-A11Y-CALC-08:** `A11yImpact`, größere TUI-Änderungen,
  Dependency-Drift und Release-Closeout verlangen eine dokumentierte
  macOS-VoiceOver-Sitzung; reine Textänderungen ohne TUI- oder DocFX-Wirkung
  wiederholen sie nicht.
- **R-A11Y-CALC-09:** Jede DocFX-Regeneration wird auf repräsentativen Seiten
  mit Playwright plus `@axe-core/playwright` und zusätzlich mit `lynx`
  textorientiert geprüft.
- **R-A11Y-CALC-10:** Alle Nachweise werden als stabile `A11Y-*`-IDs an den
  wachsenden Produktvertrag gebunden; alle früheren aktiven IDs bleiben
  Pflichtregression.

*Requirements cover contract-driven labels, text feedback, help, dependency
preflight, contrast, focus, PTY, VoiceOver, DocFX, and additive contract IDs.*

## Qualität, Sicherheit und Governance / Quality, Security And Governance

- WCAG 2.2 Level AA ist die konkrete Basis, soweit Kriterien auf Terminal oder
  HTML anwendbar sind.
- C#/.NET bleibt die speichersichere Hauptlaufzeit. NIST SSDF und CWE Top 25
  gelten immer.
- SBOM und SLSA gelten für verteilbare Artefakte; VEX wird bei bekannten
  Schwachstellen gepflegt.
- ASVS und Zero Trust sind für die lokale TUI begründet `N/A`. AI-SBOM ist
  `N/A`, weil KI nur Entwicklungswerkzeug ist.
- Dokumentation und Lerntexte stehen deutsch zuerst und englisch danach auf
  CEFR-B2-Niveau und bleiben für Braillezeile und Textbrowser verständlich.

*The quality boundary applies WCAG 2.2 AA, secure C#/.NET, NIST SSDF, CWE Top
25, applicable supply-chain evidence, and bilingual text-first delivery.*

## Abhängigkeiten, Risiken und Evidenz / Dependencies, Risks And Evidence

- Harter Vorgänger: vollständige TUI-Funktionsabnahme mit aktuellem
  Produktvertrag.
- Harter Nachfolger: interner Rename von MicroCalc zu TinyCalc.
- Risiken sind unvollständige Shortcut-Texte, Fokusverlust, rein farbliche
  Zustände, abgeschnittene Statusmeldungen, falsche Dialogabbruchpfade,
  Terminaltreiber-Unterschiede und nicht reproduzierbare VoiceOver-Nachweise.
- Evidenz umfasst Unit-/TUI-/PTY-Tests, macOS-Build,
  commitgebundene macOS-PTY-/VoiceOver-Protokolle und DocFX/axe/lynx.
- Unsicherer Impact wird fail-safe als `FunctionalImpact + A11yImpact`
  klassifiziert.

*The intake depends on the functional contract and produces automated,
cross-platform, real-terminal, VoiceOver, and documentation evidence before
the rename.*

## Erwartete Artefakte / Expected Artifacts

- Vertragsgebundene Shortcut-, Fokus-, Status-, Dialog- und Hilfeverbesserungen.
- `A11Y-*`-Testfälle und Evidence-Matrix für automatisierte und manuelle
  Nachweise.
- Reproduzierbare macOS-PTY- und VoiceOver-Bedienprotokolle.
- Aktualisierte zweisprachige Hilfe, DocFX-Ausgabe und axe-/lynx-Evidenz, wenn
  diese Inhalte betroffen sind.
- Aktualisierte A11Y-/Security-Dokumentation und Projektstatistik nach den
  Repository-Regeln.

*Expected artefacts include accessible interaction updates, contract tests,
real-terminal evidence, documentation proof, security evidence, and
statistics.*

## Abnahmekriterien / Acceptance Criteria

- **AK-A11Y-CALC-01:** Jede aktive Vertrags-ID ist vollständig per Tastatur
  erreichbar und liefert eindeutigen sichtbaren Text.
- **AK-A11Y-CALC-02:** Erfolg, Abbruch und Fehler aller Dialoge verändern Fokus
  und Daten nur wie dokumentiert.
- **AK-A11Y-CALC-03:** Hilfe und Status erklären alle aktuellen Tasten und
  Befehle ohne Widerspruch.
- **AK-A11Y-CALC-04:** Der Dependency-Preflight belegt Migration und aktuellen
  Pin versionsneutral; Drift löst die Vollmatrix aus und kein Pfad führt ein
  Upgrade durch.
- **AK-A11Y-CALC-05:** Kontrast-, Fokus- und Nicht-Farb-Prüfungen bestehen für
  Raster, Auswahl, Menü, Dialoge, Status und Nachrichten.
- **AK-A11Y-CALC-06:** macOS-PTY und die geforderte
  VoiceOver-Sitzung bestehen für denselben Commit.
- **AK-A11Y-CALC-07:** Geänderte DocFX-Seiten besitzen keine serious/critical
  axe-Verstöße und sind mit lynx vollständig verständlich.
- **AK-A11Y-CALC-08:** Alle früheren und neuen `A11Y-*`-Vertrags-IDs bestehen;
  Build, Unit-Test oder Smoke allein können den Abschluss nicht ausweisen.

*Acceptance proves complete keyboard and text paths, safe dialogs, current
dependency evidence, contrast, cross-platform PTY/VoiceOver, DocFX A11Y, and
full contract regression.*

## Annahmen und Entscheidungen / Assumptions And Decisions

- **IAD001 – beantwortet:** Die Terminal.Gui-Migration ist abgeschlossen und
  wird als `AlreadySatisfied` belegt, nicht erneut implementiert.
- **IAD002 – beantwortet:** Funktionsabnahme ist harter Vorgänger; Rename folgt
  erst nach dieser A11Y-Abnahme.
- **IAD003 – beantwortet:** Dependency-Anforderungen bleiben versionsneutral;
  maßgeblich ist der aktuelle freigegebene Repository-Pin zur Ausführungszeit.
- **IAD004 – beantwortet:** Vollständige Automation bleibt dauerhaft aktiv;
  reale macOS-PTY-/VoiceOver-Evidenz folgt den verbindlichen Impact-Triggern.
- Delivery Authority bleibt `LocalImplementation`; dieses Intake erteilt keine
  Commit-, Push-, PR-, Merge-, Bypass- oder Folgefeature-Berechtigung.

## Vollständiger englischer Vertragsblock / Complete English Contract

Deutsch: Die englische Fassung ergänzt alle Detailregeln. Deutsche Abnahme-IDs,
Schwellenwerte und Impact-Trigger bleiben unverändert.

### English: purpose, scope and boundaries

Audience: users, apprentices, teachers, developers and reviewers. Basic keyboard
use is assumed, not screen-reader/Spec Kit knowledge. Migration is complete,
not reimplemented. Use the execution-time approved Terminal.Gui pin. Existing
grid/status/messages/menus/dialogs/paged help still need full keyboard/screen-reader
proof against the preceding contract. DocFX has its own Playwright/axe/lynx path.
Every active ID must be keyboard-operable, text-recognizable and focus-safe.
Color, position or focus frames alone never carry meaning. Status/errors/confirm/
selection/help are understandable without color; PTY/VoiceOver/automation use
one commit; later features add A11Y IDs and repeat required gates.
Scope: main window/menu/grid/active cell/status/messages, every navigation alias,
editor/palette, Load/Save/Print/Format/Clear including cancel, help buttons/P/N/
Esc/page status/shortcuts, focus order/visibility/contrast/text/sizes,
macOS PTY/impact-bound VoiceOver, affected DocFX/API.
Non-goals: repeated migration/upgrades, formula/sheet redesign unless A11Y review
confirms a functional defect, pointer-primary use, unavailable native automation
semantics or the later rename.

### English: functional requirements

- R-A11Y-CALC-01: Explain every contextually available contract key without contradictory assignments.
- R-A11Y-CALC-02: Each user action produces clear visible success/cancel/error text; color/position change alone is insufficient.
- R-A11Y-CALC-03: Paged help contains a structured shortcut/command reference usable by text browsers/screen readers.
- R-A11Y-CALC-04: Preflight proves migration AlreadySatisfied and resolves pin/lock sources; drift invokes full compatibility/PTY/A11Y, no upgrade.
- R-A11Y-CALC-05: Text contrast >=4.5:1, large text >=3:1 where terminal colors are controllable; non-text focus/selection meets applicable WCAG AA and has textual meaning.
- R-A11Y-CALC-06: Dialogs have logical focus order, clear action labels and keyboard confirm/cancel paths.
- R-A11Y-CALC-07: Process PTY tests exercise navigation/edit/commands/help/file/error paths with observable text results.
- R-A11Y-CALC-08: A11yImpact, major TUI work, dependency drift and release closeout require documented macOS VoiceOver; text-only work without TUI/DocFX effect does not repeat it.
- R-A11Y-CALC-09: Every DocFX regeneration is checked on representative pages with Playwright/@axe-core/playwright and lynx.
- R-A11Y-CALC-10: Bind proof to stable A11Y-* IDs; retain all old active IDs as mandatory regression.

### English: governance, dependencies and artifacts

Apply WCAG 2.2 AA where terminal/HTML criteria fit, memory-safe C#/.NET,
NIST SSDF/CWE Top 25, SBOM/SLSA for distributable artifacts and VEX for known
vulnerabilities. Local ASVS/Zero Trust and tooling-only AI-SBOM are justified N/A.
Deliver DE-first/EN-second B2 readable with Braille/text browsers.
Hard order: complete functional contract -> A11Y -> rename. Risks: incomplete
shortcuts, focus loss, color-only states, clipped messages, wrong cancellation,
driver differences/non-reproducible VoiceOver. Unclear impact is FunctionalImpact
+ A11yImpact. Evidence/artifacts: accessible shortcut/focus/status/dialog/help,
A11Y-* tests and automated/manual matrix, unit/TUI/PTY/macOS proof,
reproducible commit-bound macOS PTY/VoiceOver logs, affected bilingual help/DocFX/
axe/lynx, A11Y/security documentation and statistics.

### English: acceptance and decisions

- AK-A11Y-CALC-01: Every active ID is fully keyboard-reachable and produces clear visible text.
- AK-A11Y-CALC-02: Dialog success/cancel/error changes focus/data only as documented.
- AK-A11Y-CALC-03: Help/status explains every key/command without contradiction.
- AK-A11Y-CALC-04: Neutral preflight proves migration/current pin; drift invokes full matrix; no path upgrades.
- AK-A11Y-CALC-05: Grid/selection/menu/dialog/status/message contrast/focus/non-color checks pass.
- AK-A11Y-CALC-06: macOS PTY and required VoiceOver pass on one commit.
- AK-A11Y-CALC-07: Changed DocFX has no serious/critical axe violation and is fully understandable with lynx.
- AK-A11Y-CALC-08: All old/new A11Y IDs pass; build/unit/smoke alone cannot close acceptance.

Answered IAD001..004 bind AlreadySatisfied migration, function predecessor/rename
successor, execution-time neutral approved pin and permanent automation plus
impact-triggered PTY/VoiceOver. Specify prepares only the matching specification;
separately requested Autonomous stops without functional acceptance/current pin
and stays LocalImplementation. No commit/push/PR/merge/bypass/follow-up authority
is conferred on that future feature by this maintenance delivery.

<!-- intake-authoring:prompts -->
## Getrennte Folgeaufträge / Separate follow-up requests

Spec Kit führt von der Anforderung zur Spezifikation. Wähle erst nach Prüfung der Reihenfolge und eigenem Auftrag eine Alternative. Specify beschreibt das Feature. Autonomous bearbeitet genau dieses Feature lokal.

*Spec Kit turns a requirement into a specification. Check order and obtain a separate request before choosing. Specify describes the feature. Autonomous handles that single feature locally.*

### Specify
<!-- spec-kit-command-id: speckit.specify -->
```text
$speckit-specify Verwende requirements/intakes/active/Lastenheft_A11Y_TUI.md und alle zugehörigen Voraussetzungen. Nur Spezifikation. Keine Implementierung, Commits oder Remote-Aktionen.
```

### Autonomous
<!-- spec-kit-command-id: speckit.autonomous -->
```text
$speckit-autonomous Bearbeite genau requirements/intakes/active/Lastenheft_A11Y_TUI.md im Modus LocalImplementation unter Beachtung aller Abhängigkeiten und Abnahmeregeln. Keine Veröffentlichung, Remote-Aktion, Umgehung, Geheimnisse oder Folgefeatures.
```
<!-- intake-authoring:end -->

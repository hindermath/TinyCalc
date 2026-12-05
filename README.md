# MicroCalc .NET 11 (Terminal.Gui)

Model Routing Governance **0.2.6** und Autonomous Run Governance **0.4.10**:
Diese Lieferung aktualisiert die lokale Preset-Integration und den geprüften
normalen Ausführungspfad. [Nachweis und Grenzen](docs/maintenance/model-routing-v026-installation.md).

[Aktueller Dokumentationspatch-Pilot / Current documentation patch pilot](docs/maintenance/documentation-patch-pilot-2026-10-24.md).

[GSDB 3.4.4: Pilotrollout / pilot rollout](docs/maintenance/gsdb-344-pilot-2026-10-20.md).

DE: Der [Governance-Pilot vom 03.10.2026](docs/maintenance/coordinated-governance-oct03.md)
bindet fuenf neue Preset-Releases und das genehmigte Wartungspaket. Technische
Installation ist keine Produkt-, Risiko- oder regulatorische Freigabe.
EN: The linked pilot binds five released presets and approved maintenance files;
technical installation grants no product, risk or legal approval.

<!-- learner-a11y-baseline:start -->
## Lernenden- und A11Y-Basis / Learner and A11Y Baseline

Dieses Lern- und Referenzprojekt richtet sich ab dem ersten Ausbildungsjahr an
Fachinformatiker*innen aller vier Fachrichtungen, IT-System-Elektroniker*innen,
Kaufleute für IT-System-Management und Kaufleute für Digitalisierungsmanagement
sowie Entwickelnde ohne vertieftes Governance-Wissen. Inhalte stehen auf Deutsch zuerst und Englisch
danach, verwenden ungefähr CEFR B2, erklären Fachbegriffe beim ersten Auftreten
und setzen keine Spec-Kit-Erfahrung voraus. Abhängigkeiten, Zustände und
Entscheidungen bleiben ohne ausschließlich visuelle Darstellung verständlich.
`Programmierung #include<everyone>` und WCAG 2.2 Level AA sind die Prüfbasis,
soweit die Kriterien anwendbar sind.

*This learning and reference project targets all four IT training occupations,
including all four IT specialist disciplines, from the first training year,
and developers without specialist governance knowledge. Content is
German-first/English-second at about CEFR B2, explains technical terms at first
use, assumes no prior Spec Kit experience, and never relies on visual-only
dependency, state, or decision information. `Programmierung #include<everyone>`
and WCAG 2.2 Level AA are the review baseline wherever applicable.*
<!-- learner-a11y-baseline:end -->

Dieses Repository ist ein oeffentliches Anschauungsprojekt fuer eine agentische Portierung:

- Ausgangspunkt: historische Borland MicroCalc Beispielanwendung in Pascal
- Ziel: moderne C# 15/.NET 11 Beispielanwendung mit Terminal UI
- Zweck: nachvollziehbar zeigen, wie Agentic-AI einen strukturierten Port von Legacy-Code umsetzen kann

## Projektziel

Die alte MicroCalc-Beispielanwendung (`CALC.PAS`, `CALC.INC`, `CALC.HLP`) wurde als Referenz analysiert und in eine neue Architektur ueberfuehrt:

- Runtime: .NET 11
- UI: Terminal.Gui
- Domainenlogik: getrennt von UI
- Tests: Core-Tests + erweiterte Regressionstests
- Hilfe: integrierte Help-Ansicht auf Basis von `CALC.HLP`

## Originalquellen (Legacy)

Im Repository enthalten:

- `CALC.PAS`
- `CALC.INC`
- `CALC.HLP`

Diese Dateien dienen als fachliche Referenz fuer Verhalten, Formelsprache, Bedienung und Help-Inhalte.

## Ergebnisarchitektur

### Solution/Projekte

- `MicroCalc.sln`
- `src/MicroCalc.Core`
- `src/MicroCalc.Tui`
- `tests/MicroCalc.Core.Tests`

In erweiterten PR-Branches zusaetzlich:
- `tests/MicroCalc.Tui.Tests`

### Schichtenmodell

- `MicroCalc.Core`
  - Zellmodell / Spreadsheet-Domain
  - Formelparser + Evaluator
  - Recalculate / AutoCalc / Format-Logik
  - Persistenz (JSON) + Print-Export
- `MicroCalc.Tui`
  - Terminal.Gui Anwendung
  - Grid-Rendering
  - Eingabedialoge
  - Command-Palette
  - Hilfeanzeige

## Funktionsumfang der Portierung

### Spreadsheet

- Grid A..G und 1..21 (147 Zellen)
- Zelltypen analog Legacy (Text, Numeric, Formula, etc.)
- Navigation ueber Pfeiltasten und klassische Ctrl-Belegung

### Formelsprache

Unterstuetzt:

- Operatoren: `+`, `-`, `*`, `/`, `^`
- Zellreferenzen: `A1`
- Bereichssumme: `A1>B5`
- Funktionen: `ABS`, `SQRT`, `SQR`, `SIN`, `COS`, `ARCTAN`, `LN`, `LOG`, `EXP`, `FACT`
- Erweiterte Funktionen: `MIN`, `MAX`, `AVERAGE`, `COUNT`, `IF`, `ROUND`

### Bedien- und Formelvertrag / Interaction and formula contract

Deutsch: Die lokale Implementierung von Feature 006 wird noch abgenommen.
Die [lesbare Vertragsbeschreibung](docs/contracts/tui/README.md) und die
[migrierte Hilfe](docs/help/microcalc-help.md) erklären die einzelnen Wege.

- Das Raster reicht von A1 bis G21. Randnavigation läuft innerhalb dieses Rasters weiter.
- Rechts: Pfeil, Ctrl-D, Ctrl-M, Enter oder Ctrl-G; links: Pfeil, Ctrl-S oder Ctrl-A.
  Oben: Pfeil oder Ctrl-E; unten: Pfeil, Ctrl-X oder Ctrl-J.
- Esc öffnet vorhandenen Zellinhalt; ASCII 32–126 startet neuen Inhalt.
  `/` öffnet nur im Raster die Palette; im Editor bleibt es Text oder Division.
- Im Editor bewegen Ctrl-S/D nach links/rechts, Ctrl-A/F an Anfang/Ende.
  DEL/Ctrl-G löschen links/rechts; Ctrl-V/Ins wechseln Einfügen/Überschreiben.
  Enter bestätigt OK, Esc/Cancel verwirft Änderungen. Zellinhalt ist auf 70 Zeichen begrenzt.
- In der Palette wählen Q/L/S/R/P/F/A Quit/Load/Save/Recalculate/Print/Format/AutoCalc.
- Potenzen binden rechts und vor Vorzeichen: `2^3^2=512`, `-2^2=-4`,
  `(-2)^2=4`, `2^-2=0.25`. Division und Subtraktion binden links.
- FACT akzeptiert nur ganze Zahlen von 0 bis 33; FACT(0)=1. SIN/COS und ARCTAN verwenden Bogenmaß.
  LN verwendet Basis e, LOG Basis 10; Argumente müssen positiv sein.
- MIN/MAX/AVERAGE einer leeren numerischen Menge ergeben 0; COUNT zählt nur Zahlen.
  `A1>B5` bleibt Bereichssumme; Zellvergleich: `IF(A1-B1>0,1,0)`.
- ROUND rundet Halbwerte weg von null. Nichtnegative Präzision wird abgeschnitten:
  0..15 sind zulässig, 15.9 wird 15; 16 und negative Rohwerte sind Fehler.
- Numerische Ergebnisse müssen endlich sein. Fehlerhafte Load-Daten ersetzen kein Teilblatt.
  Load akzeptiert höchstens 128 KiB JSON mit maximal 16 Verschachtelungsebenen.
  Eine Neuberechnung speichert Zellwerte nur für diesen Lauf zwischen und beendet
  übermäßige Referenzarbeit mit einem Fehler. Save/Load nutzen JSON, Print exportiert
  Text; `.MCS`-Import bleibt außerhalb des Umfangs.

English: Feature 006 is implemented locally and still awaits acceptance. Follow
the linked readable contract and migrated help for individual interaction paths.

- The grid is A1 through G21; edge navigation wraps within that grid.
- Right: arrow, Ctrl-D, Ctrl-M, Enter or Ctrl-G; left: arrow, Ctrl-S or Ctrl-A.
  Up: arrow or Ctrl-E; down: arrow, Ctrl-X or Ctrl-J.
- Esc opens existing cell contents; ASCII 32–126 starts new contents.
  `/` opens the palette only in the grid; in the editor it remains text or division.
- Editor Ctrl-S/D move left/right; Ctrl-A/F move to start/end. DEL/Ctrl-G delete
  left/right; Ctrl-V/Ins toggle insert/overwrite. Enter accepts OK; Esc/Cancel
  discards changes. Cell contents are limited to seventy characters.
- Palette Q/L/S/R/P/F/A select Quit/Load/Save/Recalculate/Print/Format/AutoCalc.
- Powers associate right and bind before signs; the four examples above apply.
  Division and subtraction associate left. FACT accepts integers 0–33, FACT(0)=1.
- SIN/COS and ARCTAN use radians; LN is base e, LOG base ten, with positive arguments.
- MIN/MAX/AVERAGE return zero for no numeric cells; COUNT counts only numbers.
  `A1>B5` remains a range sum; compare cells with `IF(A1-B1>0,1,0)`.
- ROUND rounds midpoints away from zero. Truncate nonnegative precision to 0–15:
  15.9 becomes 15; 16 and negative raw precision are errors.
- Numeric results must be finite. Invalid loads never partially replace a sheet.
  Load accepts at most 128 KiB of JSON with at most sixteen nesting levels.
  Recalculation caches cell values only for that run and rejects excessive
  reference work. Save/Load use JSON and Print exports text; `.MCS` import
  remains out of scope.

### Commands (TUI)

- Load
- Save
- Recalculate
- Print
- Format
- AutoCalc
- Help
- Clear
- Quit

### Hilfe

- Laufzeit-Hilfe aus `CALC.HLP`
- Seitenweise Navigation im Help-Dialog
- Migrierte inhaltliche Fassung unter `docs/help/microcalc-help.md`

## Datenformate

- Neues natives Speicherformat: JSON (`.mcalc.json`)
- Print-Export als Textdatei (`.lst`/`.txt`-artig)
- Legacy `.MCS` Import ist bewusst nicht Teil des Scopes

## Agentic-AI Vorgehensmodell (wie die Portierung umgesetzt wurde)

Die Portierung wurde in klaren, reproduzierbaren Schritten durchgefuehrt:

1. Legacy-Analyse
- Modulweise Analyse von Pascal-Code und Help-Datei
- Ableitung von Kernfunktionen und Verhaltensregeln

2. Zielarchitektur definieren
- Trennung Core vs. UI vs. Tests
- Plan in `requirements/baseline/PLAN_MICROCALC_CSHARP_DOTNET10.pre-intake-split.2026-07-26.md`

3. Initialer Port
- Core-Domain + Evaluator + Persistenz
- Terminal.Gui Frontend
- Basis-Tests und CI

4. Qualitaetsausbau
- Golden Regression Suite fuer Formeln
- TUI-Smoke-Tests inkl. `--smoke` Modus
- Help-Pfad-Fix fuer robuste Datei-Aufloesung

5. PR-basierter Delivery-Flow
- Mehrere kleine, nachvollziehbare `codex/*` Branches
- PR-Textdateien unter `docs/`
- Nach jedem Merge: neuer Folge-Branch fuer weitere Aenderungen

## Teststrategie

### Core Tests

In `tests/MicroCalc.Core.Tests`:
- Engine- und Evaluator-Tests
- Persistenz-Roundtrip
- Format/Locking
- Formel-Golden-Cases (in entsprechenden PR-Branches)

### TUI Smoke Tests

In `tests/MicroCalc.Tui.Tests` (in erweiterten PR-Branches):
- Smoke-Runner mit Help-Datei
- Negativfall bei fehlender Help-Datei
- CLI-Smokemode (`--smoke`)

## Lokales Starten

Zum Bauen das in `global.json` angegebene .NET SDK 11 verwenden. Für Tests
und die Ausführung wird .NET 11 (`net11.0`) benötigt.

Build with the .NET 11 SDK specified in `global.json`. Tests and execution
require .NET 11 (`net11.0`).


```bash
dotnet run --project src/MicroCalc.Tui/MicroCalc.Tui.csproj
```

## Lokales Testen

```bash
dotnet test MicroCalc.sln
```

Optionaler Smoke-Run:

```bash
dotnet run --no-build --project src/MicroCalc.Tui/MicroCalc.Tui.csproj -- --smoke
```

## CI

GitHub Actions Workflow:

- `.github/workflows/ci.yml`
- Fuehrt Restore, Build und Test aus

## PR-/Branch-Chronik dieser Portierung

Historisch in dieser Konversation/Umsetzung entstanden:

- `codex/initial-microcalc-port`
  - Initialer Port (Core + TUI + Basis-Tests + CI)
- `codex/formula-golden-tests` und `codex/formula-golden-tests-v2`
  - Formel-Golden-Regressionen
  - TUI-Smoke-Tests
  - Help-Pfad-Fix
- `codex/pr-process-note` und `codex/pr-process-note-v2`
  - Dokumentation des PR-Vorgehens

Hinweis:
- Der Integrationsstand kann je nach Zielbranch variieren (z. B. `main` vs. andere Integrations-Branches).
- In diesem Repo wurde iterativ mit mehreren Folge-PRs gearbeitet.

## Leitfaden fuer andere Teams

Wenn du dieses Repo als Blaupause fuer eine eigene Legacy-Portierung nutzen willst:

1. Analyse zuerst, Code danach
- Legacy-Funktionen sauber inventarisieren (Input, Output, Seiteneffekte)

2. Domaine von UI trennen
- Parser/Evaluator/Businesslogik testbar ohne UI bauen

3. Frueh automatisierte Regressionen aufbauen
- Golden-Cases aus echten Legacy-Beispielen

4. Kleine PRs statt Big-Bang
- Pro Risiko-/Themenblock ein PR

5. Dokumentation als First-Class Artefakt
- Plan, PR-Texte, Workflow-Notizen im Repo halten

## Verbindliche Dokumentationsregeln (Constitution v1.1.0)

- Dokumentation und didaktische Kommentare muessen zweisprachig sein:
  zuerst Deutsch, danach Englisch.
- Beide Sprachbloecke muessen auf CEFR-/GER-B2-Niveau formuliert sein.
- Oeffentliche APIs muessen vollstaendige XML-Dokumentation pflegen
  (`<summary>`, `<param>`, `<returns>`, `<exception>` wenn anwendbar).
- Bei Aenderungen an API-Signaturen oder XML-Kommentaren muss die DocFX-Ausgabe
  im selben Commit/PR aktualisiert werden.

## Relevante Dokumente im Repo

- Kanonischer Anforderungsindex: `Pflichtenheft.md`
- Historischer Portierungsplan:
  `requirements/baseline/PLAN_MICROCALC_CSHARP_DOTNET10.pre-intake-split.2026-07-26.md`
- Initialer PR-Text: `docs/PR_TEXT_INITIAL_PORT.md`
- PR-Workflow-Notiz: `docs/WORKFLOW_NOTES.md`
- Beispiel PR-Text fuer Workflow-Notiz: `docs/PR_TEXT_PR_PROCESS_NOTE.md`
- Migrierte Help-Inhalte: `docs/help/microcalc-help.md`

---

Dieses Repository soll bewusst nicht nur "Code" liefern, sondern einen nachvollziehbaren End-to-End-Prozess zeigen: von Legacy-Analyse ueber Architektur und Tests bis hin zu PR-getriebener, agentischer Umsetzung.

## Spec-Kit-Governance-Presets / Spec Kit Governance Presets

Das registrierte Standardprofil dieser Workspace-Familie umfasst auf Level 0,
Level 1 und Level 2 alle acht Governance-Presets. Eine Teilmenge ist nur als
begründete, dokumentierte Projektausnahme zulässig.

Standard-Preset-Set:

- `security-governance` v0.7.4, Priority 10
- `architecture-governance` v0.6.5, Priority 20
- `isaqb-architecture-governance` v0.2.5, Priority 30
- `a11y-governance` v0.4.6, Priority 40
- `cross-platform-governance` v0.2.5, Priority 50
- `agent-parity-governance` v0.4.5, Priority 60
- `autonomous-run-governance` v0.4.10, Priority 70
- `parallel-autonomous-run-governance` v0.2.9, Priority 80

Die Katalog- und Einreichungshinweise der früheren Pilotberichte sind
historische Evidence. Die hier installierten Versionen sind nicht automatisch
die Versionen im Community-Katalog. Installation startet keinen autonomen oder
parallelen Lauf und erteilt keine zusätzlichen Rechte.

Earlier pilot reports contain historical catalogue and submission evidence.
The versions installed here are not necessarily the community catalogue
versions. Installation starts no autonomous or parallel run and grants no
additional authority.

Alle acht Presets erzeugen oder verlangen audit-ready Spec-Kit-Run-Evidenz mit
`Applicable` / `N/A` / `Open`, Begründung, Evidenzpfad, Reviewer, Restrisiko und
Follow-up. Die Feldtesterkenntnisse ergänzen exakte Head-/Review-/Check-Gates,
fortsetzbare Closeouts, barrierearme Statusausgabe und geheimnisfreie,
agentenneutrale Runner-Metadaten.

Nach Installation oder Update prüfen:

```bash
bash scripts/install-spec-kit-governance-presets.sh --check-only --repo . --preset-config scripts/config/spec-kit-project-statistics-governance-presets.json
specify preset list
specify preset info security-governance
specify preset resolve constitution-template
```

Wenn Presets Projekt-Policy sind, `.specify/presets/` und erzeugte
Agenten-/Command-Dateien committen; `.specify/presets/.cache/` nicht committen.

TinyCalc verwendet ausdrücklich das optionale 14er-Profil; der globale
Acht-Preset-Default wird dadurch nicht geändert.

TinyCalc explicitly uses the optional fourteen-preset profile; this does not
change the global eight-preset default.

*The registered standard profile for this workspace family includes all eight
governance presets at level 0, level 1, and level 2. A subset requires a
justified, documented project exception. Installation starts no autonomous or
parallel run and grants no additional authority. Verify the exact matrix with
`install-spec-kit-governance-presets.* --check-only` / `-CheckOnly`, then use
`specify preset list`, `info`, and `resolve` as applicable. Commit
`.specify/presets/` and generated agent/command files when presets are project
policy; do not commit `.specify/presets/.cache/`.*

## Inklusion und Barrierefreiheit / Inclusion and Accessibility

- Folge dem Leitsatz `Programmierung #include<everyone>`: Lernmaterialien, Guides und erzeugte HTML-/API-Dokumentation muessen fuer Braille-Zeile, Screenreader und Textbrowser nutzbar bleiben.
- Follow `Programmierung #include<everyone>`: learner-facing material, guides, and generated HTML/API documentation must stay usable on Braille displays, with screen readers, and in text browsers.
- Fuer erzeugte HTML-Dokumentation gilt WCAG 2.2 Konformitaetsstufe AA als praktische Basis.
- For generated HTML documentation, WCAG 2.2 conformance level AA is the practical baseline.
- Nach jedem `docfx`-Neubau soll ein textorientierter A11y-Review folgen, bevorzugt mit Playwright + `@axe-core/playwright` und `lynx`.
- After every `docfx` regeneration, a text-oriented accessibility review should follow, preferably with Playwright + `@axe-core/playwright` and `lynx`.

## Spec-kit-Workflow

Neue Features in diesem Workspace werden nach dem **Specification-Driven Development (SDD)**-Workflow entwickelt.
Der Workflow verwendet das `speckit`-CLI-Tool (GitHub Copilot Skill).

Schritte für ein neues Feature:

1. **Spezifikation erstellen** — `speckit specify "Feature-Name"` → `specs/{branch}/spec.md`
2. **Klärungsfragen** — `speckit clarify` → offene Fragen in `spec.md` beantworten
3. **Implementierungsplan** — `speckit plan` → `specs/{branch}/plan.md`
4. **Aufgabenliste** — `speckit tasks` → `specs/{branch}/tasks.md`
5. **Implementieren** — `speckit implement` → Aufgaben aus `tasks.md` abarbeiten
6. **Validieren** — `bash scripts/check-homogeneity.sh` → Compliance-Score prüfen

Alle Spec-Artefakte werden im Branch-Verzeichnis `specs/{branch}/` gespeichert und versioniert.

---

## Spec-kit Workflow

New features in this workspace are developed following the **Specification-Driven Development (SDD)** workflow.
The workflow uses the `speckit` CLI tool (GitHub Copilot Skill).

Steps for a new feature:

1. **Create specification** — `speckit specify "Feature Name"` → `specs/{branch}/spec.md`
2. **Clarification questions** — `speckit clarify` → answer open questions in `spec.md`
3. **Implementation plan** — `speckit plan` → `specs/{branch}/plan.md`
4. **Task list** — `speckit tasks` → `specs/{branch}/tasks.md`
5. **Implement** — `speckit implement` → work through tasks in `tasks.md`
6. **Validate** — `bash scripts/check-homogeneity.sh` → check compliance score

All spec artefacts are stored and versioned in the branch directory `specs/{branch}/`.

---

## Homogeneity Guardian — Skript-Kurzreferenz / Script Quick Reference

### `scripts/check-homogeneity.sh` / `scripts/check-homogeneity.ps1`

Prüft dieses Projekt auf Compliance (constitution.md, A11Y, Spec-kit, Azubis-Abschnitte, STATS.md).
*Checks this project for compliance (constitution.md, A11Y, Spec-kit, Azubis sections, STATS.md).*

```bash
bash scripts/check-homogeneity.sh

# JSON-Ausgabe für CI/Scripting / JSON output for CI/scripting
bash scripts/check-homogeneity.sh --json
```

```powershell
pwsh scripts/check-homogeneity.ps1
pwsh scripts/check-homogeneity.ps1 -Json
```

---

### `scripts/init-stats.sh` / `scripts/init-stats.ps1`

Schreibt einen Baseline-Eintrag in `STATS.md`. Einmalig nach dem Einrichten ausführen.
*Writes a baseline entry to `STATS.md`. Run once after initial setup.*

```bash
bash scripts/init-stats.sh
```

```powershell
pwsh scripts/init-stats.ps1
```

---

### `scripts/rename-lastenheft.sh` / `scripts/rename-lastenheft.ps1`

Benennt eine Lastenheft-Datei via `git mv` um und committet — fügt Branch-Suffix hinzu.
*Renames a Lastenheft file via `git mv` and commits — adds branch suffix.*

```bash
# Datei umbenennen und committen / Rename and commit
bash scripts/rename-lastenheft.sh Lastenheft_foo.md 002-feature-branch
# Ergebnis / Result: Lastenheft_foo.002-feature-branch.md
```

```powershell
pwsh scripts/rename-lastenheft.ps1 -File Lastenheft_foo.md -Branch 002-feature-branch
```

---

### `scripts/install-hooks.sh` / `scripts/install-hooks.ps1`

Installiert den `pre-push`-Hook nach dem Clonen auf einem neuen Gerät.
*Installs the `pre-push` hook after cloning on a new device.*

```bash
bash scripts/install-hooks.sh
```

```powershell
pwsh scripts/install-hooks.ps1
```

## Für Azubis / For Apprentices

Willkommen! Diese Sektion beschreibt den Einstieg in die Entwicklungsumgebung
für Fachinformatiker-Azubis und andere Einsteiger.

**Voraussetzungen:**

- Git (macOS: `brew install git` / Windows: `winget install Git.Git`)
- PowerShell 7+ (Windows: `winget install Microsoft.PowerShell`)
- ripgrep (macOS: `brew install ripgrep` / Windows: `winget install BurntSushi.ripgrep.MSVC`)
- GitHub CLI (macOS: `brew install gh` / Windows: `winget install GitHub.cli`)

**Ersten Schritt ausführen:**

```bash
# Repository klonen
git clone <repo-url>
cd <projekt-verzeichnis>

# Hooks installieren
bash scripts/install-hooks.sh

# Compliance prüfen
bash scripts/check-homogeneity.sh
```

**Hilfreiche Befehle:**

| Befehl | Beschreibung |
|--------|--------------|
| `bash scripts/check-homogeneity.sh` | Compliance-Bericht anzeigen |
| `bash scripts/init-stats.sh` | Compliance-Baseline in STATS.md schreiben |
| `git log --oneline -10` | Letzte 10 Commits anzeigen |

Bei Fragen: Issue im GitHub-Repository erstellen oder Mentor ansprechen.

---

Welcome! This section describes how to get started with the development
environment for apprentice software developers (Fachinformatiker-Azubis) and
other beginners.

**Prerequisites:**

- Git (macOS: `brew install git` / Windows: `winget install Git.Git`)
- PowerShell 7+ (Windows: `winget install Microsoft.PowerShell`)
- ripgrep (macOS: `brew install ripgrep` / Windows: `winget install BurntSushi.ripgrep.MSVC`)
- GitHub CLI (macOS: `brew install gh` / Windows: `winget install GitHub.cli`)

**First steps:**

```bash
# Clone the repository
git clone <repo-url>
cd <project-directory>

# Install hooks
bash scripts/install-hooks.sh

# Check compliance
bash scripts/check-homogeneity.sh
```

**Useful commands:**

| Command | Description |
|---------|-------------|
| `bash scripts/check-homogeneity.sh` | Show compliance report |
| `bash scripts/init-stats.sh` | Write compliance baseline to STATS.md |
| `git log --oneline -10` | Show last 10 commits |

For questions: open an issue in the GitHub repository or ask your mentor.

<!-- statistics-profile-2-readme:begin -->
## Statistikprofil 2 / Statistics Profile 2

Die lebende Projektstatistik steht in `docs/project-statistics.md`. Sie wird reproduzierbar aus `docs/project-statistics.config.json` mit `scripts/render-project-statistics.sh` oder `scripts/render-project-statistics.ps1` erzeugt. Alle Diagramme sind ASCII-only, hoechstens 100 Zeichen breit und durch genaue Werte sowie eine deutsche und englische Textalternative ergaenzt.

*The living project statistics are stored in `docs/project-statistics.md`. They are rendered reproducibly from `docs/project-statistics.config.json` with the Bash or PowerShell renderer. Every chart is ASCII-only, at most 100 characters wide, and accompanied by exact values plus German and English text alternatives.*
<!-- statistics-profile-2-readme:end -->

## Secure Development Assurance – Projektintegration / Project Integration

Das ausdrücklich freigegebene 13-Preset-Profil ergänzt die bisherigen zwölf Presets unverändert. [Bedienung und Integrationsnachweis](docs/maintenance/secure-development-assurance-integration.md).

*The explicitly approved thirteen-preset profile preserves the existing twelve presets. See the linked usage and integration record.*

<!-- BEGIN spec-kit-diagrams-completion -->
## Diagramme und Ergebnisberichte / Diagrams and outcome reports

[Mermaid- und Abschlussbericht-Regeln](docs/spec-kit-diagrams-and-completion-reports.md)
führen vom neuen Lastenheft zum belegten Feature-Ergebnisbericht. / The linked
rules explain accessible intake diagrams and evidence-based feature reports.
<!-- END spec-kit-diagrams-completion -->
Statistik-Pilot / Statistics pilot: [Installationsstand und Grenzen](docs/maintenance/project-statistics-installation-v010.md).

<!-- intake-authoring:begin -->
# TC6-23 · Isolierte Prüfungen wiederholen / Repeat isolated checks

[Begriffe und Lieferbedingungen / Terms and delivery conditions](../../roadmap.md) · Formeln und Tabellen / Formulas and sheets

Für Auszubildende ab Jahr 1 genügt eine einfache Rechnung. Der erste Schritt ist die Prüfung der Vorgänger. Zellen speichern double-Werte. Sprachadapter schützen die Tabelle vor fremdem Programmzustand.
Voraussetzung für die Umsetzung / Required before implementation: [RPN_Cell_Functions](../active/Lastenheft_RPN_Cell_Functions.md).

*First-year learners need only basic arithmetic. Check predecessors first. Cells hold double values. Language adapters isolate the sheet from program state.*

## Auftrag und Grenzen / Scope and limits

**TC6-23-FR** · Prüfe die Grenzen beider Adapter mit kontrollierten Testdaten. Trenne historische Containerbelege von nativen macOS-Ergebnissen.

*Test both adapter boundaries with controlled fixtures. Separate historical container evidence from native macOS results.*

Ausgenommen sind weitere Arbeiten am Thema „Produktfreigabe“. / *Excluded here: Product approval.*

## Übung und Abnahme / Exercise and acceptance

**TC6-23-AC** · Abbruch einer Endlosschleife erhält das Blatt. Protokolliere Revision, Grenzen und Diagnose ohne private Zellinhalte.

*Cancelling a loop preserves the sheet. Record revision, limits and diagnostics without private cell data.*

```mermaid
flowchart LR
  P["B8"] --> S["Isolierte Prüfungen wiederholen / Repeat isolated checks"]
  S --> T["TC6-23-AC · Vergleich / Check"]
```

Nach den oben genannten Voraussetzungen folgt „Isolierte Prüfungen wiederholen“. Vergleiche anschließend Soll und Ist in TC6-23-AC und halte Abweichungen offen.

*Once the listed prerequisites hold, complete “Repeat isolated checks”. Compare expected and actual results in TC6-23-AC and keep differences open.*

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


**Dokumenttyp:** Spec-Kit Intake / Lastenheft\
**Status:** Vorbereitung fuer spaeteren Spec-Kit-Lauf, kein gestarteter Lauf\
**Projekt:** TinyCalc\
**Zielgruppe:** Fachinformatiker*innen in Ausbildung, Entwickler*innen, Reviewer und KI-Agenten

## Ziel / Goal

Dieses Lastenheft beschreibt einen spaeteren Spec-Kit-Lauf, der prueft, wie dieses Level-2-Repository sicher, nachvollziehbar und ausbildungsgeeignet in oder mit der `absdd-image-sandbox` bearbeitet werden kann. Der Lauf soll die sichere Entwicklung vorbereiten und dokumentieren, aber in diesem Intake noch keine technische Haertung ausfuehren.

*This intake describes a later Spec Kit run that checks how this level-2 repository can be worked on securely, traceably, and in a training-friendly way in or with `absdd-image-sandbox`. The run should prepare and document secure development, but this intake does not execute technical hardening yet.*

## Projektkontext / Project Context

| Feld / Field | Wert / Value |
|---|---|
| Runtime / Language | .NET 11 (`net11.0`, SDK `11.0.100`) / C# 15 als Umsetzungsbasis; Terminal.Gui-Tabellenprogramm, Pascal-Referenzen zur Verhaltensprüfung |
| Build & Test Baseline | dotnet restore/build/test MicroCalc.sln; xUnit suites; non-interactive TUI smoke mode |
| Docs / A11Y Baseline | DocFX changes require text-oriented A11Y smoke review; documentation and didactic comments stay DE-first/EN-second at CEFR B2 |
| Statistics Baseline | Manual conservative 80; Thorsten-Solo 125 for this Pascal-derived C#/.NET port |
| Agent Surfaces | AGENTS.md, CLAUDE.md, GEMINI.md, .github/copilot-instructions.md, Spec-Kit surfaces |

## Build-Nachweise wiederverwenden / Reuse build evidence

Der [native macOS-ARM64-Build in PR #147](https://github.com/hindermath/TinyCalc/pull/147)
und der ABS-DD-Release-Build vom 5. Dezember 2026 sind getrennte Nachweise.
In ABS-DD bestand `MicroCalc.sln` für Commit `100e59c2c895c3b45a58f1c7e1542492b0c09ffe`
unter Linux/ARM64 mit SDK `11.0.100`, Image-ID `9faa59f0483e`
(Exitcode 0, 0 Build-Warnungen; Protokoll-SHA-256 `d3f3fc872b14f1a3cf77d80bc9fce359ab5b683d06f3f9fbcb03b440d7e659b5`).
Der Build belegt den damaligen Quellstand mit Zielplattform `net10.0`, nicht die Umstellung auf `net11.0` und C# 15. Die ältere Consumer-Prüfung belegt nur die Wartungsintegration.
Einen gebundenen Build nicht wiederholen. Tests, Smoke-Checks und
Projektfreigabe bleiben getrennt nachzuweisen.

*Reuse the native build and the separately recorded ABS-DD build only for
their matching revision, platform and purpose. The ABS-DD record covers the previous `net10.0` revision, not the change to `net11.0` and C# 15. Tests, smoke checks and
project approval need separate evidence.*

## Eingaben / Inputs

- Zentrale Richtlinie `docs/secure-development/Richtlinie_Sichere-Entwicklung.md`.
- `docs/secure-development/checklisten/CL_12_Agentische-KI-Sandbox.md`.
- `docs/secure-development/mitgeltende-dokumente/Leitlinie_Sichere-Entwicklungs-Sandbox.md`.
- [Vorhandener Intake zur Secure-Development-Härtung](Lastenheft_Secure-Development-Hardening.md) (kanonischer Pfad: `requirements/intakes/active/Lastenheft_Secure-Development-Hardening.md`). Er liefert fachlichen Kontext, aber keine bindende Serienabhängigkeit.
- Die 14 lokalen Presets gemäß .specify/presets/.registry.
- Sandbox-Kontext `container-images/absdd-image-sandbox`.

## Scope

- Pruefen, welche Projektpfade in die Sandbox gemountet werden duerfen.
- Pruefen, welche Schreibgrenzen fuer KI-Agenten gelten muessen.
- Den passenden Bindungsnachweis für den Produkt-Build übernehmen; Test, Dokumentation und relevante Smoke-Checks getrennt prüfen.
- Pruefen, welche Secrets, Tokens, Nutzerprofile, Caches oder lokalen Tooldaten ausserhalb des Repositories bleiben muessen.
- Pruefen, welche SBOM-, Dependency-, Scan- und Review-Nachweise fuer spaetere Haertung erforderlich sind.
- Pruefen, welche `docs/security/`-Nachweise im spaeteren Lauf neu erstellt oder aktualisiert werden muessen.

## Nicht-Ziele / Non-Goals

- Kein Start eines Spec-Kit-Laufs durch dieses Dokument.
- Keine direkte Codeaenderung.
- Keine automatische technische Haertung.
- Kein automatisches Fuellen von `docs/security/`.
- Keine Aenderung am `absdd-image-sandbox`-Image.
- Keine Behauptung, dass alle MSL-Toolchains in der Sandbox bereits vollstaendig vorhanden sind.

## Anforderungen / Requirements

1. Der spaetere Spec-Kit-Lauf trennt fuer alle einschlaegigen Sandbox- und Secure-Development-Pruefpunkte Anwendbarkeit (`Applicable`, `N/A`, `Open`) und Umsetzung (`Fulfilled`, `Partly Fulfilled`, `Not Fulfilled`, `Not Assessed`).
2. Der Lauf nennt konkrete Evidenzpfade fuer Mounts, Schreibrechte, Agenten-Konfiguration, Build/Test, SBOM/Dependency-Audit und Review.
3. Der Lauf beschreibt, welche Arbeiten sinnvoll in der Sandbox stattfinden und welche lokal oder in CI bleiben muessen.
4. Der Lauf prueft, ob die Sandbox ausreichend sicher ist, ohne die Arbeitsfaehigkeit fuer Auszubildende und Entwickler*innen unnoetig einzuschraenken.
5. Der Lauf nutzt DE/EN, CEFR B2 und WCAG 2.2 AA fuer nutzerseitige Dokumentation.
6. Offene oder nicht vollstaendig erfuellte Punkte erhalten Folgeaktion (`nextAction`), Owner und Termin (`dueAt`); N/A erhaelt Begruendung und Neubewertungstrigger. Nichts wird stillschweigend ausgelassen.

## Akzeptanzkriterien / Acceptance Criteria

- `spec.md`, `plan.md` und `tasks.md` eines spaeteren Spec-Kit-Laufs nennen die Sandbox-Anwendbarkeit und Evidenzpfade.
- Der vorhandene Intake zur Secure-Development-Härtung bleibt fachlicher Kontext. TC6 folgt verbindlich auf B8.
- Keine projektspezifischen Secrets oder privaten Host-Pfade werden in versionierte Dateien uebernommen.
- Der Lauf entscheidet nachvollziehbar, ob und wie `absdd-image-sandbox` fuer dieses Projekt genutzt werden kann.
- Falls ein Pruefpunkt nicht greift, steht `N/A` mit kurzer Begruendung im jeweiligen Artefakt.

## Vollständiger englischer Vertragsblock / Complete English Contract

Deutsch: Die Ergänzung übersetzt den vorhandenen Vertrag ohne technische
Härtung. Die deutschen Regeln und die Serienreihenfolge bleiben verbindlich.

### English: goal, context, inputs and boundaries

Prepare a later run to assess secure, traceable, training-friendly work in/with
absdd-image-sandbox; this intake executes no hardening. The TinyCalc implementation baseline targets .NET 11 (`net11.0`, SDK `11.0.100`) and C# 15, with
Terminal.Gui and Pascal parity sources. Baseline: restore/build/test MicroCalc.sln,
xUnit and non-interactive TUI smoke. DocFX changes require text-oriented A11Y
smoke; docs/didactic comments stay DE-first/EN-second B2. Statistics baselines
are manual 80 and Thorsten-solo 125 lines/workday. Agent surfaces: AGENTS, CLAUDE,
GEMINI, Copilot instructions and Spec Kit.
Inputs: secure-development guideline; checklist CL_12_Agentische-KI-Sandbox.md;
Leitlinie_Sichere-Entwicklungs-Sandbox.md under its mitgeltende-dokumente/;
[existing Secure-Development-Hardening intake](Lastenheft_Secure-Development-Hardening.md) as context, not a binding series dependency; the 14 presets in .specify/presets/.registry;
and container-images/absdd-image-sandbox context.
Scope: assess allowed mounts, agent write limits, feasible sandbox build/test/
docs/smoke, secrets/tokens/profiles/caches/tool data that stay outside the repo,
later SBOM/dependency/scan/review proof and future docs/security creation/updates.
Non-goals: no run started by this document, direct code change, automatic
hardening/security-doc filling, sandbox-image change or claim that all MSL
toolchains are already installed.

### English: requirements (same numbering)

1. Separate applicability (Applicable/N/A/Open) from implementation (Fulfilled/Partly Fulfilled/Not Fulfilled/Not Assessed) for all relevant sandbox/security checks.
2. Name concrete mount/permission/agent/build/test/SBOM/dependency/review evidence.
3. Explain what belongs in the sandbox versus local execution or CI.
4. Assess safety without unnecessarily restricting apprentice/developer work.
5. Use DE/EN, B2 and applicable WCAG 2.2 AA for user-facing docs.
6. Record nextAction, owner and dueAt for open or incompletely fulfilled items; N/A requires rationale and a re-evaluation trigger. Never omit an item silently.

### English: acceptance, sequence and prompts

Acceptance: future spec/plan/tasks name sandbox applicability/evidence; existing
Secure Development remains contextual predecessor; no project secrets/private
host paths enter versioned files; the run explains whether/how the sandbox is
usable; every non-applicable item has a short N/A rationale in its artifact.
TC6 requires completion of B8.
The superseded old prompt is historical. Canonical Specify prepares only this
specification, considering all stated inputs/baselines and audit-ready
applicability decisions, without implementation/hardening. Separately requested
Autonomous stays LocalImplementation: no remote/PR/merge/bypass/secrets/provider/
follow-up authority is granted.


## Governance-Nachtrag 2026-10-21 / Governance Addendum 2026-10-21

Deutsch: GSDB 3.4.4 und Secure Development Assurance 0.1.5 sind der geprüfte Quellenstand dieses Nachtrags, keine dauerhafte Versionsbindung. Vor einem späteren Lauf Quellen erneut prüfen. Der Kontrollabgleich der 50 Änderungen steht in `docs/maintenance/gsdb-344-intake-control-impact.json`; die aktuelle GSDB-Matrix mit 157 IDs und der RL-SE-Nachweis unter `docs/security/secure-development/2026-10-20-tinycalc-gsdb344/` sind ergänzende, kontextgebundene Belege, keine automatische Erfüllung dieses Intakes.

Deutsch: Anwendbarkeit, Umsetzung und Gate-Ergebnis sind getrennte Angaben. Anwendbarkeit ist `Applicable`, `N/A` oder `Open` (noch ungeklärt); Umsetzung ist `Fulfilled`, `Partly Fulfilled`, `Not Fulfilled` oder `Not Assessed`. Gate-Ergebnisse heißen `Ready`, `ReadyWithAcceptedRisks`, `NeedsRemediation` oder `Blocked`; `Ready` ist mit offenen oder unerfüllten Pflichtpunkten unzulässig. N/A benötigt Grund und Neubewertungstrigger; offene oder unvollständig erfüllte Punkte benötigen Folgeaktion, Owner und Termin. `AlreadySatisfied`/`FollowUp` sind nur Planungshinweise, kein Ersatz für diese Statusachsen oder aktuelle Belege. Historische Ergebnisse bleiben datiert erhalten; zurückgenommene Positivaussagen nicht als aktuelle Erfüllung wiederverwenden. Eine Risikoannahme bleibt menschliche Entscheidung.

English: GSDB 3.4.4 and Secure Development Assurance 0.1.5 are the checked sources for this addendum, not permanent version pins. Recheck sources before a later run. The 50-control impact map is `docs/maintenance/gsdb-344-intake-control-impact.json`; the current 157-ID GSDB matrix and RL-SE evidence under `docs/security/secure-development/2026-10-20-tinycalc-gsdb344/` are context-bound inputs, not automatic fulfilment of this intake.

English: Applicability, implementation and gate outcome are separate. Applicability is Applicable, N/A or Open (undecided); implementation is Fulfilled, Partly Fulfilled, Not Fulfilled or Not Assessed. Gate outcomes are Ready, ReadyWithAcceptedRisks, NeedsRemediation or Blocked; Ready is invalid with open or unfulfilled mandatory items. N/A needs a reason and re-evaluation trigger; open or incomplete items need nextAction, owner and dueAt. AlreadySatisfied/FollowUp are planning labels only. Keep dated historical results and do not reuse withdrawn positive claims as current fulfilment. Risk acceptance remains a human decision.

<!-- intake-authoring:prompts -->
## Getrennte Folgeaufträge / Separate follow-up requests

Spec Kit führt von der Anforderung zur Spezifikation. Wähle erst nach Prüfung der Reihenfolge und eigenem Auftrag eine Alternative. Specify beschreibt das Feature. Autonomous bearbeitet genau dieses Feature lokal.

*Spec Kit turns a requirement into a specification. Check order and obtain a separate request before choosing. Specify describes the feature. Autonomous handles that single feature locally.*

### Specify
<!-- spec-kit-command-id: speckit.specify -->
```text
$speckit-specify Verwende requirements/intakes/active/Lastenheft_Sandbox-gestuetzte-Secure-Development-Haertung.md und alle zugehörigen Voraussetzungen. Nur Spezifikation. Keine Implementierung, Commits oder Remote-Aktionen.
```

### Autonomous
<!-- spec-kit-command-id: speckit.autonomous -->
```text
$speckit-autonomous Bearbeite genau requirements/intakes/active/Lastenheft_Sandbox-gestuetzte-Secure-Development-Haertung.md im Modus LocalImplementation unter Beachtung aller Abhängigkeiten und Abnahmeregeln. Keine Veröffentlichung, Remote-Aktion, Umgehung, Geheimnisse oder Folgefeatures.
```
<!-- intake-authoring:end -->

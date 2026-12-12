<!-- intake-authoring:begin -->
# TC1-04 · Grenzen für fremde Daten setzen / Bound untrusted input

[Begriffe und Lieferbedingungen / Terms and delivery conditions](../../roadmap.md) · Formeln und Tabellen / Formulas and sheets

Für Auszubildende ab Jahr 1 genügt eine einfache Rechnung. Der erste Schritt ist die Prüfung der Vorgänger. Die vorhandene Terminalanwendung ist Ausgangspunkt.
Voraussetzung für die Umsetzung / Required before implementation: [Didactic-Inline-Code-Comment-Hardening](../active/Lastenheft_Didactic-Inline-Code-Comment-Hardening.md).

*First-year learners need only basic arithmetic. Check predecessors first. Start from the existing terminal application.*

## Auftrag und Grenzen / Scope and limits

**TC1-04-FR** · Prüfe Dateigrößen, Rekursion und Diagnoseinhalte vor den späteren Sprachadaptern. Definiere die Nachweise für den Übergang zu A0.

*Check file sizes, recursion and diagnostic contents before adding language adapters. Define evidence for A0.*

Ausgenommen sind weitere Arbeiten am Thema „Ausführen fremder Programme“. / *Excluded here: Running external programs.*

## Übung und Abnahme / Exercise and acceptance

**TC1-04-AC** · Eine beschädigte Testdatei lässt das Blatt unverändert. Eine übertiefe Formel endet mit verständlichem Fehler ohne private Inhalte.

*Malformed input preserves the sheet. Excessive formula depth produces an understandable error without private data.*

```mermaid
flowchart LR
  P["TC1-03"] --> S["Grenzen für fremde Daten setzen / Bound untrusted input"]
  S --> T["TC1-04-AC · Vergleich / Check"]
```

Nach den oben genannten Voraussetzungen folgt „Grenzen für fremde Daten setzen“. Vergleiche anschließend Soll und Ist in TC1-04-AC und halte Abweichungen offen.

*Once the listed prerequisites hold, complete “Bound untrusted input”. Compare expected and actual results in TC1-04-AC and keep differences open.*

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


**Repository:** TinyCalc\
**Dokumenttyp:** Spec-Kit Intake / Lastenheft\
**Status:** vorbereitet fuer separaten Spec-Kit-Haertungslauf\
**Stand:** 2026-06-17

## 1. Zweck

Dieses Lastenheft beschreibt den Eingangsumfang fuer einen spaeteren Spec-Kit-Haertungslauf. Ziel ist zu pruefen, ob TinyCalc den Vorgaben aus `docs/secure-development/`, der Projekt-Constitution und den installierten Governance-Presets genuegt, und wo Nachweise oder Haertungen noch fehlen.

Das Lastenheft selbst nimmt keine Umsetzung vor. Es erzeugt nur den verbindlichen Pruef- und Dokumentationsrahmen fuer den spaeteren Lauf.

## 2. Ausgangslage

TinyCalc ist ein Tabellenkalkulations- und TUI-Projekt mit historischer Pascal-/MicroCalc-Paritaet, Terminal.Gui-Oberflaeche, Berechnungslogik, Dateiartefakten und didaktischer Dokumentation. Sicherheitsrelevante Schwerpunkte sind Eingabevalidierung, Formel- und Datenverarbeitung, Dateipfade, UI-Zustaende, Ausgabeformate und robuste Fehlerbehandlung.

Die wiederverwendbare sichere-Entwicklung-Basis liegt in `docs/secure-development/`. Projektspezifische Sicherheitsnachweise gehoeren weiterhin nach `docs/security/` oder in die jeweils erzeugten Spec-Kit-Artefakte.

## 3. Zielbild des spaeteren Haertungslaufs

Der spaetere Spec-Kit-Lauf soll alle relevanten Pruefpunkte klassifizieren und dokumentieren:

- `Applicable`: der Pruefpunkt gilt fuer TinyCalc und muss mit Evidenzpfad, Entscheidung und Ergebnis dokumentiert werden.
- `N/A`: der Pruefpunkt gilt nicht fuer diesen Lauf und muss mit kurzer Begruendung dokumentiert werden.
- `Open`: die Anwendbarkeit ist noch nicht entschieden; offene Sachfrage, Owner und Termin sind zu dokumentieren.

Nicht anwendbare Punkte duerfen nicht stillschweigend ausgelassen werden.

## 4. Pruefgrundlagen

Der spaetere Lauf muss mindestens diese Grundlagen beruecksichtigen:

- `docs/secure-development/Richtlinie_Sichere-Entwicklung.md`
- `docs/secure-development/checklisten/`
- `docs/secure-development/Checklistensammelband_Sichere-Entwicklung.md`
- `constitution.md` und `.specify/memory/constitution.md`
- `docs/security/` als Standard-Evidenzpfad fuer projektspezifische Nachweise
- installierte Governance-Presets:
  - security-governance
  - architecture-governance
  - a11y-governance
  - agent-parity-governance
  - cross-platform-governance
  - isaqb-architecture-governance

## 5. Scope

Im spaeteren Spec-Kit-Lauf sollen insbesondere geprueft werden:

- Tabellen-, Zell-, Formel- und Berechnungslogik
- Eingabevalidierung, Fehlerbehandlung und deterministische Resultate
- Datei- und Import-/Exportpfade, inklusive Pfadvalidierung und Fehlermeldungen
- Terminal.Gui-Interaktion, Tastaturbedienung, Fokusfuehrung und A11Y
- Pascal-/MicroCalc-Paritaet, soweit sie als fachliche Sicherheits- oder Integritaetsanforderung wirkt
- Build-, Test- und CI-Verhalten
- Dependency- und Supply-Chain-Nachweise
- Dokumentation, Beispiele und Ausbildungsartefakte
- Agentenflaechen, Spec-Kit-Artefakte und Governance-Presets

## 6. Abgrenzung

Dieses Lastenheft loest keinen Haertungslauf aus und aendert keine Produktionslogik. Es werden keine Tests, keine Security-Evidenzen in `docs/security/`, keine Spec-Kit-Feature-Branches und keine Implementierungsartefakte erzeugt. Diese Schritte folgen separat durch den spaeteren Spec-Kit-Lauf.

## 7. Mindestanforderungen an den spaeteren Spec-Kit-Lauf

1. Relevante Checklisten aus `docs/secure-development/` auswaehlen und jede Auswahl begruenden.
2. Alle Pruefpunkte getrennt nach Anwendbarkeit (`Applicable`, `N/A`, `Open`) und Umsetzung (`Fulfilled`, `Partly Fulfilled`, `Not Fulfilled`, `Not Assessed`) dokumentieren.
3. Fuer `Applicable`-Punkte konkrete Evidenzpfade in `docs/security/`, Testdateien, Codeverweisen oder Spec-Kit-Artefakten benennen.
4. Fuer `N/A`-Punkte technische oder fachliche Begruendung und Neubewertungstrigger erfassen; N/A ist kein Umsetzungsnachweis.
5. Fuer offene oder nicht vollstaendig erfuellte Punkte Risiko, Folgeaktion (`nextAction`), Owner, Termin (`dueAt`) und Prioritaet festhalten.
6. Secure Coding und Secure Architecture gemeinsam bewerten; MSL-Status ersetzt keine sichere API-, I/O-, Auth-, Crypto-, Logging- oder Dependency-Pruefung.
7. Formel-, Datei-, UI- und Persistenzgrenzen als Trust Boundaries behandeln.
8. A11Y- und didaktische Kommentar-Governance fuer TUI, CLI-Ausgaben und Dokumentation pruefen.
9. Supply-Chain-, SBOM-, AI-SBOM-, C3A-/C5- und regulatorische Punkte nur anwenden, wenn sie fuer TinyCalc fachlich greifen; sonst als `N/A` mit Begruendung erfassen.
10. Am Ende eine nachvollziehbare Ergebnisuebersicht mit offenen Risiken, akzeptierten Restrisiken und Folgeaufgaben erstellen.

## 8. Erwartete Ergebnisartefakte des spaeteren Laufs

Der spaetere Spec-Kit-Lauf soll mindestens folgende Ergebnisarten erzeugen oder aktualisieren:

| Artefakt | Erwartung |
|---|---|
| Spec-Kit `spec.md` | Haertungsziel, Scope, Nicht-Ziele und Pruefgrundlagen dokumentiert |
| Spec-Kit `plan.md` | Pruefstrategie, Governance-Presets und Evidenzpfade dokumentiert |
| Spec-Kit `tasks.md` | Konkrete Pruef-, Dokumentations- und Haertungsaufgaben ableitbar |
| `docs/security/` | Projektspezifische Nachweise oder begruendete `N/A`-Eintraege |
| Tests/CI | Nur falls aus dem Haertungslauf erforderlich, mit klarer Begruendung |
| Abschlussnotiz | Ergebnis, offene Punkte und Restrisiken auditfaehig zusammengefasst |

## 9. Akzeptanzkriterien fuer den spaeteren Haertungslauf

- Alle relevanten Punkte aus `docs/secure-development/` sind sichtbar behandelt.
- Kein relevanter Sicherheitsstandard aus Constitution oder Governance-Presets wurde stillschweigend ausgelassen.
- Jeder ausgelassene Punkt ist als `N/A` begruendet.
- Jeder offene Punkt ist als `Open` mit Folgeaktion dokumentiert.
- Jede positive Aussage zur Einhaltung verweist auf konkrete Evidenz.
- TinyCalc bleibt nach moeglichen spaeteren Haertungen baubar und testbar.

---

## Vollständiger englischer Vertragsblock / Complete English Contract

Deutsch: Die englische Fassung ergänzt die Kurztexte. Die deutschen Abschnitte
bleiben kanonisch; Umfang, Reihenfolge und Abnahme sind unverändert.

### English: purpose, context, inputs and scope

This intake prepares, but does not execute, a later TinyCalc hardening run.
Check conformance to docs/secure-development, the constitution and installed
governance presets, identifying missing evidence/hardening. TinyCalc is a
spreadsheet/Terminal.Gui TUI port with Pascal/MicroCalc parity, calculation,
files and training docs. Relevant boundaries are validation, formulas/data,
paths, UI states, output and robust errors. Reusable guidance lives in
docs/secure-development; project proof stays in docs/security or Spec Kit artifacts.
Minimum inputs there are Richtlinie_Sichere-Entwicklung.md, checklisten/ and
Checklistensammelband_Sichere-Entwicklung.md; both constitutions; docs/security;
installed security, architecture, A11Y, agent-parity, cross-platform and iSAQB
presets. This minimum list does not replace the current installed preset matrix.
Scope: sheet/cell/formula/calculation logic; validation/errors/determinism;
file/import/export paths and diagnostics; TUI keyboard/focus/A11Y; parity where
security/integrity matters; build/tests/CI; dependency/supply-chain proof;
docs/examples/training; agent surfaces, Spec Kit artifacts and presets.
Non-goals: this document starts no run and creates no product logic, tests,
security implementation proof, feature branch or implementation artifacts.
Those steps belong to the separately requested later run.

### English: minimum requirements (section 7, same numbering)

1. Select relevant secure-development checklists and justify every selection.
2. Separate applicability (Applicable, N/A, Open for undecided applicability)
   from implementation (Fulfilled, Partly Fulfilled, Not Fulfilled, Not Assessed).
3. Name concrete Applicable evidence in security docs, tests, code or Spec Kit artifacts.
4. Explain N/A technically or functionally, with a re-evaluation trigger; N/A proves no implementation.
5. Record risk, nextAction, owner, dueAt and priority for open or incompletely fulfilled items.
6. Assess coding and architecture together; memory safety replaces no API,
   I/O, Auth, Crypto, logging or dependency assessment.
7. Treat formula/file/UI/persistence boundaries as trust boundaries.
8. Assess A11Y/didactic-comment rules for TUI, CLI and docs.
9. Apply supply-chain/SBOM/AI-SBOM/C3A/C5/regulatory checks only where relevant;
   otherwise record justified N/A, never silent omission.
10. Produce a traceable overview of results, open risks, accepted residual
    risks and follow-ups. Recording acceptance grants no acceptance authority.

### English: artifacts, acceptance and readiness

spec.md documents goal/scope/non-goals/inputs; plan.md strategy/presets/evidence;
tasks.md concrete review/documentation/hardening work; docs/security proof or
justified N/A; tests/CI only if required by later hardening, with rationale;
an auditable closeout note records results/open items/residual risks.
Acceptance: every relevant guidance item visibly addressed; no relevant standard
silently omitted; all omissions justified N/A; Open items have follow-ups;
every positive conformance claim has concrete proof; TinyCalc remains buildable
and testable after later hardening.
Before Specify, check current state to avoid repeating completed/superseded work.
Classify Applicable, AlreadySatisfied (proved), N/A, Open (undecided
applicability) or FollowUp (relevant, outside this run). Missing implementation
evidence belongs separately to Not Assessed, Not Fulfilled or Partly Fulfilled.
Plan only Applicable work and justify N/A/FollowUp. Preserve
the intake/constitution/agent/guidance/A11Y/B2/didactic rules. Start no other
intake run or combine intakes without documented justified coupling. The marked
old prompt is historical, not another command. Canonical Specify creates only
the matching specification; separately requested Autonomous stays LocalImplementation,
with no push/PR/merge/bypass/secrets/provider/follow-up authority.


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
$speckit-specify Verwende requirements/intakes/active/Lastenheft_Secure-Development-Hardening.md und alle zugehörigen Voraussetzungen. Nur Spezifikation. Keine Implementierung, Commits oder Remote-Aktionen.
```

### Autonomous
<!-- spec-kit-command-id: speckit.autonomous -->
```text
$speckit-autonomous Bearbeite genau requirements/intakes/active/Lastenheft_Secure-Development-Hardening.md im Modus LocalImplementation unter Beachtung aller Abhängigkeiten und Abnahmeregeln. Keine Veröffentlichung, Remote-Aktion, Umgehung, Geheimnisse oder Folgefeatures.
```
<!-- intake-authoring:end -->

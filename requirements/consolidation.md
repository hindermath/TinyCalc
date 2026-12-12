# TinyCalc · Konsolidierung / Consolidation · 2026-12-13

Ausgangsstand / Base `f1516c9ac2965f91e9cb59d917777a6a242c92b9`. [Plan](roadmap.md) · [Zuordnung / Mapping](traceability/requirements-coverage.json) · [Archiv / Archive](https://github.com/hindermath/TinyCalc/tree/main/requirements/intakes/series-archive/tinycalc-delivery/20261213-roadmap/)

| Bestand / Existing | Bewertung / Disposition | Begründung / Reason |
|---|---|---|
| [A11Y_TUI](intakes/active/Lastenheft_A11Y_TUI.md) | Aktualisieren | Native macOS-Prüfung von optionaler CI trennen. Separate native macOS checks from optional CI. |
| [Rename_MicroCalc_TinyCalc](intakes/active/Lastenheft_Rename_MicroCalc_TinyCalc.md) | Erweitern | MicroCalc.sln und Debugpfade gemeinsam migrieren. Migrate solution and debug paths together. |
| [Didactic-Inline-Code-Comment-Hardening](intakes/active/Lastenheft_Didactic-Inline-Code-Comment-Hardening.md) | Erweitern | Beispiele für Zyklusabbruch ergänzen. Explain cycle termination. |
| [Secure-Development-Hardening](intakes/active/Lastenheft_Secure-Development-Hardening.md) | Erweitern | Neue Adapter erfordern Eingabegrenzen vor A0. Set input bounds before A0. |
| [Legacy-Kompatibilitaet_V1](intakes/active/Lastenheft_Legacy-Kompatibilitaet_V1.md) | Aktualisieren | A0–A7 ersetzen den bisherigen Vorgänger. Require A0–A7 before legacy import. |
| [Formelkopie-und-Tabellenoperationen_V1](intakes/active/Lastenheft_Formelkopie-und-Tabellenoperationen_V1.md) | Erweitern | Qualifizierte Namen müssen beim Kopieren erhalten bleiben. Preserve qualified names on copy. |
| [Sandbox-gestuetzte-Secure-Development-Haertung](intakes/active/Lastenheft_Sandbox-gestuetzte-Secure-Development-Haertung.md) | Erweitern | Historischer Linux-Beleg genügt nicht für beide neuen Adapter. Historical Linux evidence cannot cover both adapters. |
| PL0-Zellfunktionen V1 | Ersetzt / Replaced | Int32 allein reicht nicht aus. A0–A7 übernehmen FR-001 bis FR-017 und AC-001 bis AC-012 gemäß Roadmap. / Int32 alone is insufficient. See the roadmap for the full split. |

## Prüfrahmen / Review criteria

Alle Schritte gelten ab dem ersten Ausbildungsjahr für Fachinformatik und beide kaufmännischen IT-Berufe. Nutze Deutsch vor Englisch auf B2-Niveau, erkläre Begriffe und zeige Abläufe mit Mermaid samt Textalternative. Prüfe WCAG 2.2 AA, Tastatur, Textdarstellung und bei Terminaländerungen VoiceOver auf macOS. Dokumentiere Schnittstellen in XML und Entscheidungen direkt im Code. Bei API- oder XML-Änderungen sind DocFX, Playwright/axe und lynx erforderlich. Für neue Logik xUnit-Tests erst rot, dann grün und Regression belegen. Produkt-TDD hier N/A bis zur nächsten Logikänderung. Dokumentiere jeden vollständigen Featurelauf separat.

*Start in training year one for IT specialists and both IT business occupations. Use German then English at B2, explain terms and pair Mermaid with text. Check WCAG 2.2 AA, keyboard, text and VoiceOver on macOS for terminal changes. Explain interfaces in XML and decisions in code. API or XML changes require DocFX, Playwright/axe and lynx. Show failing then passing xUnit tests and regression for new logic. Product TDD is N/A until logic changes. Report each completed feature run separately.*

NIST SSDF und CWE Top 25 gelten durchgehend. Prüfe beschädigte Eingaben, Überlauf, isolierte Aufrufe, Abbruch und vertrauliche Diagnoseinhalte. Nutze CAPEC für zentrale Risiken, OWASP SAMM für Verbesserungen, Cheat Sheets und Proactive Controls für Eingaben. Prüfe OpenSSF Scorecard für öffentliche Abhängigkeiten, SBOM für Lieferungen, VEX bei bekannten Schwachstellen und SLSA für Herkunft. ASVS ist N/A ohne Webdienst, AI-SBOM N/A bei reiner Werkzeugnutzung und Zero Trust N/A für lokale Kerne. Bei verteiltem Betrieb neu bewerten.

*Apply NIST SSDF and CWE Top 25 throughout. Test malformed input, overflow, call isolation, cancellation and diagnostic privacy. Use CAPEC for major threats, OWASP SAMM for improvement, Cheat Sheets and Proactive Controls for input, OpenSSF Scorecard for public dependencies, SBOM for deliveries, VEX for known vulnerabilities and SLSA for provenance. ASVS is N/A without web services, AI-SBOM for tools only and Zero Trust for local cores. Reassess distributed use.*

## Abgleich / Comparison

Lokale Registrierung und preset.yml mit GitHub-Releases am Stichtag verglichen. Keine Installation oder Änderung globaler Vorgaben. / Compared local registry and manifests with GitHub releases on the review date. No upgrade or global changes.

| Preset | Lokal / Installed | Release | Priorität / Priority |
|---|---|---|---:|
| [security-governance](https://github.com/hindermath/spec-kit-preset-security-governance/releases/tag/v0.7.5) | v0.7.5 | v0.7.5 | 10 |
| [secure-development-assurance-governance](https://github.com/hindermath/spec-kit-preset-secure-development-assurance-governance/releases/tag/v0.1.11) | v0.1.10 | v0.1.11 | 15 |
| [architecture-governance](https://github.com/hindermath/spec-kit-preset-architecture-governance/releases/tag/v0.6.6) | v0.6.6 | v0.6.6 | 20 |
| [isaqb-architecture-governance](https://github.com/hindermath/spec-kit-preset-isaqb-architecture-governance/releases/tag/v0.2.6) | v0.2.6 | v0.2.6 | 30 |
| [a11y-governance](https://github.com/hindermath/spec-kit-preset-a11y-governance/releases/tag/v0.4.7) | v0.4.7 | v0.4.7 | 40 |
| [cross-platform-governance](https://github.com/hindermath/spec-kit-preset-cross-platform-governance/releases/tag/v0.2.6) | v0.2.6 | v0.2.6 | 50 |
| [agent-parity-governance](https://github.com/hindermath/spec-kit-preset-agent-parity-governance/releases/tag/v0.4.6) | v0.4.6 | v0.4.6 | 60 |
| [model-routing-governance](https://github.com/hindermath/spec-kit-preset-model-routing-governance/releases/tag/v0.2.9) | v0.2.9 | v0.2.9 | 61 |
| [intake-authoring-governance](https://github.com/hindermath/spec-kit-preset-intake-authoring-governance/releases/tag/v0.3.14) | v0.3.14 | v0.3.14 | 64 |
| [intake-review-governance](https://github.com/hindermath/spec-kit-preset-intake-review-governance/releases/tag/v0.2.9) | v0.2.9 | v0.2.9 | 65 |
| [intake-sequencing-governance](https://github.com/hindermath/spec-kit-preset-intake-sequencing-governance/releases/tag/v0.2.14) | v0.2.14 | v0.2.14 | 66 |
| [autonomous-run-governance](https://github.com/hindermath/spec-kit-preset-autonomous-run-governance/releases/tag/v0.4.12) | v0.4.12 | v0.4.12 | 70 |
| [parallel-autonomous-run-governance](https://github.com/hindermath/spec-kit-preset-parallel-autonomous-run-governance/releases/tag/v0.2.13) | v0.2.13 | v0.2.13 | 80 |
| [project-statistics-governance](https://github.com/hindermath/spec-kit-preset-project-statistics-governance/releases/tag/v0.1.5) | v0.1.4 | v0.1.5 | 90 |

Secure Development Assurance und Projektstatistik liegen je eine Patchversion zurück. Die main-Regelabfrage zeigte Pull Request, Copilot-Review, Lösch- und Force-Push-Schutz, keine vorgeschriebenen Statusjobs. Keine Änderung der Schutzregeln. Die CI für Produktbuilds verwendet Ubuntu und Windows mit integrierten Sicherheitsprüfungen. Kompatibilitätsfehler getrennt bewerten. Sicherheits- und Integritätsjobs bleiben erforderlich. CI allein belegt keine native Abnahme.

*Assurance and statistics each lag one patch. The main rules query showed pull requests, Copilot review, deletion and non-fast-forward protection and no required status jobs. No changes to protection. Product CI uses Ubuntu and Windows with integrated security checks. Distinguish compatibility failures from mandatory security and integrity checks. CI alone does not establish native acceptance.*

## Ergebnis / Outcome

8 geprüft, 1 historisiert, 16 ergänzt, 23 offen, 5 abgeschlossen. Der bisherige Serienreview galt nur für den vorherigen Umfang. Zusammen 55 offene Ziele. Die neue Serie prüft Dokumente. Produktabnahme, Paketlieferungen, Geräteprüfungen, IDE-Starts und Merge stehen aus. Nächster Kandidat nach gesondertem Auftrag: A11Y_TUI.

*8 reviewed, 1 superseded, 16 added, 23 open, 5 completed. The old series review only covered the previous scope. Together 55 open items. Document review only. Product acceptance, package delivery, device checks, IDE launches and merge remain outstanding. Next candidate on separate request: A11Y_TUI.*

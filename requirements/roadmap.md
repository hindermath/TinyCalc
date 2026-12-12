# TinyCalc · Lernweg und Lieferungen / Learning path and deliveries

Planungsstand 13.12.2026. Ein Lastenheft beschreibt ein überprüfbares Ziel. Der [Arbeitsplan](../Lastenheft_Abarbeitungsreihenfolge.md) zeigt den Status aus dem [Manifest](intakes/series/tinycalc-delivery/manifest.json). Nur „Eligible“ bezeichnet den nächsten Kandidaten. „Blocked“ wartet auf Voraussetzungen. Ein eigener Auftrag startet später genau ein Feature. Kein Paket und kein Produktmerkmal wird hier als geliefert gewertet.

*Planning baseline 2026-12-13. Each intake defines one testable goal. The order view reflects the manifest. Eligible marks the next candidate, Blocked waits for prerequisites. A separate request starts one feature. This plan claims no product or package delivery.*

**Mac-first · 2026-12-13** — Verbindlich ist macOS auf Apple Silicon mit .NET 11 und C# 15. Rider ist primär, VS Code optional. Windows, WSL2/Ubuntu und Linux sind optionale Kompatibilitätsprüfungen. Fehlende oder fehlgeschlagene Läufe dokumentieren. Sicherheits-, Integritäts- und Lieferkettenprüfungen bleiben unabhängig vom Runner Pflicht.

*Require macOS on Apple Silicon with .NET 11 and C# 15. Prefer Rider. VS Code is optional. Windows, WSL2/Ubuntu and Linux compatibility checks are optional. Report missing or failed runs. Security, integrity and supply-chain checks remain mandatory on any runner.*

## Von der Idee zur Prüfung / From idea to check

| Nr. | Phase | Lastenheft / Intake | Lernziel / Learning goal |
|---:|---|---|---|
| 1 | TC1 | [A11Y_TUI](intakes/active/Lastenheft_A11Y_TUI.md) | Arbeitsblätter ohne Maus bedienen / Use sheets without a mouse |
| 2 | TC1 | [Rename_MicroCalc_TinyCalc](intakes/active/Lastenheft_Rename_MicroCalc_TinyCalc.md) | Projekte konsistent umbenennen / Rename projects consistently |
| 3 | TC1 | [Didactic-Inline-Code-Comment-Hardening](intakes/active/Lastenheft_Didactic-Inline-Code-Comment-Hardening.md) | Rechenwege erklären / Explain formula evaluation |
| 4 | TC1 | [Secure-Development-Hardening](intakes/active/Lastenheft_Secure-Development-Hardening.md) | Grenzen für fremde Daten setzen / Bound untrusted input |
| 5 | TC2 A0 | [Custom_Cell_Function_Architecture](intakes/active/Lastenheft_Custom_Cell_Function_Architecture.md) | Zellfunktionen austauschbar machen / Make cell functions replaceable |
| 6 | TC2 A1 | [PL0_NuGet_Integration](intakes/active/Lastenheft_PL0_NuGet_Integration.md) | Die M1-Pakete reproduzierbar laden / Restore M1 packages reproducibly |
| 7 | TC2 A2 | [PL0_Function_Catalog](intakes/active/Lastenheft_PL0_Function_Catalog.md) | Funktionen eindeutig katalogisieren / Catalogue functions unambiguously |
| 8 | TC2 A3 | [PL0_Compiler_VM_Host](intakes/active/Lastenheft_PL0_Compiler_VM_Host.md) | Zellcode kontrolliert ausführen / Run cell code under limits |
| 9 | TC2 A4 | [PL0_Formula_Integration](intakes/active/Lastenheft_PL0_Formula_Integration.md) | Formeln neu berechnen / Recalculate formulas |
| 10 | TC2 A5 | [PL0_Persistence](intakes/active/Lastenheft_PL0_Persistence.md) | Quelltext sicher speichern / Persist source safely |
| 11 | TC2 A6 | [Custom_Function_Manager](intakes/active/Lastenheft_Custom_Function_Manager.md) | Definitionen gemeinsam verwalten / Manage definitions together |
| 12 | TC2 A7 | [PL0_Debugger](intakes/active/Lastenheft_PL0_Debugger.md) | Die VM schrittweise untersuchen / Inspect the VM step by step |
| 13 | TC3 | [Legacy-Kompatibilitaet_V1](intakes/active/Lastenheft_Legacy-Kompatibilitaet_V1.md) | Alte Blätter schützen / Protect legacy sheets |
| 14 | TC3 | [Formelkopie-und-Tabellenoperationen_V1](intakes/active/Lastenheft_Formelkopie-und-Tabellenoperationen_V1.md) | Bezüge korrekt verschieben / Move references correctly |
| 15 | TC4 B1 | [RPN_NuGet_Integration](intakes/active/Lastenheft_RPN_NuGet_Integration.md) | M2 als Verbraucher prüfen / Verify M2 as a consumer |
| 16 | TC4 B2 | [RPN_Calculator_TUI](intakes/active/Lastenheft_RPN_Calculator_TUI.md) | Einen Rechner im Terminal bedienen / Use a calculator in the terminal |
| 17 | TC4 B3 | [RPN_Cell_Exchange](intakes/active/Lastenheft_RPN_Cell_Exchange.md) | Zellen und Register verbinden / Exchange cells and registers |
| 18 | TC5 B4 | [RPN_Program_Execution](intakes/active/Lastenheft_RPN_Program_Execution.md) | Ein gespeichertes Programm starten / Run a saved program |
| 19 | TC5 B5 | [RPN_Program_Editor](intakes/active/Lastenheft_RPN_Program_Editor.md) | RPN im Funktionsmanager bearbeiten / Edit RPN in the function manager |
| 20 | TC5 B6 | [RPN_Debugger](intakes/active/Lastenheft_RPN_Debugger.md) | Registeränderungen erklären / Explain register changes |
| 21 | TC5 B7 | [RPN_Formula_Integration](intakes/active/Lastenheft_RPN_Formula_Integration.md) | Rechenfolgen in Formeln übertragen / Convert calculations into formulas |
| 22 | TC5 B8 | [RPN_Cell_Functions](intakes/active/Lastenheft_RPN_Cell_Functions.md) | RPN-Zellfunktionen ausführen / Run RPN cell functions |
| 23 | TC6 | [Sandbox-gestuetzte-Secure-Development-Haertung](intakes/active/Lastenheft_Sandbox-gestuetzte-Secure-Development-Haertung.md) | Isolierte Prüfungen wiederholen / Repeat isolated checks |

## Übergaben / Handoffs

```mermaid
flowchart TD
  TP1 --> M1 --> TC2
  TC1 --> TC2 --> TC3 --> TC4
  TP1 --> TP2 --> M2 --> TC4
  TP2 --> TP3 --> TP4 --> M3 --> TC5
  TC4 --> TC5 --> TC6
  TP4 --> TP5
```

TinyPl0 durchläuft TP1 bis TP5, TinyCalc TC1 bis TC6 in Reihenfolge. TC1 ist unabhängig. TC2, TC4 und TC5 warten zusätzlich auf M1, M2 und M3. Diese externen Voraussetzungen gelten auch nach Abschluss lokaler Vorgänger.

*TinyPl0 follows TP1 to TP5 and TinyCalc follows TC1 to TC6 in order. TC1 is independent. TC2, TC4 and TC5 also wait for M1, M2 and M3, even after local predecessors complete.*

| Lieferung / Delivery | TinyPl0 | TinyCalc |
|---|---|---|
| M1 | TP1 · TinyPl0.Core + TinyPl0.Vm · Int32, Float64, Infix, RPN | TC2 · A0–A7 |
| M2 | TP2 · TinyPl0.Rpn · Profile, Register, Mathematik / profiles, registers, maths | TC4 · B1–B3 |
| M3 | TP4 · TinyPl0.Rpn · Programme, Debugger, Export / programs, debugger, export | TC5 · B4–B8 |

Jede Lieferung bleibt offen, bis ein unabhängiges .NET-11-Projekt die stabilen, exakt gebundenen Pakete von NuGet.org per Lockdatei wiederherstellt. Release-Tag, Commit, Paket- und Lockdateihash, öffentliche XML-Hilfe, Herkunft, Komponentenliste (SBOM), Vertrags- und Regressionstests und native macOS-Abnahme gemeinsam belegen. Core und Vm versionsgleich halten. Keine lokalen Projektverweise zwischen Repositories. Bei Abweichung die Übernahme stoppen und neu prüfen. Eine frühe RPN-Paketversion erfüllt M2 erst nach der Profilprüfung.

*Each delivery stays open until an independent .NET 11 consumer restores exact stable NuGet.org packages using a lockfile. Record release tag, revision, package and lock hashes, public XML help, provenance, software bill of materials, contract tests, regression and native macOS acceptance together. Pin Core and Vm to matching versions. No cross-repository project references. Stop and recheck drift. An early RPN package requires profile verification before M2.*

## Architektur und Begriffe / Architecture and vocabulary

```mermaid
flowchart LR
  Source["PL/0 · Infix / RPN"] --> Core["TinyPl0.Core"] --> Code["P-Code"] --> VM["TinyPl0.Vm"]
  Keys["Tasten / Keys · .rpn"] --> IR["TinyPl0.Rpn · IR"]
  IR --> Stack["X Y Z T"]
  IR --> Bridge["Export"] --> Code
  VM --> PA["PL0 adapter"] --> Sheet["TinyCalc"]
  IR --> RA["RPN adapter"] --> Sheet
  IR --> Calculator["Rechner / Calculator"]
```

Infix setzt das Rechenzeichen zwischen Werte. Die umgekehrte polnische Notation (RPN) schreibt 3 4 +. Core übersetzt beide PL/0-Formen in P-Code, die Befehle der virtuellen Maschine (VM). Tasten und .rpn verwenden eine eigene Zwischensprache (IR) und vier Register. Nur der Export verbindet die Modelle, sofern Ergebnis und beobachtbarer Zustand erhalten bleiben. Die VM hängt von Core ab. Der Rechnerkern bleibt unabhängig. Kommandozeile (CLI) und Entwicklungsumgebung (IDE) nutzen alle drei Bibliotheken.

*Infix places an operator between values. Reverse Polish notation (RPN) writes 3 4 +. Core compiles both PL/0 forms to P-code, the instructions of the virtual machine (VM). Keys and .rpn use a separate intermediate representation (IR) and four registers. Only export bridges the models where result and observable state are preserved. The VM depends on Core. The calculator stays independent. The command line (CLI) and development environment (IDE) use all three libraries.*

In TinyCalc sucht der Katalog den Namen der Zellfunktion. Die gemeinsame Schnittstelle trennt die Formel von der Laufzeit (Abhängigkeitsumkehr). Der Namensraum wählt das Verfahren (Strategie). Ein Adapter übersetzt Argumente und Fehler. PL0 verwendet kontrollierte Ein- und Ausgabe, RPN verwendet zunächst Float64 und liefert X. Jede Berechnung erhält frischen Speicher. Der interaktive Rechner greift direkt auf TinyPl0.Rpn zu. Im gemeinsamen Manager wechseln Editor und Debugger mit der Sprache.

*TinyCalc looks up a cell function by name. A shared interface separates formulas from runtimes (dependency inversion). The namespace selects the evaluation strategy. An adapter translates arguments and errors. PL0 uses controlled input and output, RPN initially uses Float64 and returns X. Each call gets fresh storage. The interactive calculator uses TinyPl0.Rpn directly. The shared manager switches editors and debuggers with the language.*

### Beispiel für spätere Läufe / Example for future runs

```text
pl0 run beispiel.pl0
pl0 run beispiel.pl0 --numeric=float64
pl0 run beispiel.pl0 --notation=rpn
pl0 run beispiel.pl0 --numeric=float64 --notation=rpn
```

Behalte Classic und Extended unabhängig von Zahlen und Schreibweise. Ohne neue Schalter bleiben Infix, Int32, P/B/T, die Vergleichszeichen [ und ], Opcodes 0–7, alte Dateien, öffentliche Aufrufe und 41 Referenzfälle erhalten. P ist die nächste Anweisung, B die Basis des Aufrufs und T die Stapelspitze. Die IDE soll .pl0, .pasm, .pcode und .rpn hervorheben, prüfen, ausführen und mit Haltepunkten und Stapel schrittweise zeigen. HP-Register und Tastenaufzeichnung gehören zu .rpn.

*Keep Classic and Extended independent of numeric model and notation. With no new flags retain infix, Int32, P/B/T, comparison symbols [ and ], opcodes 0–7, legacy files, public calls and 41 reference cases. P points to the next instruction, B to the call base and T to the stack top. The IDE should highlight, validate, run and step through .pl0, .pasm, .pcode and .rpn with breakpoints and stack. HP registers and recording belong to .rpn.*

## Ablösung der Zellfunktionen V1 / Replacing cell functions V1

[Original mit allen Prüffällen / Original with all tests](https://github.com/hindermath/TinyCalc/blob/main/requirements/intakes/history/20261213-roadmap/Lastenheft_PL0-Zellfunktionen_V1.md). Die IDs verweisen auf die ursprünglichen Anforderungen und Abnahmen. Die Zuordnung übernimmt deren Inhalt mit zwei Änderungen. Die Ganzzahlpflicht gilt für Int32, neue Definitionen verwenden Float64 und Infix. Native Abnahme erfolgt auf macOS. A7 bündelt die Abnahme vor dem Altimport.

*IDs refer to the original requirements and tests. Retain their details with two changes. Integer restrictions apply to Int32, new definitions default to Float64 and infix. Native acceptance uses macOS. A7 consolidates acceptance before legacy import.*

| Ziel / Target | Anforderungen / Requirements | Abnahme / Acceptance |
|---|---|---|
| A0 | FR-001, FR-011 | AC-012 · neue PL0-IDs vor Änderung ergänzen / add PL0 IDs before changes |
| A1 | Liefervertrag / delivery contract | AC-001, AC-011 |
| A2 | FR-001, FR-002 | AC-002 |
| A3 | FR-004, FR-005, FR-006, FR-007, FR-008, FR-011, FR-012, FR-015 | AC-003, AC-004, AC-005 |
| A4 | FR-003, FR-009, FR-010, FR-017 | AC-002, AC-007 |
| A5 | FR-016, FR-017 | AC-008 |
| A6 | FR-013, FR-015 | AC-009 |
| A7 | FR-014, FR-015 | AC-006, AC-009, AC-010, AC-012 |

Für alle A-Ziele gelten die bisherigen Vertrags-IDs, Prüfung am selben Commit, getrennte native Terminal- und VoiceOver-Evidenz, Sicherheit, Dokumentation und Statistik nach Projektregeln. Die Version der Oberfläche wird vor der Übernahme geprüft. Die alte Datei ist kein Startpunkt mehr.

*All A targets preserve prior contract IDs, same-revision checks, separate native terminal and VoiceOver evidence, security, documentation and project statistics rules. Check the UI version before adoption. The old file is no longer an entry point.*

## Separater Auftrag nötig / Separate request required

Später möglich sind Statistik und Regression, komplexe Zahlen, Matrizen, Integration, Gleichungslöser, HP-12C-Finanzmathematik, HP-16C-Bitoperationen, erweiterte Programmverwaltung, Einheiten und Programmbibliotheken. Sie sind keine Abnahmebedingung.

*Statistics and regression, complex numbers, matrices, integration, solvers, HP-12C finance, HP-16C bit operations, advanced program management, unit conversion and program libraries are deferred and do not gate acceptance.*

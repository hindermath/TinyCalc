# Projektstatistik MicroCalc

Stand: 2026-06-19 (aktualisiert nach Lastenheft-Abarbeitungsreihenfolge)

## Zweck und Pflege

Diese Datei ist das fortlaufende Statistik-Register fuer MicroCalc. Sie wird
nach jeder abgeschlossenen Spec-Kit-Implementierungsphase, nach jeder
agentischen Aenderung am Repository und auf explizite Anforderung
fortgeschrieben.

## Methodik

- Quellen: Git-Historie, lokale und Remote-Branch-Referenzen, aktueller
  Dateistand.
- Ausgeschlossen: `.codex/`, `_site/`, `api/`, `bin/`, `obj/` sowie sonstige
  generierte Artefakte.
- Produktionscode: `src/**/*.cs`
- Testcode: `tests/**/*.cs`
- Dokumentation: Markdown-Dateien in Repository-Wurzel, `docs/`, `specs/`,
  `.github/` und `.specify/`.
- Leitsatz fuer diese Datei und die zugehoerigen Lernmaterialien:
  `Programmierung #include<everyone>`. Inhalte muessen fuer Braille-Zeile,
  Screenreader und Textbrowser lesbar bleiben; ASCII-Diagramme und ihre
  Kurztexte sind deshalb bewusst plain-text-freundlich aufgebaut.
- Fuer erzeugte HTML-Dokumentation gilt WCAG 2.2 Konformitaetsstufe AA als
  konkrete Pruefbasis; besonders wichtig sind Seitensprache,
  Bypass-Mechanismen, sichtbarer Tastaturfokus, Non-Text-Contrast und
  verstaendliche Landmark-Struktur.
- Wenn sich DocFX-Inhalte, Navigationsstruktur oder API-Praesentation aendern,
  werden repraesentative `_site/`-Seiten ueber einen textorientierten
  Reviewpfad geprueft, bevorzugt mit lokalem Playwright-Accessibility-Snapshot
  und `lynx` als zusaetzlichem Textbrowser-Gegencheck.
- Jeder erfolgreiche `docfx`-Neubau gilt in diesem Repository erst dann als
  vollstaendig, wenn im selben Arbeitsschritt auch der passende textorientierte
  A11Y-Review dokumentiert oder ausgefuehrt wurde.
- Die konservative Handarbeits-Basis in dieser Datei zaehlt Produktionscode,
  Testcode und Dokumentation gemeinsam als manuell zu erstellenden Umfang.
- Die konservative Handarbeits-Basis folgt dem Beitrag
  [Adapt or Disappear: How AI Turned a 2-Year Project into a 1-Week Sprint](https://www.holgerscode.com/blog/2026/02/23/adapt-or-disappear-how-ai-turned-a-2-year-project-into-a-1-week-sprint/#a-note-on-the-orm-29000-lines-you-never-have-to-write):
  maximal 80 manuell erstellte Zeilen pro Arbeitstag fuer einen erfahrenen
  Entwickler.
- Umrechnung in Zeitraeume:
  durchschnittlich 21.5 Arbeitstage pro Monat (Mittel aus 21-22 Arbeitstagen);
  unter TVoeD-Annahme mit 30 Urlaubstagen pro Jahr bis einschliesslich 2026 und
  31 Urlaubstagen pro Jahr ab 2027 (jeweils 5-Tage-Woche) ergeben sich
  `21.5 * 12 - 30 = 228` produktive Arbeitstage pro Jahr fuer Zeitraeume bis
  2026 bzw. `21.5 * 12 - 31 = 227` produktive Arbeitstage pro Jahr ab 2027.
- TVoeD-Stundenbasis in dieser Datei:
  `7.8 Stunden` bzw. `7 Stunden 48 Minuten` pro Arbeitstag fuer zusaetzliche
  Stundenumrechnungen.
- Abgeleitete Formeln in dieser Datei:
  Einzelentwickler `((Produktionscode + Testcode + Dokumentation) / 80)`;
  3er-Team `Einzelentwickler / 3 * 1.2` mit 20 % Koordinationsaufschlag.
- Zusatzannahmen fuer die erfahrungsadjustierte Thorsten-Referenz:
  - Allgemeiner Expertenaufschlag `* 1.25`, weil Thorsten seit Februar 1985
    mehr als 40 Jahre Softwareentwicklungspraxis einbringt und seit 2001 mit
    .NET/C# arbeitet.
  - Legacy-Portierungsaufschlag `* 1.25`, weil MicroCalc als Pascal-basierte
    Portierung zusaetzlich von 10 bis 15 Jahren Turbo-Pascal-Erfahrung
    profitiert.
  - Daraus ergibt sich fuer MicroCalc eine erfahrungsadjustierte Solo-Referenz
    von `80 * 1.25 * 1.25 = 125` manuell erstellten Zeilen pro Arbeitstag.
- Beschleunigungsfaktoren vergleichen Referenz-Arbeitstage mit sichtbaren
  `Git-Aktivtagen`. Sie sind als repo-weiter Output-zu-Aktivtag-Indikator
  formuliert und keine exakte Zeiterfassung.

## Erfahrungsprofil und Beschleunigungsmodell

- Referenzprofil fuer die erfahrungsadjustierte Zweitrechnung:
  - mehr als 40 Jahre Softwareentwicklung seit Februar 1985
  - langjaehrige .NET-/C#-Praxis seit 2001
  - 10 bis 15 Jahre Turbo-Pascal-/Legacy-Portierungserfahrung
- MicroCalc fuehrt deshalb neben der konservativen 80-Zeilen-Referenz eine
  zweite Thorsten-Solo-Referenz mit `125 Zeilen/Arbeitstag`.
- Die Beschleunigungsfaktoren messen die Verdichtung des sichtbaren Outputs
  gegenueber einer klassischen Portierung mit identischem fachlichem Anspruch.

## Gesamtstand des Repositories

| Kennzahl | Wert |
|---|---:|
| Beobachtbarer Projektzeitraum | 2026-02-07 bis 2026-05-05 |
| Git-Commits gesamt | 68 |
| Autoren laut Git | 2 |
| Git-Aktivtage | 8 |
| Produktionscode aktuell | 16 Dateien / 2728 Zeilen |
| Testcode aktuell | 3 Dateien / 775 Zeilen |
| Dokumentation aktuell | 212 Dateien / 16876 Zeilen |
| Davon Spec-Kit-Artefakte | 46 Template-Dateien / 7922 Zeilen in `.specify/` |
| Davon Governance/Agent-Dateien | 5 Dateien / 1910 Zeilen |
| Gesamtbasis fuer Handschaetzung (inkl. Dokumentation) | 20379 Zeilen |
| Erfahrener Entwickler, konservative Untergrenze | 254.7 Arbeitstage |
| Erfahrener Entwickler, konservative Untergrenze in Stunden | 1987.0 Stunden (254.7 * 7.8) |
| Erfahrener Entwickler, brutto | 11.8 Arbeitsmonate (21.5 Tage/Monat) |
| Erfahrener Entwickler, TVoeD-Annahme | 13.4 Kalendermonate bzw. 1.1 Jahre |
| Thorsten solo, erfahrungsadjustierte Untergrenze | 163.0 Arbeitstage |
| Thorsten solo, erfahrungsadjustierte Untergrenze in Stunden | 1271.6 Stunden (163.0 * 7.8) |
| Thorsten solo, brutto | 7.6 Arbeitsmonate (21.5 Tage/Monat) |
| Thorsten solo, TVoeD-Annahme | 8.6 Kalendermonate bzw. 0.7 Jahre |
| Kleines Team (3 Personen, +20 % Koordination), Untergrenze | 101.9 Arbeitstage |
| Kleines Team (3 Personen, +20 % Koordination), TVoeD-Annahme | 5.4 Kalendermonate |
| Repo-weiter Beschleunigungsfaktor vs. konservative Referenz | 31.8x (254.7 / 8 Git-Aktivtage) |
| Repo-weiter Beschleunigungsfaktor vs. Thorsten-Referenz | 20.4x (163.0 / 8 Git-Aktivtage) |

## Branch-Ueberblick

| Branch/Ref | Letzte sichtbare Aktivitaet | Einordnung |
|---|---|---|
| `002-spec-kit-versioning` | 2026-03-27 | Arbeitsbranch fuer repo-weite Versionslogik auf Basis nummerierter Spec-Kit-Branches |
| `main` | 2026-03-06 | Integrationsbranch |
| `codex/spec-kit-init` | 2026-02-28 | Spec-Kit-/Governance-Bootstrap |
| `origin/001-project-context` | 2026-02-28 | Spec-Kit-Featurephase fuer erweiterte Formelbibliothek |
| `origin/codex/extended-formula-library` | 2026-02-28 | Implementierungsbranch fuer die Formel-Erweiterung |
| `origin/copilot/sub-pr-9` | 2026-02-27 | Agent-Hinweis-/Branch-Prefix-Korrektur |
| `origin/hindermath-patch-1` | 2026-03-01 | CI-Anpassung |

## Phasen und grundlegende Arbeiten

### 0. Bootstrap auf `main`

- Status: abgeschlossen und in `main` enthalten
- Beobachtbarer Zeitraum: 2026-02-07 bis 2026-02-27
- Commit-Bild: 29 Commits an 4 Git-Aktivtagen
- Grundlegende Arbeiten: initialer .NET-10-Port, Terminal.Gui-TUI,
  Formel-Golden-Tests, Smoke-Tests, PR-Prozess und erste Agent-Dateien
- Git-Aenderungsvolumen netto:
  - Produktionscode: 1913
  - Testcode: 738
  - Dokumentation: 4717
- Konservative Handarbeits-Basis fuer Code und Dokumentation:
  - 7368 Zeilen netto gesamt
  - 92.1 Arbeitstage fuer einen erfahrenen Entwickler
  - 4.3 Arbeitsmonate brutto bzw. 4.8 TVoeD-Kalendermonate
  - 36.8 Arbeitstage fuer ein 3er-Team (+20 % Koordination), entsprechend ca.
    1.9 TVoeD-Kalendermonaten

### 1. `codex/spec-kit-init`

- Status: abgeschlossen und in `main` enthalten
- Beobachtbarer Zeitraum: 2026-02-27 bis 2026-02-28
- Commit-Bild: 4 Commits an 2 Git-Aktivtagen
- Grundlegende Arbeiten: Constitution, Speckit-Dokumentation, Agent-Guidance,
  Branch-Konventionen, initiale Planungsgrundlage
- Git-Aenderungsvolumen netto:
  - Produktionscode: 0
  - Testcode: 0
  - Dokumentation: 3456
- Konservative Handarbeits-Basis fuer Code und Dokumentation:
  - 3456 Zeilen netto gesamt
  - 43.2 Arbeitstage fuer einen erfahrenen Entwickler
  - 2.0 Arbeitsmonate brutto bzw. 2.3 TVoeD-Kalendermonate
  - 17.3 Arbeitstage fuer ein 3er-Team (+20 % Koordination), entsprechend ca.
    0.9 TVoeD-Kalendermonaten
- Einordnung: dokumentations- und governance-getriebene Phase; die
  Zeilen-Schaetzung bleibt hier ein grober Naeherungswert fuer Prozess- und
  Spezifikationsarbeit.

### 2. `001-project-context` mit Implementierung auf `codex/extended-formula-library`

- Status: abgeschlossen und in `main` enthalten
- Beobachtbarer Zeitraum: 2026-02-28 bis 2026-02-28
- Commit-Bild: 19 Commits an 1 Git-Aktivtag
- Grundlegende Arbeiten: Feature-Spezifikation, Plan, Checklisten, Tasks sowie
  Implementierung von `MIN`, `MAX`, `AVERAGE`, `COUNT`, `IF` und `ROUND`
- Git-Aenderungsvolumen netto:
  - Produktionscode: 183
  - Testcode: 405
  - Dokumentation: 2374
- Konservative Handarbeits-Basis fuer Code und Dokumentation:
  - 2962 Zeilen netto gesamt
  - 37.0 Arbeitstage fuer einen erfahrenen Entwickler
  - 1.7 Arbeitsmonate brutto bzw. 1.9 TVoeD-Kalendermonate
  - 14.8 Arbeitstage fuer ein 3er-Team (+20 % Koordination), entsprechend ca.
    0.8 TVoeD-Kalendermonaten

### 3. Nachlauf und Härtung auf `main`

- Status: abgeschlossen und in `main` enthalten
- Beobachtbarer Zeitraum: 2026-03-01 bis 2026-03-06
- Commit-Bild: 16 Commits an 2 Git-Aktivtagen
- Grundlegende Arbeiten: Runtime-/Package-Anpassungen, CI-Nacharbeit,
  DocFX-Setup, bilinguale XML-Dokumentation, Skills- und Session-Kontext
- Git-Aenderungsvolumen netto:
  - Produktionscode: 632
  - Testcode: 0
  - Dokumentation: 150
- Konservative Handarbeits-Basis fuer Code und Dokumentation:
  - 782 Zeilen netto gesamt
  - 9.8 Arbeitstage fuer einen erfahrenen Entwickler
  - 0.5 Arbeitsmonate brutto bzw. 0.5 TVoeD-Kalendermonate
  - 3.9 Arbeitstage fuer ein 3er-Team (+20 % Koordination), entsprechend ca.
    0.2 TVoeD-Kalendermonaten

### 4. Branch `002-spec-kit-versioning`

- Status: in Arbeit auf Feature-Branch `002-spec-kit-versioning`
- Beobachtbarer Zeitraum: 2026-03-27 bis 2026-03-27
- Commit-Bild: aktueller Working-Tree-Aenderungssatz vor dem ersten Branch-Commit
- Grundlegende Arbeiten: nummerierte Spec-Kit-Branches als zulaessige
  Arbeitsform ergaenzt, repo-weite Versionslogik in `Directory.Build.props`
  eingefuehrt und die gemeinsame Agent-/Constitution-Governance darauf
  synchronisiert
- Git-/Arbeitsbaum-Aenderungsvolumen fuer den aktuellen Aenderungssatz:
  - Produktionscode: 0 Zeilen
  - Testcode: 0 Zeilen
  - Dokumentation und Governance: 35 Zeilen netto
  - Build-/Versionsmetadaten: 7 Zeilen in `Directory.Build.props`
- Konservative Handarbeits-Basis fuer Code und Dokumentation:
  - 42 Zeilen netto gesamt
  - 0.5 Arbeitstage fuer einen erfahrenen Entwickler
  - 3.9 Stunden auf TVoeD-Basis (`0.5 * 7.8`)
  - 0.0 Arbeitsmonate brutto bzw. 0.0 TVoeD-Kalendermonate
- Thorsten-Solo-Referenz:
  - 0.3 Arbeitstage
  - 2.3 Stunden auf TVoeD-Basis (`0.3 * 7.8`)
  - 0.0 Arbeitsmonate brutto bzw. 0.0 TVoeD-Kalendermonate
- Blended Repository Speedup gegen sichtbare 1 Git-Aktivtag fuer diesen
  Aenderungssatz:
  - 0.5x gegen die konservative 80-Zeilen-Referenz
- 0.3x gegen die Thorsten-Solo-Referenz mit 125 Zeilen pro Arbeitstag

### 5. Agentische Governance-Runde nach Spec-Kit-Preset-Integration

- Status: Arbeitsbaum-Aenderung am 2026-05-05
- Beobachtbarer Zeitraum: 2026-05-05 bis 2026-05-05
- Commit-Bild: aktueller Working-Tree-Aenderungssatz vor Commit
- Grundlegende Arbeiten: Constitution v1.13.0, allgemeine iSAQB/arc42-
  Architektur-Governance, A11Y-/Cross-Platform-/Agent-Parity-/CRA-
  Evidenzpfade, fehlende Preset-Templates nach `.specify/templates/`
  uebernommen und Agent-Guidance synchronisiert
- Git-/Arbeitsbaum-Aenderungsvolumen fuer den aktuellen Aenderungssatz vor
  dieser Statistik-Fortschreibung:
  - Produktionscode: 0 Zeilen
  - Testcode: 0 Zeilen
  - Dokumentation und Governance: +1099 / -10 Zeilen netto ueber geaenderte
    Governance-Dateien und 19 neue Spec-Kit-Template-Dateien
- Konservative Handarbeits-Basis fuer Code und Dokumentation:
  - 1089 Zeilen netto gesamt
  - 13.6 Arbeitstage fuer einen erfahrenen Entwickler
  - 106.2 Stunden auf TVoeD-Basis (`13.6 * 7.8`)
- Thorsten-Solo-Referenz:
  - 8.7 Arbeitstage
  - 68.0 Stunden auf TVoeD-Basis (`8.7 * 7.8`)
- Blended Repository Speedup gegen sichtbare 1 Agenten-Arbeitssitzung fuer
  diesen Aenderungssatz:
  - 13.6x gegen die konservative 80-Zeilen-Referenz
  - 8.7x gegen die Thorsten-Solo-Referenz mit 125 Zeilen pro Arbeitstag

### 7. Feature 003 Terminal.Gui-v2-Migration

- Status: lokale Implementierung und Evidenz bis einschliesslich T054
  abgeschlossen; Plattformnachweise und die exakte PR-Head-Lieferung stehen
  noch aus.
- Beobachtbares Arbeitsfenster: 2026-08-30 10:50 bis 15:55 Uhr
  (`Europe/Berlin`), ein sichtbarer lokaler Aktivtag.
- Arbeitspakete: Spezifikation, Plan und Tasks; Migration der TUI auf
  Terminal.Gui 2.4.17; reale PTY-Nachweise; Build-, Test-, Smoke- und
  Coverage-Nachweise; Architektur-, Security-, A11Y-, SBOM- und PR-Dokumente.
- Aenderungsvolumen vor dem Statistik-Selbstnachweis; das Statistik-Ledger,
  seine Konfiguration und `Directory.Build.props` sind ausgeschlossen:
  - Produktionscode: `+142 / -102 = 40` Zeilen netto
  - Testcode: `+0 / -0 = 0` Zeilen netto
  - Dokumentation und Evidenz: `+9219 / -279 = 8940` Zeilen netto
  - Gesamt: `+9361 / -381 = 8980` Zeilen netto
- Konservative Referenz mit 80 Zeilen pro Arbeitstag:
  - `112.3` Arbeitstage
  - `875.6` Stunden bei `7.8` Stunden bzw. 7 Stunden 48 Minuten pro Tag
  - `5.2` Monate bei 21.5 Arbeitstagen pro Monat
- Thorsten-Solo-Referenz mit 125 Zeilen pro Arbeitstag:
  - `71.8` Arbeitstage
  - `560.4` Stunden bei `7.8` Stunden pro Tag
  - `3.3` Monate bei 21.5 Arbeitstagen pro Monat
- Gegen einen sichtbaren Aktivtag entspricht dies einer gemischten
  Repository-Lieferdichte von `112.3x` bzw. `71.8x`. Diese Faktoren sind
  keine Stoppuhrmessung und schreiben die Leistung keiner einzelnen Person
  oder KI zu.

*The local implementation and evidence are complete through T054; platform
and exact-PR-head proof are still pending. The 8,980 net lines contain 40
production, zero test, and 8,940 documentation/evidence lines. At 7.8 hours
per workday, they correspond to 112.3 conservative manual days (875.6 hours,
5.2 months) or 71.8 Thorsten-solo days (560.4 hours, 3.3 months). The 112.3x
and 71.8x values describe blended repository delivery density, not stopwatch
time.*

### 8. Feature 003 kausaler Closeout

- Status: Produkt-PR am unveränderten Head gemerged, `main` per Fast-Forward
  synchronisiert, Schema-2.0-PostMerge bestanden und kausale Serienmutation
  fuer den separaten Closeout vorbereitet.
- Beobachtbares Arbeitsfenster: 2026-08-30 16:46 bis 17:01 Uhr
  (`Europe/Berlin`), ein sichtbarer Aktivtag.
- Arbeitspakete: PR-Checks und unabhängiger Review; enger Admin-Bypass;
  Produktmerge und unmittelbare Trailerpruefung; Fast-Forward-Sync;
  PostMerge-Snapshot; branchgestempeltes Lastenheft; byteidentische
  Serienarchivierung; Nachfolger-Manifest/-Receipt; read-only Serienstatus und
  terminale getrackte Provider-Proof-Grenze.
- Aenderungsvolumen vor dem Statistik-Selbstnachweis; Statistik-Ledger,
  Konfiguration und `Directory.Build.props` sind ausgeschlossen:
  - Produktionscode: `0` Zeilen
  - Testcode: `0` Zeilen
  - Dokumentation und Evidenz: `669` Zeilen netto
  - Gesamt: `669` Zeilen netto
- Konservative Referenz mit 80 Zeilen pro Arbeitstag:
  - `8.4` Arbeitstage
  - `65.2` Stunden bei `7.8` Stunden pro Tag
  - `0.4` Monate bei 21.5 Arbeitstagen pro Monat
- Thorsten-Solo-Referenz mit 125 Zeilen pro Arbeitstag:
  - `5.4` Arbeitstage
  - `41.7` Stunden bei `7.8` Stunden pro Tag
  - `0.2` Monate bei 21.5 Arbeitstagen pro Monat
- Gegen einen sichtbaren Aktivtag entspricht dies einer gemischten
  Repository-Lieferdichte von `8.4x` beziehungsweise `5.4x`, nicht einer
  Stoppuhrmessung.
- Die exakt benannten terminalen Closeout-Proof-Dateien sind in Phase `003x`
  manuell mit diesen 669 Nettozeilen bilanziert, aber aus dem automatischen
  Snapshot und der Git-History-Kurve ausgeschlossen. Dadurch muss der einzige
  Closeout-Commit seinen eigenen, erst nach dem Commit bekannten SHA nicht im
  generierten Statistikblock enthalten. Produktcode, Tests und alle anderen
  Repository-Artefakte bleiben von dieser engen Selbstreferenz-Ausnahme
  unberuehrt.

*The causal Feature 003 closeout contains no product or test-code change and
669 net documentation/evidence lines before its statistics self-proof. This
corresponds to 8.4 conservative manual days (65.2 hours, 0.4 months) or 5.4
Thorsten-solo days (41.7 hours, 0.2 months). The visible one-day comparison is
blended repository delivery density, not stopwatch time. The exact terminal
closeout proof files are counted manually in phase 003x but excluded from the
automatic snapshot/history to avoid a one-commit SHA self-reference.*

### 9. Tabellen-Grid-Kontrast / Spreadsheet Grid Contrast

- Status: lokal implementiert und durch den vollstaendigen Release-Testlauf
  bestaetigt.
- Beobachtbares Arbeitsfenster: eine kurze Agentensitzung am 2026-08-30.
- Arbeitspakete: explizite Terminal.Gui-Farben fuer `Normal`, `ReadOnly` und
  `Disabled`; kontrastreiche Rollen fuer `Focus` und `Active`; zwei
  Regressionstests fuer beide Zustandsgruppen.
- Aenderungsvolumen vor dem Statistik-Selbstnachweis; Statistik-Ledger,
  Konfiguration und `Directory.Build.props` sind ausgeschlossen:
  - Produktionscode: `30` Zeilen netto
  - Testcode: `30` Zeilen netto
  - Dokumentation: `0` Zeilen
  - Gesamt: `60` Zeilen netto
- Konservative Referenz mit 80 Zeilen pro Arbeitstag: `0.8` Arbeitstage,
  `5.9` Stunden und `0.0` Monate bei 21.5 Arbeitstagen pro Monat.
- Thorsten-Solo-Referenz mit 125 Zeilen pro Arbeitstag: `0.5` Arbeitstage,
  `3.7` Stunden und `0.0` Monate.
- Gegen einen sichtbaren Aktivtag sind `0.8x` und `0.5x` gemischte
  Repository-Lieferdichte und keine Stoppuhrmessung.

*The spreadsheet grid contrast fix explicitly defines readable Terminal.Gui
roles for normal, read-only, disabled, focused, and active states. The change
contains 30 net production and 30 net test lines. This corresponds to 0.8
conservative manual workdays (5.9 hours) or 0.5 Thorsten-solo workdays (3.7
hours); these values describe blended repository delivery density, not
stopwatch time.*

### 10. OK als Default im Werte-Dialog / OK as the Value Dialog Default

- Status: lokal implementiert und durch den vollstaendigen Release-Testlauf
  bestaetigt.
- Beobachtbares Arbeitsfenster: eine kurze Agentensitzung am 2026-08-30.
- Arbeitspakete: Terminal.Gui-Buttonrolle und `DefaultAcceptView` nach dem
  Hinzufuegen beider Dialogbuttons explizit auf `OK` zurueckgesetzt;
  Regressionstest fuer Enter-Binding, Accept-Weiterleitung und genau einen
  Default-Button; realer PTY-Nachweis mit Werteingabe und Enter.
- Aenderungsvolumen vor dem Statistik-Selbstnachweis; Statistik-Ledger,
  Konfiguration und `Directory.Build.props` sind ausgeschlossen:
  - Produktionscode: `12` Zeilen netto
  - Testcode: `37` Zeilen netto
  - Dokumentation: `0` Zeilen
  - Gesamt: `49` Zeilen netto
- Konservative Referenz mit 80 Zeilen pro Arbeitstag: `0.6` Arbeitstage,
  `4.8` Stunden und `0.0` Monate bei 21.5 Arbeitstagen pro Monat.
- Thorsten-Solo-Referenz mit 125 Zeilen pro Arbeitstag: `0.4` Arbeitstage,
  `3.1` Stunden und `0.0` Monate.
- Gegen einen sichtbaren Aktivtag sind `0.6x` und `0.4x` gemischte
  Repository-Lieferdichte und keine Stoppuhrmessung.

*The value dialog now restores `OK` as its sole default and default accept view
after Terminal.Gui has added both buttons. The change contains 12 net
production and 37 net test lines. This corresponds to 0.6 conservative manual
workdays (4.8 hours) or 0.4 Thorsten-solo workdays (3.1 hours); these values
describe blended repository delivery density, not stopwatch time.*

### 11. Gemeinsame TUI-Fix-Lieferung / Combined TUI Fix Delivery

- Status: bilinguale PR-Beschreibung fuer MergeAndSync vorbereitet.
- Beobachtbares Arbeitsfenster: dieselbe Agentensitzung am 2026-08-30.
- Arbeitspakete: Problem, Loesung, Risiken und Testplan fuer Grid-Kontrast und
  Enter-Weiterleitung nachvollziehbar auf Deutsch und Englisch dokumentiert.
- Aenderungsvolumen vor dem Statistik-Selbstnachweis; Statistik-Ledger und
  Konfiguration sind ausgeschlossen:
  - Produktionscode: `0` Zeilen
  - Testcode: `0` Zeilen
  - Dokumentation: `68` Zeilen netto
  - Gesamt: `68` Zeilen netto
- Konservative Referenz mit 80 Zeilen pro Arbeitstag: `0.9` Arbeitstage,
  `6.6` Stunden und `0.0` Monate bei 21.5 Arbeitstagen pro Monat.
- Thorsten-Solo-Referenz mit 125 Zeilen pro Arbeitstag: `0.5` Arbeitstage,
  `4.2` Stunden und `0.0` Monate.
- Gegen einen sichtbaren Aktivtag sind `0.9x` und `0.5x` gemischte
  Repository-Lieferdichte und keine Stoppuhrmessung.

*The bilingual delivery description records the problem, solution, risks, and
test plan for both TUI fixes. Its 68 net documentation lines correspond to 0.9
conservative manual workdays (6.6 hours) or 0.5 Thorsten-solo workdays (4.2
hours); these values describe blended repository delivery density, not
stopwatch time.*

### 12. Feature 004 RL-SE-Checklist-Selbstpruefung

- Status: fachliche Bewertung, Assurance-Gates, unabhaengiger Review,
  Dokumentation, Produktregression, Linux-/Windows-CI, Exact-Head-Review und
  Feature-Merge abgeschlossen.
- Beobachtbares Arbeitsfenster: 2026-09-05 18:45 bis 20:55 Uhr
  (`Europe/Berlin`), ein sichtbarer Aktivtag.
- Arbeitspakete: Spec-Kit-Spezifikation, Plan, Tasks und Analyse; 157-Zeilen-
  Matrix; PowerShell-/Bash-Validator; Baseline-3.2.0-Neubindung; vier
  Assurance-Gates; einmaliger unabhaengiger Closure-Review; DE-first/EN-second-
  Bericht; priorisierte Folgearbeit; Documentation Impact; PR- und
  Evidence-Index; Release-Build, 82 Tests und Smoke; Linux-/Windows-CI;
  Review-Korrekturen, Exact-Head-PreMerge und verifizierter Provider-Merge.
- Aenderungsvolumen vor dem Statistik-Selbstnachweis; Statistik-Ledger,
  Konfiguration und `Directory.Build.props` sind ausgeschlossen:
  - Produktionscode: `0` Zeilen
  - Testcode: `0` Zeilen
  - Dokumentation, Governance, Evidence und Validator-Tooling:
    `+6769 / -9 = 6760` Zeilen netto
  - Gesamt: `6760` Zeilen netto
- Konservative Referenz mit 80 Zeilen pro Arbeitstag: `84.5` Arbeitstage,
  `659.1` Stunden bei 7.8 Stunden pro Tag und `3.9` Monate bei 21.5
  Arbeitstagen pro Monat.
- Thorsten-Solo-Referenz mit 125 Zeilen pro Arbeitstag: `54.1` Arbeitstage,
  `421.8` Stunden bei 7.8 Stunden pro Tag und `2.5` Monate.
- Gegen einen sichtbaren Aktivtag sind `84.5x` und `54.1x` blended repository
  speedup beziehungsweise Lieferdichte. Diese Werte sind keine
  Stoppuhrmessung.

*The local RL-SE assessment covers all 157 canonical items, paired validators,
four Ready assurance gates, one independent closure review, bilingual reader
evidence, explicit follow-up, and unchanged-product regression. Its 6,760 net
documentation, governance, evidence, and validator-tooling lines correspond to
84.5 conservative manual days (659.1 hours, 3.9 months) or 54.1 Thorsten-solo
days (421.8 hours, 2.5 months). These one-visible-day comparisons describe
blended repository delivery density, not stopwatch time. Final Linux/Windows
CI, exact-head review, and the verified feature merge are complete.*

### 13. Feature 004 kausaler Closeout

- Status: Feature-PostMerge, branchgestempelter Intake, genau eine
  Intake-Serienfortschreibung, read-only Serienstatus und terminaler getrackter
  Closeout-Nachweis vorbereitet; der einzelne evidence-only Provider-PR folgt.
- Beobachtbares Arbeitsfenster: 2026-09-05 20:55 bis 21:25 Uhr
  (`Europe/Berlin`), ein sichtbarer Aktivtag.
- Arbeitspakete: akzeptierter PreMerge-Snapshot, kausaler PostMerge-Snapshot,
  Liefernachweis, Evidence-Index, Lastenheft-Rename, byteidentisches
  Serienarchiv, Manifest-/Receipt-/Order-Fortschreibung, Documentation Impact,
  Tasks und Run-Evidenz.
- Aenderungsvolumen vor dem Statistik-Selbstnachweis; Statistik-Ledger,
  Konfiguration und `Directory.Build.props` sind ausgeschlossen:
  - Produktionscode: `0` Zeilen
  - Testcode: `0` Zeilen
  - Dokumentation, Governance und Evidence: `1265` Zeilen netto
  - Gesamt: `1265` Zeilen netto
- Konservative Referenz mit 80 Zeilen pro Arbeitstag: `15.8` Arbeitstage,
  `123.3` Stunden bei 7.8 Stunden pro Tag und `0.7` Monate bei 21.5
  Arbeitstagen pro Monat.
- Thorsten-Solo-Referenz mit 125 Zeilen pro Arbeitstag: `10.1` Arbeitstage,
  `78.9` Stunden und `0.5` Monate.
- Gegen einen sichtbaren Aktivtag sind `15.8x` und `10.1x` blended repository
  speedup beziehungsweise Lieferdichte, keine Stoppuhrmessung.

*The 1,265 net documentation, governance, and evidence lines bind the accepted
PreMerge snapshot, causal PostMerge snapshot, branch-stamped intake, preserved
series lineage, and terminal tracked closeout boundary. They correspond to
15.8 conservative manual days (123.3 hours, 0.7 months) or 10.1 Thorsten-solo
days (78.9 hours, 0.5 months). The single evidence-only provider pull request
remains after this tracked boundary; its facts are recorded only in ignored
runtime evidence.*

## Einordnung der KI-/Spec-Kit-Wirkung

- Die beobachtbare manuelle Gesamtbasis liegt bereits bei 20379 Zeilen
  (Produktionscode + Tests + Dokumentation).
- Selbst mit der konservativen Obergrenze von 80 manuell erstellten Zeilen pro
  Arbeitstag ergibt sich bereits eine Untergrenze von 254.7
  Entwickler-Arbeitstagen.
- Unter TVoeD-Annahme mit 30 Urlaubstagen pro Jahr entspricht das fuer einen
  erfahrenen Entwickler ca. 13.4 Kalendermonaten bzw. 1.1 Arbeitsjahren; fuer
  ein 3er-Team mit 20 % Koordinationsaufschlag ca. 5.4 Kalendermonaten.
- Unter Einbezug von Thorstens Erfahrungsprofil sinkt die klassische
  Solo-Referenz fuer MicroCalc auf ca. 163.0 Arbeitstage bzw.
  8.6 TVoeD-Kalendermonate.
- Gegen die sichtbaren 8 Git-Aktivtage ergibt sich damit ein repo-weiter
  Beschleunigungsfaktor von ca. 31.8x gegen die konservative Referenz und
  ca. 20.4x gegen die erfahrungsadjustierte Thorsten-Referenz.
- Die Git-Historie zeigt eine deutliche Verdichtung: sehr hoher Doku- und
  Planungsanteil bei gleichzeitig schneller Code- und Testumsetzung.

## Hinweise zum Arbeitsbaum

- Lokale `.codex/`-Metadaten waren im Arbeitsbaum geaendert. Diese Dateien sind
  bewusst aus der Statistik ausgeschlossen.

## Fortschreibungsprotokoll

| Datum | Ausloeser | Eintrag |
|---|---|---|
| 2026-03-21 | Erstanlage | Basisstatistik fuer `main`, `codex/spec-kit-init`, `001-project-context` und `codex/extended-formula-library` angelegt; Constitution, Templates und Agent-Dateien auf Pflegepflicht synchronisiert. |
| 2026-03-22 | Methodik-Update fuer Handarbeits-Schaetzung | Die Statistik rechnet Handarbeit jetzt auf Basis von Produktionscode, Testcode und Dokumentation gemeinsam; zusaetzlich werden Monatswerte auf Basis von 21.5 Arbeitstagen pro Monat sowie TVoeD-Kalenderwerte mit 30 Urlaubstagen pro Jahr ausgewiesen. |
| 2026-03-22 | Governance-Synchronisierung zur Statistiklogik | Constitution sowie die gemeinsamen Agent-Hinweise (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`) wurden auf die neue Statistiklogik synchronisiert: Handarbeits-Schaetzung umfasst nun Code, Tests und Dokumentation gemeinsam; Monats- und TVoeD-Annahmen muessen explizit genannt werden. |
| 2026-03-22 | Agent-Secret-Scan und Repo-Haertung | `scripts/scan-agent-secrets.sh` aus TinyPl0 nach TinyCalc uebernommen, `.gitignore` gegen lokale Agent-Artefakte gehaertet und verfolgte `.codex`-State-/Session-/Auth-Dateien aus dem Commit-Bereich entfernt, sodass nur projektbezogene Prompt-Dateien in `.codex/` verbleiben. |
| 2026-03-22 | GitHub-Codex-Spec-Kit-Skills installiert | Die lokale Codex-Skill-Struktur `.agents/skills/` mit den neun `speckit-*`-Skills wurde aus TuiVision in TinyCalc uebernommen, damit die Spec-Kit-Kommandos auch in diesem Repository direkt als Skills verfuegbar sind. |
| 2026-03-25 | Erfahrungsadjustierte Beschleunigungsrechnung erweitert | Die Statistik fuehrt jetzt zusaetzlich zur konservativen 80-Zeilen-Referenz eine explizite Thorsten-Solo-Referenz mit Legacy-Portierungsaufschlag; dieselbe Methodik wurde in `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` und `.github/copilot-instructions.md` synchronisiert. |
| 2026-03-25 | TVoeD-Stundenbasis ergänzt | Die Statistik weist zusaetzlich Stundenwerte auf Basis von `7,8 Stunden` bzw. `7 Stunden 48 Minuten` pro Arbeitstag aus; dieselbe Umrechnungsregel wurde in die gemeinsamen Agent-Dateien aufgenommen. |
| 2026-03-27 | TVoeD-Urlaubsregel ab 2027 nachgezogen | Die Statistik- und Agentenmethodik wurde auf die neue Stichtagsregel umgestellt: 30 Urlaubstage pro Jahr gelten nur bis einschliesslich 2026, ab dem Kalenderjahr 2027 werden unter TVoeD-Annahme 31 Urlaubstage bei unveraenderter 5-Tage-Woche verwendet. |
| 2026-03-27 | Branch `002-spec-kit-versioning` | Repo-weite Versionslogik fuer nummerierte Spec-Kit-Branches eingefuehrt: `Directory.Build.props` neu angelegt, die gemeinsame Agent-Governance und die Constitution auf `Minor = Spec-Kit-Feature-/Branch-Nummer als kanonische PR-Nummer` erweitert. |
| 2026-03-27 | Sortierung des Fortschreibungsprotokolls vereinheitlicht | Die Eintraege im Fortschreibungsprotokoll wurden auf strikt chronologische Reihenfolge gebracht: aeltester Eintrag oben, juengster und zuletzt eingetragener Eintrag unten. Dieselbe Regel wurde in der gemeinsamen Agent-Governance fuer dieses Repository festgeschrieben. |
| 2026-03-28 | Lastenheft-Branch-Suffix-Regel in Agent-Guidance verankert | Die gemeinsamen Agent-Dateien (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`) wurden um die Governance-Regel erweitert, dass ein Lastenheft nach Umsetzung durch einen dedizierten Feature-Branch auf `Lastenheft_<Thema>.<feature-branch>.md` umzubenennen ist, damit die Rueckverfolgbarkeit im Repository erhalten bleibt; Aenderungsumfang dieser Runde vor dieser Ledger-Fortschreibung: 0 Produktionscode-Zeilen, 0 Testcode-Zeilen, +4 Dokumentationszeilen netto im Arbeitsbaum, konservative Handarbeits-Untergrenze 0.1 Arbeitstage bzw. 0.4 Stunden auf TVoeD-Basis, Monatsannahme weiterhin 21.5 Arbeitstage pro Monat. |
| 2026-03-30 | Inklusions-Leitsatz und DocFX-A11y-Baseline verankert | `README.md`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` und `.github/copilot-instructions.md` wurden auf den Leitsatz `Programmierung #include<everyone>` nachgezogen: lernrelevante Doku und erzeugte HTML-/API-Dokumentation muessen fuer Braille-Zeile, Screenreader und Textbrowser nutzbar bleiben. Fuer DocFX-basierte HTML-Dokumentation ist WCAG 2.2 AA als praktische Baseline festgehalten; nach jedem DocFX-Neubau soll ein textorientierter A11y-Review mit Playwright/axe und `lynx` folgen. Diese Runde war reine Governance-/Doku-Arbeit mit `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und ca. `+37` Dokumentationszeilen netto. Konservative Manualreferenz: 80 Zeilen/Tag = `0.5` Tage (ca. `4.1` Stunden); Thorsten-Solo-Referenz: 125 Zeilen/Tag = `0.3` Tage (ca. `2.6` Stunden); sichtbares Arbeitsfenster: 1 kurze Agentensitzung am 2026-03-30. |
| 2026-03-30 | Abschlusspruefung fuer Bilingualitaet und A11Y in Planungsdokument verankert | Im zentralen Migrationsplan `PLAN_MICROCALC_CSHARP_DOTNET10.md` wurde ein ausdruecklicher Abschlussblock fuer Dokumentation und Barrierefreiheit ergaenzt: Lernrelevante Dokumente muessen in Deutsch und Englisch auf CEFR-B2-Niveau vorliegen; grosse normative Dokumente duerfen als synchron gepflegte `.EN.md`-Parallelfassung gefuehrt werden; fuer erzeugte HTML-Dokumentation gilt WCAG 2.2 AA als Baseline und nach jedem `docfx`-Neubau ist ein textorientierter A11Y-Review vorgesehen. Diese Runde war reine Dokumentationsarbeit mit `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und ca. `+8` Dokumentationszeilen netto. Konservative Manualreferenz: 80 Zeilen/Tag = `0.1` Tage (ca. `0.8` Stunden); Thorsten-Solo-Referenz: 125 Zeilen/Tag = `0.1` Tage (ca. `0.5` Stunden); sichtbares Arbeitsfenster: 1 kurze Agentensitzung am 2026-03-30. |
| 2026-03-30 | Parent-Guidance bewusst auf repo-uebergreifende Regeln begrenzt | In den lokalen Guidance-Dateien von `TinyCalc` ist jetzt ausdruecklich vermerkt, dass `/Users/thorstenhindermann/RiderProjects/AGENTS.md` nur gemeinsame Basisregeln fuer mehrere Repositories traegt. Repository-spezifische Build-, Test-, Workflow-, Architektur- und Feature-Vorgaben bleiben bewusst in `TinyCalc` selbst und sind dort die spezifischere Autoritaet. Diese Runde war reine Dokumentationsarbeit mit `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und ca. `+10` Dokumentationszeilen netto. Konservative Manualreferenz: 80 Zeilen/Tag = `0.1` Tage (ca. `1.0` Stunden); Thorsten-Solo-Referenz: 125 Zeilen/Tag = `0.1` Tage (ca. `0.6` Stunden); sichtbares Arbeitsfenster: 1 kurze Agentensitzung am 2026-03-30. |
| 2026-03-30 | Fehlende Shared-Baseline-Regeln aus `TuiVision` in `TinyCalc` nachgezogen | Die lokalen Guidance-Dateien (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`) und diese Statistikdatei wurden nur bei den repo-uebergreifenden Restluecken nachgezogen: `.EN.md`-Option fuer grosse normative Dokumente, formale Abschlusspruefung fuer bilinguale CEFR-B2-Doku plus dokumentierten A11Y-Nachweis, textfirst-/ASCII-Regeln fuer Statistik und Doku, finaler `## Gesamtstatistik`-Block als Schlusssektion, CEFR-B2-Erklaertexte direkt an ASCII-Diagrammen sowie zusaetzliche ASCII-X/Y-Darstellung. MicroCalc-spezifische Architektur-, Feature-, Branch- und Build-Regeln blieben bewusst unveraendert. Diese Runde war reine Dokumentations-/Governance-Arbeit mit `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `+258 / -2` Dokumentationszeilen netto ueber die betroffenen Guidance- und Statistikdateien. Konservative Manualreferenz: 80 Zeilen/Tag = `3.2` Tage (ca. `25.2` Stunden); Thorsten-Solo-Referenz: 125 Zeilen/Tag = `2.1` Tage (ca. `16.1` Stunden); sichtbares Arbeitsfenster: 1 kurze Agentensitzung am 2026-03-30. |
| 2026-05-05 | Constitution v1.13.0 nach sechs Spec-Kit-Governance-Presets | Die Verfassung wurde nach der Preset-Integration auf allgemeine iSAQB/arc42-Architektur-Governance erweitert; Plan-, Spec- und Tasks-Templates wurden um Architektur-, A11Y-, Cross-Platform-, Agent-Parity- und CRA-Evidenzpfade ergaenzt; 19 fehlende Preset-Templates wurden nach `.specify/templates/` uebernommen; die vier Agent-Dateien wurden synchronisiert. Diese Runde war reine Dokumentations-/Governance-Arbeit mit `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und vor dieser Statistik-Fortschreibung `+1099 / -10` Dokumentationszeilen netto. Konservative Manualreferenz: 80 Zeilen/Tag = `13.6` Tage (ca. `106.2` Stunden); Thorsten-Solo-Referenz: 125 Zeilen/Tag = `8.7` Tage (ca. `68.0` Stunden); sichtbares Arbeitsfenster: 1 Agentensitzung am 2026-05-05. |
| 2026-06-05 | Didaktische Inline-Code-Kommentar-Haertung vorbereitet | `Lastenheft_Didactic-Inline-Code-Comment-Hardening.md` wurde als Specify-ready Intake fuer eine moderate Inline-Kommentar-Haertung angelegt. Der Lauf soll Engine-, Formula-, Recalc-, Textoverflow-, TUI- und Test-Helfer-Flows pruefen, ohne Runtime-Verhalten, Tabellenkalkulationsfunktionen oder TUI-Migration zu veraendern. `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` und `.github/copilot-instructions.md` halten nun fest, dass neue oder geaenderte nicht-triviale Logik auf didaktischen Kommentarbedarf geprueft wird und Kommentare Warum, Trade-off, Randbedingung, historische Abweichung oder Proof-Grenze erklaeren muessen. Validierung: Doku-/Guidance-Suchcheck und `git diff --check`; keine Build-/Test-/DocFX-Ausfuehrung, weil nur Lastenheft, Guidance und Statistik geaendert wurden. |
| 2026-06-18 | Claude-Code-Review-Gate fuer Release-Please-PRs korrigiert | Die PR-Runs fuer Release-Please-PR `#20` standen zunaechst auf `action_required`; nach manuellem Re-run liefen `ci`, Gitleaks, Agent Secret Scan und Homogeneity Check erfolgreich. Der verbleibende Claude-Code-Review-Fehler entstand, weil der Workflow vom `github-actions[bot]` ausgeloest wurde und die Action Bot-Akteure ohne explizite Freigabe blockiert. `.github/workflows/claude-code-review.yml` erlaubt jetzt gezielt nur `github-actions[bot]` ueber `allowed_bots`, statt alle Bots per Wildcard freizugeben. Die danach sichtbaren Node-20-Deprecation-Annotationen wurden durch die Umstellung aller sechs Checkout-Schritte auf den offiziell verfuegbaren `actions/checkout@v6` und des .NET-Setup-Schritts auf `actions/setup-dotnet@v5` nachgezogen. Der macOS-Homogeneity-Job installiert `ripgrep` nun aus dem offiziellen Release-Archiv mit SHA-256-Pruefung statt ueber Homebrew, damit die Homebrew-Tap-Trust-Annotation aus der Runner-Umgebung nicht mehr entsteht. Diese Runde war reine CI-/Workflow-Konfiguration mit `0` Produktionscode-Zeilen, `0` Testcode-Zeilen, `0` Dokumentationszeilen vor dieser Statistik-Fortschreibung und `+19` Workflow-YAML-Zeilen netto; die Checkout- und Setup-Aktualisierungen sind versionsbezogene YAML-Ersetzungen ohne Netto-Zeilenzuwachs. Konservative Manualreferenz: 80 Zeilen/Tag = `0.2` Tage (ca. `1.9` Stunden); Thorsten-Solo-Referenz: 125 Zeilen/Tag = `0.2` Tage (ca. `1.2` Stunden); sichtbares Arbeitsfenster: 1 kurze Agentensitzung am 2026-06-18. |
| 2026-06-19 | Lastenheft-Abarbeitungsreihenfolge vorbereitet | Alle sechs vorbereiteten Lastenhefte wurden in eine spaetere Spec-Kit-Abarbeitungsreihenfolge gebracht: Constitution/Governance, Terminal.Gui-Migration, MicroCalc-zu-TinyCalc-Rename, TUI-A11Y, didaktische Inline-Kommentar-Haertung und abschliessende Secure-Development-Haertung. Die sichtbare Reihenfolge liegt in `docs/Lastenheft_Abarbeitungsreihenfolge.md`; `docs/WORKFLOW_NOTES.md` verweist darauf. Diese Runde startet keinen Spec-Kit-Lauf, erzeugt keine Branches, keine Specs, keine Tasks und keine Implementierung. Aenderungsumfang vor dieser Statistik-Fortschreibung: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `+97` Dokumentationszeilen netto. Konservative Manualreferenz: 80 Zeilen/Tag = `1.2` Tage (ca. `9.5` Stunden); Thorsten-Solo-Referenz: 125 Zeilen/Tag = `0.8` Tage (ca. `6.1` Stunden); sichtbares Arbeitsfenster: 1 kurze Agentensitzung am 2026-06-19. |
| 2026-07-23 | Intake Authoring und Review | Neun aktive Lastenhefte als hashgebundene Legacy-Intakes normalisiert; Einzel- und Serienreview `Ready` mit null offenen Findings, Fragen oder Risiken; keine Produktcode- oder Laufzeitänderung. |
| 2026-07-26 | Requirements- und Intake-Struktur konsolidiert | Der historische Produktplan und alle neun Vorgänger-Lastenhefte bleiben hashgebunden erhalten. Ein schlanker `Pflichtenheft.md`-Index, eine aktive Intake-Ablage, eine kanonische Serie, supersedierende Receipts und config-gesteuerte Bash-/PowerShell-/CI-Validatoren ersetzen konkurrierende Reihenfolgen. Constitution ist genau der eine `Eligible` Intake; kein Spec-Kit-Feature und keine Produkt-, API-, Abhängigkeits- oder Laufzeitänderung wurden gestartet. |
| 2026-08-29 | PL/0-Zellfunktionen-V1 als Intake und Serienziel aufgenommen | Auf Branch `codex/pl0-intake-v1` wurde der genehmigte TinyCalc-Intake fuer kompilierte `PL0.<Name>(...)`-Zellfunktionen angelegt und an Position 7 hinter Secure-Development-Hardening in die kanonische Serie aufgenommen. Version 1 umfasst das strenge TinyCalc-PL/0-Profil, den schrittweisen Debugger sowie ein fail-closed Integrationsgate: TinyPl0 muss seinen korrespondierenden Intake abgeschlossen haben, und `TinyPl0.Core` sowie `TinyPl0.Vm` muessen in derselben stabilen Version auf NuGet.org vorliegen; eine lokale `ProjectReference` ist kein Fallback. Vorgaengermanifest und -receipt wurden byteidentisch archiviert, der Nachfolger supersediert sie mit erhaltener Lineage; Governance-Renderer und Coverage-Nachweis wurden auf zehn Ziele nachgezogen. Aenderungsumfang vor dieser Ledger-Fortschreibung: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `+665 / -45` Dokumentations-, Governance- und Automationszeilen einschliesslich unveraenderbarer Archivevidenz. Konservative Manualreferenz: 80 Zeilen/Tag = `8.3` Tage (ca. `64.8` Stunden); Thorsten-Solo-Referenz: 125 Zeilen/Tag = `5.3` Tage (ca. `41.5` Stunden); bei einem sichtbaren Aktivtag entspricht dies einem blended repository speedup von `8.3x` bzw. `5.3x`. Sichtbares Arbeitsfenster: 1 Agentensitzung am 2026-08-29. Validierung: Intake- und Serienvalidatoren in Bash und PowerShell, Gesamt-Alignment, JSON-Parsing, Hash-/Archivpruefung und `git diff --check`; kein `dotnet build`/`dotnet test`, weil keine Produkt-, Test-, API- oder Laufzeitaenderung erfolgte. |
| 2026-08-29 | TinyCalc-Delivery-Serie nach PL/0-Erweiterung vollstaendig geprueft | Der bisherige Neun-Ziel-Review wurde nachweisbar durch einen neuen Review aller zehn aktuellen Ziele, vier Wurzeln und sechs internen Hard Gates ersetzt. Zielhashes, DAG, Lifecycle, Authority-Grenzen sowie das externe TinyPl0-/NuGet-Gate sind konsistent. Ergebnis `NeedsRemediation`: `IR001` bewertet die fehlenden deutsch-englischen CEFR-B2-Erklaerungen fuer fortgeschrittene Compiler-, Debugger-, Runtime- und Supply-Chain-Begriffe im PL/0-Intake als mittleren Lernverstaendlichkeitsbefund; keine Risiken wurden akzeptiert und keine Frage blieb offen. Zusaetzlicher Aenderungsumfang gegenueber der Intake-Aufnahme vor dieser Ledger-Fortschreibung: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `+197 / -33` Dokumentations-, Governance- und Automationszeilen einschliesslich hashgebundener Supersession-Evidenz. Konservative Manualreferenz: 80 Zeilen/Tag = `2.5` Tage (ca. `19.2` Stunden); Thorsten-Solo-Referenz: 125 Zeilen/Tag = `1.6` Tage (ca. `12.3` Stunden); bei einem sichtbaren Aktivtag entspricht dies einem blended repository speedup von `2.5x` bzw. `1.6x`. Sichtbares Arbeitsfenster: dieselbe Agentensitzung am 2026-08-29. Validierung: Schema-2.0-Konfiguration, Gesamt-Alignment und Review-Resultat jeweils in Bash und PowerShell, Renderer-Drift, Request-Bindung, Zielhashes, Supersession-Hashes und `git diff --check`; kein `dotnet build`/`dotnet test`, weil keine Produkt-, Test-, API- oder Laufzeitaenderung erfolgte. |
| 2026-08-29 | Lernverstaendlichkeitsbefund `IR001` repariert und Serie erneut geprueft | Der ausdrueckliche `speckit-intake-repair`-Aufruf autorisierte ausschließlich die Reparatur des mittleren Befunds im PL/0-Zellfunktionen-Intake. Ein neuer deutsch-englischer CEFR-B2-Begriffsabschnitt erklaert PL/0/P-Code/VM, Integer- und Cache-Grenzen, Debuggerzustand, NuGet-Vertrag sowie Security- und Supply-Chain-Begriffe vor ihrer fachlichen Verwendung. Scope, Nicht-Ziele, Anforderungen, Abnahmeschwellen, Reihenfolge, Gates, Security-/A11Y-Entscheidungen und Delivery Authority blieben unveraendert. Der vollstaendige Nachreview supersediert das Remediation-Ergebnis und ist fuer zehn Ziele, vier Wurzeln und sechs interne Hard Gates `Ready`, ohne verbleibende Findings, akzeptierte Risiken oder offene Fragen. Zusaetzlicher Aenderungsumfang gegenueber dem Remediation-Review vor dieser Ledger-Fortschreibung: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `+106 / -28` Dokumentations-, Governance- und Automationszeilen. Konservative Manualreferenz: 80 Zeilen/Tag = `1.3` Tage (ca. `10.3` Stunden); Thorsten-Solo-Referenz: 125 Zeilen/Tag = `0.8` Tage (ca. `6.6` Stunden); bei einem sichtbaren Aktivtag entspricht dies einem blended repository speedup von `1.3x` bzw. `0.8x`. Sichtbares Arbeitsfenster: dieselbe Agentensitzung am 2026-08-29. Validierung: Zielhash vor der Reparatur, Schema-2.0-Konfiguration, Gesamt-Alignment und Review-Resultat jeweils in Bash und PowerShell, vollständige Serien-Neupruefung, Renderer-Drift, Request-Bindung und `git diff --check`; kein `dotnet build`/`dotnet test`, weil keine Produkt-, Test-, API- oder Laufzeitaenderung erfolgte. |
| 2026-08-29 | MergeAndSync-Lieferung fuer PL/0-Intake vorbereitet | Fuer den fokussierten PR wurde eine bilinguale Beschreibung mit Problem, Loesung, Risiken und Testplan angelegt. Sie dokumentiert ausdruecklich, dass dieser Liefergegenstand nur Intake- und Governance-Artefakte umfasst, keine PL/0-Implementierung oder NuGet-Veroeffentlichung startet und die bestehende `LocalImplementation`-Grenze nicht erweitert. Zusaetzlicher Aenderungsumfang vor dieser Ledger-Fortschreibung: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `+59` Dokumentationszeilen. Konservative Manualreferenz: 80 Zeilen/Tag = `0.7` Tage (ca. `5.8` Stunden); Thorsten-Solo-Referenz: 125 Zeilen/Tag = `0.5` Tage (ca. `3.7` Stunden); sichtbares Arbeitsfenster: dieselbe Agentensitzung am 2026-08-29. Der Nutzer hat Commit, Push und `MergeAndSync` mit Admin-Bypass fuer diesen PR ausdruecklich autorisiert. |
| 2026-08-30 | Feature 002 Constitution-Abgleich lokal implementiert / Feature 002 constitution alignment implemented locally | Arbeitsfenster: eine geroutete Agentensitzung und ein sichtbarer lokaler Aktivtag am 2026-08-30. Arbeitspakete: Eingangsgates, bytegleiche Constitution-Spiegel, fuenf Agentenflaechen, acht Vorlagen, vollstaendige oeffentliche XML-Inventur, Release-Build, Security-/A11Y-Nachweis, PR-Text und lokale Tests. Beobachteter Nettoumfang vor dem Statistik-Selbstnachweis: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `+3185 / -81 = 3104` Dokumentations-/Governancezeilen; `.specify/runtime/` und das Statistik-Ledger selbst sind ausgeschlossen. Konservative Referenz 80 Zeilen/Arbeitstag: `38.8` Tage, `302.6` Stunden bei 7.8 Stunden/Tag und `1.8` Monate bei 21.5 Arbeitstagen/Monat. Thorsten-Solo-Referenz 125 Zeilen/Arbeitstag: `24.8` Tage, `193.7` Stunden und `1.2` Monate. Gegen einen sichtbaren Aktivtag entspricht dies einem blended repository speedup bzw. einer Lieferdichte von `38.8x` und `24.8x`, nicht einer Stoppuhrmessung. Validierung: Hash-/State-/Regelmatrizen, 76/76 XML-API-Zeilen, Restore, Build mit 0 Warnungen/Fehlern, 79/79 xUnit-Tests, `SMOKE_OK`, keine bekannte verwundbare Abhaengigkeit, kein High-Secret-Fund und Homogenitaet 100. *Work window: one routed session and one visible local active day on 2026-08-30. The 3,104 net documentation/governance lines imply 38.8 conservative manual days (302.6 hours, 1.8 months) or 24.8 Thorsten-solo days (193.7 hours, 1.2 months). The 38.8x and 24.8x values describe blended repository delivery density, not stopwatch time.* |
| 2026-08-30 | TinyCalc-Serie nach Feature 002 fortgeschrieben und CI-Negativtest entkoppelt | Der abgeschlossene Constitution-Intake wurde auf `Completed` gesetzt und TerminalGui-Migration als einziges naechstes Ziel auf `Eligible` angehoben; Reihenfolge, vier Wurzeln und sechs Abhaengigkeiten blieben erhalten. Manifest und Receipt des Vorgaengers wurden byteidentisch archiviert, der Nachfolger wahrt die Supersession-Lineage. Ein zunaechst plattformuebergreifend fehlgeschlagener Governance-Negativtest setzte noch starr den ersten Serieneintrag statt des tatsaechlich `Eligible` Ziels auf `Pending`; die Fixture sucht dieses Ziel nun statusbasiert und bleibt damit bei kuenftigen Serienfortschreibungen stabil. Arbeitsfenster: eine Agentensitzung und ein sichtbarer Aktivtag am 2026-08-30. Aenderungsumfang vor diesem Statistik-Selbstnachweis: `0` Produktionscode-Zeilen, `+3 / -1 = 2` Testcode-Zeilen und `+245 / -51 = 194` Dokumentations-, Governance- und Automationszeilen einschliesslich unveraenderbarer Archivevidenz. Konservative Manualreferenz: 80 Zeilen/Tag = `2.5` Tage (ca. `19.1` Stunden); Thorsten-Solo-Referenz: 125 Zeilen/Tag = `1.6` Tage (ca. `12.2` Stunden); gegen einen sichtbaren Aktivtag entspricht dies einem blended repository speedup von `2.5x` bzw. `1.6x`, nicht einer Stoppuhrmessung. Validierung: vollstaendiges PowerShell-Alignment, acht status- und hashbezogene Negativ-Fixtures, Serien- und Receipt-Gates sowie die vorhandenen CI-Build-, Test-, Secret- und Homogenitaetspruefungen. *The completed Constitution intake is now `Completed`, TerminalGui migration is the sole `Eligible` target, and the negative fixture now locates that target by status. The 196 net test and governance lines correspond to 2.5 conservative manual days or 1.6 Thorsten-solo days; these are blended delivery-density comparisons, not stopwatch measurements.* |
| 2026-08-30 | Feature 003 Terminal.Gui-v2-Migration lokal dokumentiert / Feature 003 Terminal.Gui v2 migration documented locally | Arbeitsfenster: 2026-08-30 10:50 bis 15:55 Uhr (`Europe/Berlin`), ein sichtbarer Aktivtag. Die lokale Migration, reale PTY-Nachweise, Coverage sowie Architektur-, Security-, A11Y-, SBOM- und PR-Evidenz sind bis T054 abgeschlossen; Plattform- und Exact-Head-Nachweise bleiben Delivery-Gates. Umfang vor dem Statistik-Selbstnachweis: `+142 / -102 = 40` Produktionscode-Zeilen, `0` Testcode-Zeilen und `+9219 / -279 = 8940` Dokumentations-/Evidenzzeilen, insgesamt `8980` Zeilen netto. Bei `7.8` Stunden/Tag entsprechen sie `112.3` konservativen Arbeitstagen (`875.6` Stunden, `5.2` Monate) oder `71.8` Thorsten-Solo-Tagen (`560.4` Stunden, `3.3` Monate). Gegen einen Aktivtag sind `112.3x` und `71.8x` gemischte Lieferdichte, keine Stoppuhrmessung. *The 8,980 net lines comprise 40 production, zero test, and 8,940 documentation/evidence lines. Platform and exact-head proof remain pending delivery gates; the stated factors describe blended delivery density.* |
| 2026-08-30 | Feature 003 Produktlieferung und kausaler Closeout vorbereitet / Feature 003 product delivery and causal closeout prepared | Arbeitsfenster: 2026-08-30 16:46 bis 17:01 Uhr (`Europe/Berlin`), ein sichtbarer Aktivtag. Produkt-PR `#60` wurde nach Linux-/Windows-CI, unabhängigem befundfreiem Review, null Threads und Exact-Head-Gates gemerged; der Provider-Trailer wurde sofort geprueft und `main` per Fast-Forward synchronisiert. Der PostMerge-Snapshot bestand; das Lastenheft ist branchgestempelt, die Serie mit byteidentischer Vorgängerlinie kausal fortgeschrieben und read-only ohne Drift geprueft. Umfang vor dem Statistik-Selbstnachweis: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `669` Dokumentations-/Evidenzzeilen netto. Konservative Referenz: `8.4` Tage bzw. `65.2` Stunden und `0.4` Monate; Thorsten-Solo-Referenz: `5.4` Tage bzw. `41.7` Stunden und `0.2` Monate. Gegen einen sichtbaren Aktivtag sind `8.4x` und `5.4x` gemischte Lieferdichte, keine Stoppuhrmessung. Der einzige Closeout-PR und seine Providerfakten folgen read-only ohne weiteren getrackten Write. *The product PR is merged and synchronized, PostMerge passed, and the causal intake closeout is prepared. The 669 net documentation/evidence lines imply 8.4 conservative or 5.4 Thorsten-solo days; later provider facts remain read-only.* |
| 2026-08-30 | Tabellen-Grid-Kontrast korrigiert / Spreadsheet grid contrast corrected | Arbeitsfenster: eine kurze Agentensitzung am 2026-08-30. Arbeitspakete: explizite Terminal.Gui-Palette fuer normale und schreibgeschuetzte Grid-Darstellung, kontrastreiche Hervorhebungsrollen sowie zwei Regressionstests. Umfang vor dem Statistik-Selbstnachweis: `30` Produktionscode-Zeilen, `30` Testcode-Zeilen und `0` Dokumentationszeilen, insgesamt `60` Nettozeilen; Versionsmetadaten und Statistikdateien sind ausgeschlossen. Konservative Referenz: `0.8` Arbeitstage bzw. `5.9` Stunden; Thorsten-Solo-Referenz: `0.5` Arbeitstage bzw. `3.7` Stunden. Gegen einen sichtbaren Aktivtag sind `0.8x` und `0.5x` gemischte Lieferdichte, keine Stoppuhrmessung. Validierung: Release-Build innerhalb von `dotnet test`, 76/76 Core-Tests und 5/5 TUI-Tests; keine neue Abhaengigkeit. *The grid now uses explicit high-contrast normal/read-only and highlighted roles. The 60 net production and test lines correspond to 0.8 conservative or 0.5 Thorsten-solo workdays; all 81 tests pass and no dependency was added.* |
| 2026-08-30 | OK und Enter im Werte-Dialog wiederhergestellt / OK and Enter restored in the value dialog | Arbeitsfenster: eine kurze Agentensitzung am 2026-08-30. Terminal.Gui setzt beim Hinzufuegen den jeweils letzten Dialogbutton als Default; nach unveraendert sichtbarer Reihenfolge `OK`, `Cancel` werden deshalb die Buttonrolle und `DefaultAcceptView` explizit auf `OK` gesetzt. Umfang vor dem Statistik-Selbstnachweis: `12` Produktionscode-Zeilen, `37` Testcode-Zeilen und `0` Dokumentationszeilen, insgesamt `49` Nettozeilen; Versionsmetadaten und Statistikdateien sind ausgeschlossen. Konservative Referenz: `0.6` Arbeitstage bzw. `4.8` Stunden; Thorsten-Solo-Referenz: `0.4` Arbeitstage bzw. `3.1` Stunden. Validierung: Release-Build innerhalb von `dotnet test`, 76/76 Core-Tests und 6/6 TUI-Tests sowie realer PTY-Lauf mit Werteingabe und Enter; keine neue Abhaengigkeit. *The value dialog now restores OK as its sole default and default accept view after both buttons are added. The 49 net production and test lines correspond to 0.6 conservative or 0.4 Thorsten-solo workdays; all 82 tests and a real Enter-key PTY path pass, with no dependency added.* |
| 2026-08-30 | Gemeinsame TUI-Fix-Lieferung vorbereitet / Combined TUI fix delivery prepared | Arbeitsfenster: dieselbe Agentensitzung am 2026-08-30. Eine bilinguale PR-Beschreibung dokumentiert Problem, Loesung, Risiken und Testplan fuer Grid-Kontrast sowie `OK`-/Enter-Weiterleitung. Umfang vor dem Statistik-Selbstnachweis: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `68` Dokumentationszeilen netto. Konservative Referenz: `0.9` Arbeitstage bzw. `6.6` Stunden; Thorsten-Solo-Referenz: `0.5` Arbeitstage bzw. `4.2` Stunden. Der Nutzer hat Commit, Push und DeliveryMode `MergeAndSync` mit Admin-Bypass ausdruecklich autorisiert; materielle Gates bleiben verbindlich. *The 68 net documentation lines provide the bilingual PR problem, solution, risks, and test plan. They correspond to 0.9 conservative or 0.5 Thorsten-solo workdays; material gates remain mandatory.* |
| 2026-09-01 | Vollstaendigen TUI-Funktionsvertrag und erweiterbare Intake-Roadmap vorbereitet / Complete TUI contract and extensible intake roadmap prepared | Arbeitsfenster: eine sichtbare Agentensitzung am 2026-09-01 auf Branch `codex/tinycalc-intake-regression-roadmap`. Arbeitspakete: vollstaendiger TUI-/README-/Hilfe-Funktionsvertrag mit stabilen IDs und Impact-Matrix, A11Y-/Rename-/PL0-Fortschreibung, getrennte Lastenhefte fuer MCS-Legacy-Kompatibilitaet und strukturelle Tabellenoperationen, 13-Ziele-Serie mit vier Wurzeln und neun Hard Gates, hashgebundene Vorgänger- und Review-Evidenz, Renderer-/Coverage-Nachzug sowie bilinguale PR-Beschreibung. Umfang vor diesem Statistik-Selbstnachweis: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `+7293 / -723 = 6570` Dokumentations-, Intake-, Governance- und Automationszeilen netto einschliesslich unveraenderbarer Archivevidenz; der Renderer-Anteil betraegt davon `+130 / -58 = 72` Nettozeilen. Konservative Referenz: `82.1` Arbeitstage, ca. `640.6` Stunden und `3.8` Monate bei 21.5 Arbeitstagen/Monat. Thorsten-Solo-Referenz: `52.6` Arbeitstage, ca. `410.0` Stunden und `2.4` Monate. Gegen einen sichtbaren Aktivtag sind `82.1x` und `52.6x` blended repository speedup bzw. Lieferdichte, keine Stoppuhrmessung. Lokale Validierung: Intake-, Serien-, Review- und Governance-Gates in PowerShell und Bash, acht Negativ-Fixtures, Hash-/Archiv-Lineage, Secret-Scan, Homogenitaet, JSON-/Markdown-/Diff-Pruefungen; kein lokaler Produkt-Build, weil Produktcode, Tests, APIs und Laufzeit unveraendert sind und die verpflichtende Linux-/Windows-CI als Delivery-Gate abgewartet wird. Der Nutzer hat Commit, Push und DeliveryMode `MergeAndSync` mit Admin-Bypass ausdruecklich autorisiert. *One visible session prepared the complete functional contract and extensible thirteen-target roadmap. The 6,570 net documentation, intake, governance, and automation lines correspond to 82.1 conservative or 52.6 Thorsten-solo days; these values describe blended repository delivery density, not stopwatch time. Product code and tests remain unchanged, while remote Linux and Windows CI stays mandatory before merge.* |
| 2026-09-03 | TinyPl0-Lieferstufe im PL/0-Intake aktualisiert / TinyPl0 delivery stage refreshed in the PL/0 intake | Arbeitsfenster: eine sichtbare Agentensitzung am 2026-09-03 auf Branch `codex/pl0-delivery-evidence-refresh`. Arbeitspakete: die ueberholte Noch-nicht-Aussage durch den stabilen Release `v0.4.1`, Quellcommit und erfolgreichen Build-/SBOM-/VEX-/Provenienz-/Attestierungs-/Publish-/Consumer-Lauf ersetzt; beide versionsgleichen NuGet.org-Pakete als Remote-Snapshots gebunden; TinyCalc-Preflight und internen Security-Vorgaenger weiterhin offen und blockierend gehalten; Intake-, Receipt-, Serien- und Review-Vorgaenger byteidentisch archiviert; aktiven Alt-Review supersediert; Renderer, Alignment und bilinguale PR-Beschreibung nachgezogen. Umfang vor diesem Statistik-Selbstnachweis: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `+1600 / -440 = 1160` Dokumentations-, Intake-, Governance- und Automationszeilen netto einschliesslich unveraenderbarer Archivevidenz. Konservative Referenz: `14.5` Arbeitstage, ca. `113.1` Stunden und `0.7` Monate bei 21.5 Arbeitstagen/Monat. Thorsten-Solo-Referenz: `9.3` Arbeitstage, ca. `72.4` Stunden und `0.4` Monate. Gegen einen sichtbaren Aktivtag sind `14.5x` und `9.3x` blended repository speedup beziehungsweise Lieferdichte, keine Stoppuhrmessung. Validierung: Live-Release-/Workflow-/NuGet-Abgleich, Authoring- und Serienvalidatoren in PowerShell und Bash, explizit ausstehender Review, Alignment, Hash-/Archiv-Lineage, JSON, UTF-8, Secret-Scan, Markdown und `git diff --check`. Beide Homogenitaetsvarianten bestanden 28 von 29 Pruefungen und meldeten ausschliesslich den erwarteten Statistik-Profil-Drift: Der Renderer darf bei schmutzigem Arbeitsbaum nicht schreiben, waehrend Commit und Stash nicht autorisiert sind. NIST SSDF und CWE Top 25 bleiben anwendbar; SBOM/VEX/SLSA sind gebundene Liefernachweise, waehrend ASVS, Zero Trust und Produkt-AI-SBOM begruendet `N/A` bleiben. Kein `dotnet build`, `dotnet test`, Restore, Paketupgrade oder DocFX-Neubau, weil Produktcode, Tests, APIs, Abhaengigkeiten, Laufzeit und DocFX-Inhalte unveraendert sind. Keine Commit-, Push-, PR-, Merge- oder Bypass-Berechtigung. *One visible session corrected the delivery snapshot, bound release and public-package evidence, preserved the open TinyCalc preflight and blocked lifecycle, and archived all superseded governance evidence. The 1,160 net documentation and governance lines correspond to 14.5 conservative or 9.3 Thorsten-solo days; these values describe blended delivery density, not stopwatch time. Both homogeneity variants have only the expected statistics drift because the clean-tree renderer cannot write without commit authority. No product or remote delivery action is authorised.* |
| 2026-09-04 | TinyCalc-Delivery-Serie nach PL/0-Liefernachweis erneut geprueft / TinyCalc delivery series re-reviewed after PL/0 delivery evidence | Arbeitsfenster: eine sichtbare Agentensitzung am 2026-09-04 auf Branch `codex/tinycalc-delivery-intake-review`. Der vollständige schema-1.1-Serienreview bindet 13 aktuelle Zielhashes, vier Wurzeln, neun Hard Gates und die Supersession-Lineage. Der TinyPl0-Release `v0.4.1`, Quellcommit, erfolgreiche SBOM-/VEX-/Provenienz-/Publish-/Consumer-Jobs und beide versionsgleichen NuGet.org-Pakete wurden live bestätigt. Die externe Lieferstufe ist erfüllt; TinyCalc-Pin, Locked Restore, Driftklassifikation, Contract-Tests und der interne Secure-Development-Vorgänger bleiben offen, sodass PL/0 weiterhin korrekt `Blocked` ist. Review-Ergebnis: `Ready`, keine Findings, akzeptierten Risiken oder offenen Fragen. Umfang vor diesem Statistik-Selbstnachweis: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `+438 / -10 = 428` Dokumentations-/Governance- und Automationszeilen netto. Konservative Referenz: `5.4` Arbeitstage, ca. `41.7` Stunden und `0.2` Monate; Thorsten-Solo-Referenz: `3.4` Arbeitstage, ca. `26.7` Stunden und `0.2` Monate. Gegen einen sichtbaren Aktivtag sind `5.4x` und `3.4x` blended repository speedup beziehungsweise Lieferdichte, keine Stoppuhrmessung. Validierung: Schema-2.0-Konfiguration, Request-Bindung, Zielhashes, DAG, Serienmanifest/-Receipt, Review-Ergebnis und Gesamt-Alignment jeweils in PowerShell und Bash sowie Live-Release-/NuGet-Abgleich, JSON, UTF-8, Secret-Scan und `git diff --check`. Kein Produkt-Build, Restore, Paketupgrade oder DocFX-Neubau. Der Nutzer hat anschließend Commit, Push und DeliveryMode `MergeAndSync` mit Admin-Bypass ausdrücklich autorisiert; technische Gates bleiben verbindlich. *One visible session re-reviewed all thirteen targets after the PL/0 evidence update. The external package delivery is verified, while every TinyCalc integration and predecessor gate remains open. The 428 net governance and automation lines correspond to 5.4 conservative or 3.4 Thorsten-solo days; these are blended delivery-density comparisons, not stopwatch measurements. The user subsequently authorised governed MergeAndSync delivery; technical gates remain mandatory.* |
| 2026-09-04 | Secure Development Assurance Governance v0.1.0 installiert / Secure Development Assurance Governance v0.1.0 installed | Arbeitsfenster: eine sichtbare Agentensitzung am 2026-09-04 auf Branch `codex/secure-development-assurance-pilot`. Das unveraenderliche Release-ZIP wurde mit SHA-256 `d9effc395e590d1ffe832d059f8681501da1d1b6e7d44d79a3e61929bc5229c1` bestaetigt und als dreizehntes Preset installiert. `security-governance` v0.6.2 bleibt Prioritaet 10; das neue Assurance-Preset v0.1.0 verwendet Prioritaet 15 und erzeugt ausschliesslich den portablen Evidence-Vertrag sowie Status-/Review-Oberflaechen. Umfang vor diesem Statistik-Selbstnachweis: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `+3327 / -0 = 3327` Dokumentations-, Governance-, Validator- und Testzeilen netto. Konservative Referenz: `41.6` Arbeitstage, ca. `324.4` Stunden und `1.9` Monate; Thorsten-Solo-Referenz: `26.6` Arbeitstage, ca. `207.6` Stunden und `1.2` Monate. Gegen einen sichtbaren Aktivtag sind `41.6x` und `26.6x` blended repository speedup beziehungsweise Lieferdichte, keine Stoppuhrmessung. Validierung: exakte 13-Preset-Matrix unter Bash und PowerShell, `preset list/info/resolve`, `specify check`, Vertrags- und Shell-Paritaetstests, Read-only-Hashnachweis, LF/CRLF/BOM-Fixtures, temporaere Disable-/Enable-/Remove-/12er-/Reinstall-Komposition, Documentation Impact, JSON, Secret-Scan und `git diff --check`. Produktcode, Tests, API und Laufzeit bleiben unveraendert; die Installation startet keinen Spec-Kit-Lauf. *One visible session verified and installed the immutable v0.1.0 release as the thirteenth preset. The 3,327 net governance, validator, test, and documentation lines correspond to 41.6 conservative or 26.6 Thorsten-solo workdays; these are blended delivery-density comparisons, not stopwatch measurements. Product behavior remains unchanged and the two field-test runs start only after this installation is delivered.* |
| 2026-09-05 | Assurance-Preset v0.1.1 korrigiert installiert / Corrected assurance preset v0.1.1 installed | Arbeitsfenster: eine sichtbare Sitzung am 2026-09-05 auf dem bestehenden Branch `codex/secure-development-assurance-pilot`. Arbeitspakete: hashgeprueftes unveraenderliches v0.1.1-Archiv, korrigierte Validatorpfade und rohe Snapshots, acht erzeugte Agentenflaechen, aktuelle Dokumentationsauswirkung und formale Bypass-Grenze. Umfang vor diesem Statistik-Selbstnachweis: `0` Produktcode- und `0` Produkttest-Zeilen; uebernommener Paketdelta und Dokumentation `+785 / -101 = 684` Nettozeilen, davon `343` Preset-Testzeilen, `17` Validatorzeilen und `324` Dokumentations-/Governance-/CI-Zeilen. Wiederverwendung, keine 684 neu entwickelten Produktzeilen. Konservative Referenz 80 Zeilen/Tag: `8.6` Arbeitstage, `66.7` Stunden; Thorsten-Solo 125: `5.5` Arbeitstage, `42.7` Stunden bei 7.8 Stunden/Tag. Gegen einen sichtbaren Aktivtag: `8.6x`/`5.5x` blended repository speedup, keine Stoppuhrmessung. Native Paket-CI auf drei Plattformen bestanden; lokale exakte 13er-Matrix, Maintenance-Regressionssuite (52 Tests, 3 bedingte Skips), Preset-Vertraege und Dokumentationsvalidator geprueft. Produkt-API, Laufzeit und DocFX bleiben unveraendert; kein Feature-Lauf gestartet. / Verified archive reuse and generated-surface correction; volume describes imported governance and evidence, not new product code. Native package gates pass; current TinyCalc delivery and the two substantive field tests remain separate. |
| 2026-09-05 | Assurance-Preset v0.1.2 mit strikten Evidence-Grenzen installiert / Assurance preset v0.1.2 installed with strict evidence boundaries | Arbeitsfenster: dieselbe sichtbare Sitzung am 2026-09-05 auf Branch `codex/secure-development-assurance-pilot`. Arbeitspakete: unveraendertes veroeffentlichtes v0.1.2-Archiv mit SHA-256 `4eb30804bb3c329681e0b7d44187c8daeb3e9e4f250bb6003d5b746c0ad0b656`, strikte skalare und nichtleere `acceptedRisks[].id`, genau eine JSON-Wurzel, Bash-/PowerShell-Paritaet, unabhaengige Kandidatenpruefung sowie aktualisierte Feldtest-Evidence. Umfang vor diesem Statistik-Selbstnachweis: `0` Produktcode- und `0` Produkttest-Zeilen; uebernommener Preset- und Dokumentationsdelta `+225 / -26 = 199` Nettozeilen, davon `98` Preset-Testzeilen, `17` Validatorzeilen und `84` Dokumentations-/Governance-Zeilen. Wiederverwendung, keine 199 neu entwickelten Produktzeilen. Konservative Referenz 80 Zeilen/Tag: `2.5` Arbeitstage und ca. `19.4` Stunden; Thorsten-Solo 125: `1.6` Arbeitstage und ca. `12.4` Stunden bei 7.8 Stunden/Tag. Gegen einen sichtbaren Aktivtag: `2.5x`/`1.6x` blended repository speedup, keine Stoppuhrmessung. Paket- und Source-Merge wurden providerseitig geprueft; native CI auf Linux, macOS und Windows, exakte 13er-Matrix, vollstaendige Preset-Vertraege, alle acht installierten Oberflaechen, Documentation Impact, JSON, Secret-Scan und `git diff --check` bestanden. NIST SSDF und CWE Top 25 gelten; ASVS, Zero Trust und Produkt-AI-SBOM sind fuer diese lokale Governance-Installation begruendet `N/A`. Produkt-API, Laufzeit und DocFX bleiben unveraendert; kein Feature-Lauf gestartet. / The immutable v0.1.2 archive closes accepted-risk ID and multiple-JSON-root bypasses consistently in both shells. The 199 net imported governance, validator, test, and documentation lines correspond to 2.5 conservative or 1.6 Thorsten-solo days; this is blended delivery density, not stopwatch time. Product behavior is unchanged, and both substantive field-test features remain separate. |
| 2026-09-05 | Feature 004 RL-SE-Selbstpruefung geliefert / Feature 004 RL-SE self-assessment delivered | Arbeitsfenster: 2026-09-05 18:45 bis 20:55 Uhr (`Europe/Berlin`), ein sichtbarer Aktivtag. Arbeitspakete: vollstaendige 157-ID-Matrix, Baseline-3.2.0-Korrektur unter ausdruecklicher enger Autoritaet, beide Validatoren samt vollstaendiger JSON-Schema-Pruefung und robuster plattformuebergreifender Negativ-Fixture, vier Assurance-Gates, einmaliger unabhaengiger Review, DE-first/EN-second-Bericht, 42 Human-only- und 62 Follow-up-Grenzen, Dependency-/Produktregression, CI-, PR-, Documentation-Impact- und Evidence-Index. Umfang vor dem Statistik-Selbstnachweis: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `+6769 / -9 = 6760` Dokumentations-, Governance-, Evidence- und Validator-Tooling-Zeilen netto. Konservative Referenz: `84.5` Arbeitstage, `659.1` Stunden und `3.9` Monate; Thorsten-Solo: `54.1` Arbeitstage, `421.8` Stunden und `2.5` Monate. Gegen einen sichtbaren Aktivtag sind `84.5x` und `54.1x` blended repository speedup, keine Stoppuhrmessung. Bestanden: 157/157, Schema-Negativtest auch unter CI-Fehlersemantik, Assurance Ready, Review Ready, Build 0/0, 82/82 Tests, `SMOKE_OK`, 0 bekannte anfaellige Pakete, Linux-/Windows-CI und unabhaengiger Exact-Head-Review. PR `#68` wurde nach ausschliesslich formalem Admin-Bypass als Provider-Merge `aa647ec39ff7b1013f19a551d9d34ca919069474` verifiziert und lokal per Fast-Forward synchronisiert. *The 6,760 net documentation, governance, evidence, and validator-tooling lines provide the complete assessment without product or test-code changes. All material local and provider gates passed; the feature PR is merged and synchronized. Manual comparisons remain delivery-density estimates.* |
| 2026-09-05 | Feature 004 kausalen Closeout vorbereitet / Feature 004 causal closeout prepared | Arbeitsfenster: 2026-09-05 20:55 bis 21:25 Uhr (`Europe/Berlin`), ein sichtbarer Aktivtag. Arbeitspakete: akzeptierter Schema-2.0-PreMerge-Snapshot, kausaler PostMerge-Snapshot, branchgestempelter RL-SE-Intake, byteidentisches Serien- und Reviewarchiv, genau eine Manifest-/Receipt-/Order-Fortschreibung, deterministischer Governance-Renderer, read-only Serienstatus, aktualisierte Run-/Delivery-/Documentation-Impact-Evidenz und terminale getrackte Proof-Grenze. Umfang vor dem Statistik-Selbstnachweis: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `1265` Dokumentations-, Governance- und Evidence-Zeilen netto; Statistikdateien und Versionsmetadaten sind ausgeschlossen. Konservative Referenz: `15.8` Arbeitstage, `123.3` Stunden und `0.7` Monate bei 21.5 Arbeitstagen/Monat; Thorsten-Solo: `10.1` Arbeitstage, `78.9` Stunden und `0.5` Monate bei 7.8 Stunden/Tag. Gegen einen sichtbaren Aktivtag sind `15.8x` und `10.1x` blended repository speedup beziehungsweise Lieferdichte, keine Stoppuhrmessung. RL-SE ist `Completed`; GSDB ist nur als naechster `Eligible`-Kandidat ausgewiesen und wurde nicht gestartet. Der fuer das Vorgaengermanifest gueltige Review ist supersediert archiviert; ein aktueller Serienreview wird nicht erfunden. Nach dem einzigen Closeout-Commit folgen genau ein evidence-only PR sowie Provider-/Sync-Fakten ausschliesslich read-only in ignorierter Runtime-Evidenz. *The 1,265 net closeout lines causally bind PreMerge, PostMerge, the branch-stamped intake, series and superseded-review lineage, and the terminal tracked proof boundary. They correspond to 15.8 conservative or 10.1 Thorsten-solo days; the single evidence-only provider PR remains, and GSDB was not started.* |
| 2026-09-06 | Assurance-Profil v0.1.2 integriert / Assurance profile v0.1.2 integrated | Arbeitsfenster: eine sichtbare Agentensitzung am 2026-09-06; Branch `codex/assurance-preset-integration`. Nur freigegebene Repository-Integration, keine Produktcode- oder Produkttest-Aenderung. Wiederverwendetes Paket und Dokumentations-/Konfigurationsdelta vor Statistik-Selbstnachweis: +246 / -15 Zeilen; importiertes Paket ist keine neu entwickelte Produktlogik. Zwoelf bestehende Presets, alte Profile, projektgefuehrte Baseline und menschliche Entscheidungen bleiben unveraendert. Paketbindung, exakte 13er-Matrix, Byte-Erhalt, isolierte Vertrags-/Oberflaechentests und lesender Status sind im Integrationsnachweis dokumentiert; Lieferung folgt per fokussiertem PR mit CI und MergeAndSync. Keine Home-Verteilung oder fachlichen Reviews. Referenzen bleiben im unveraenderten Statistikprofil konfiguriert. / One visible session integrates only the approved repository profile. Imported package content is reuse, not new product logic. Product code/tests and the original twelve presets remain unchanged; see the integration record for tests and boundaries. |
| 2026-09-06 | Assurance v0.1.3 – genehmigte Korrekturadoption / approved patch adoption | Eine sichtbare Agentensitzung; Branch `codex/assurance-v013-adoption`. Oeffentliches unveraendertes Paket ersetzt ausschliesslich Assurance, zwoelf weitere Presets und bestehende Profile bleiben erhalten. Gestagter Paket-/Konfigurations-/Dokumentationsdelta: +533 / -40 Zeilen vor Statistik-Selbstnachweis; importierte Zeilen sind wiederverwendetes Paket, keine neu entwickelte Produktlogik. Keine Runtime-/API-Aenderung und keine neue fachliche Freigabe. Technische Bindungen und vorgeschriebene Build-Metadaten werden nur soweit erforderlich mitgefuehrt. Nachweise: `docs/maintenance/assurance-v013-adoption.md`. Lieferung ueber CI, Review und MergeAndSync; kein Home-Sync. / One visible session adopts the immutable public patch, preserving twelve presets and profiles. Reused package volume is not new product logic. No runtime/API or human-approval change; only required technical bindings and build metadata follow. See adoption evidence; CI/review gate MergeAndSync. |
| 2026-09-08 | Secure Development Assurance v0.1.3 – TinyCalc-Feldtest abgeschlossen / TinyCalc field test completed | Eine sichtbare Agentensitzung auf Branch `codex/assurance-v013-field-test-closeout`. Der projektbezogene Feldtest korrigiert die von v0.1.3 fail-closed erkannte Bindungsabweichung zwischen Verzeichnis und voller Kontext-ID, vereinheitlicht die technische Wiedervorlage auf `2027-09-08`, dokumentiert C5 und CRA fuer den aktuellen nichtkommerziellen Ausbildungs-/Beispielscope als `N/A` und empfiehlt fuer das Preset in TinyCalc genau `ReleaseAccepted`. Pilotfreigabe, Projektabnahme und allgemeine Freigabe bleiben `Open`; keine Produkt-, API-, Runtime- oder Abhaengigkeitsaenderung. Umfang vor Statistik-Selbstnachweis: `+445 / -241 = 686` Brutto-Textaenderungen in Dokumentation, Evidence und zwei nur pfadangepassten Projektvalidatoren sowie dem zugehoerigen CI-Aufruf; `0` Produktions- und Produkttestcode-Zeilen. Konservative Referenz: `8.6` Arbeitstage bzw. ca. `66.9` Stunden; Thorsten-Solo-Referenz: `5.5` Arbeitstage bzw. ca. `42.8` Stunden. Nachweise: unveraendertes v0.1.3-ZIP, exakte 13er-Matrix, Status und vier Reviews in Bash/PowerShell, rohe Read-only-Hashes, Negativ-/LF-/CRLF-/BOM-Paritaet, acht Agentenflaechen, temporaere 13/12-Komposition, RL-SE 157/157, GSDB, Documentation Impact, Secret-Scan und Provider-CI als Liefergate. / One visible session closes the TinyCalc v0.1.3 field test. The preset correctly exposed and now validates an exact context binding. The 686 gross documentation/evidence changes correspond to 8.6 conservative or 5.5 Thorsten-solo days as a repository delivery-density estimate, not stopwatch time. The recommendation is preset-only; human approvals remain open. |
| 2026-09-12 | GSDB-Neubewertung / GSDB reassessment | Branch codex/gsdb-findings-reevaluation; sichtbares Arbeitsfenster: eine Review-Sitzung am 12.09.2026. Produktion 0, Tests 0; Dokumentation/Evidence +516/-219, netto 297 Zeilen ohne Statistik. Alle 13 Findings konkretisiert, CRA-Entscheidung anerkannt und Vertragsintegration als RV-01 beschrieben; keine Statusfreigabe. Referenzen 80/125 Zeilen je Arbeitstag: 3.71/2.38 Tage netto; keine Stoppuhrmessung. GSDB, Assurance, Documentation Impact und 17 lokale Links bestanden. / One visible review session; production 0, tests 0, documentation/evidence +516/-219, net 297 lines excluding statistics. All 13 findings refined, existing CRA decision acknowledged, RV-01 contract follow-up defined; no approval. Manual references 80/125 lines per workday yield 3.71/2.38 days, not stopwatch time. Validators and 17 local links passed. |

| 2026-09-13 | Intake-Lifecycle-Preset-Rollout / Intake lifecycle preset rollout | Vorhandene Authoring-/Review-/Sequencing-Presets auf 0.3.2/0.2.2/0.2.4 aktualisiert; optionale Profile und Dokumentation nachgefuehrt. Pruefnachweise in docs/maintenance/intake-lifecycle-fleet-rollout.json. / Update existing presets and profile references; preserve other presets and project extensions. |

| 2026-09-13 | Autorisierte Receipt-Erneuerung / Authorized receipt renewal | Zwei byte-identische Intake-Archive, zwei Receipt-Nachfolger, zwei Operationen und zwei Einzelreviews; kanonischer Generator-Backport auf Authoring 0.3.4. 15 Artefaktpruefungen und 36 Negativ-Fixtures bestanden; zwei bestehende Medium-Referenzbefunde bleiben vor Produktausfuehrung offen. Kein Produktcode geaendert. / Two receipt successors and scoped reviews preserve content; canonical compatibility backport, 15 artifact checks and 36 fixtures pass, two Medium business findings remain open. |
| 2026-09-13 | Intake-Referenz- und Lifecycle-Korrektur / Intake reference and lifecycle repair | Zwei IR001-Befunde behoben; vier Completed-Mitglieder bytegleich archiviert, vier Receipt-Nachfolger und eine neue Serie. Zwei Einzelreviews Ready; Gesamtserie mit drei neuen Medium-Lernendenbefunden NeedsRemediation. Lokale Alignment-/Renderer-Logik folgt dem kanonischen Manifest; 51 Regressionen sowie Bash-/PowerShell-Evidence. Kein Produktcode; 80/125 Zeilen je Tag als bestehende Referenzen, sichtbares Arbeitsfenster 2026-09-13; GeneratedUpdate der Statistik. / Two reference repairs, preserved archive lineage and truthful full-series review; helper regression coverage, unchanged product code. |
| 2026-09-13 | IR002-Lernendenklarheit aktualisiert / IR002 learner clarity updated | Eine sichtbare Agentensitzung auf Branch `codex/intake-ir002-learner-clarity`. Vorkenntnisse und acht Erstbegriffe wurden deutsch-englisch auf CEFR-B2-Niveau ergaenzt; Scope-, Kommentar-, Review- und Akzeptanzregeln liegen nun gleichwertig in beiden Sprachen vor. Intake- und Serienvorgaenger sowie der veraltete Gesamtreview sind byteidentisch archiviert; Reihenfolge, neun Hard Gates, vier Wurzeln, Lifecycle und LocalImplementation-Grenze bleiben unveraendert. Umfang vor Statistik-Selbstnachweis: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `+1237 / -522 = 715` Dokumentations-, Governance- und Evidence-Zeilen netto einschliesslich Archivevidenz. Konservative Referenz: `8.9` Arbeitstage, ca. `69.7` Stunden und `0.4` Monate; Thorsten-Solo-Referenz: `5.7` Arbeitstage, ca. `44.6` Stunden und `0.3` Monate. Gegen einen sichtbaren Aktivtag sind `8.9x` und `5.7x` blended repository speedup beziehungsweise Lieferdichte, keine Stoppuhrmessung. Authoring-, Serien- und Gesamt-Alignment-Validatoren bestanden in Bash und PowerShell; der Folge-Review bleibt absichtlich ausstehend. NIST SSDF, CWE Top 25 und WCAG 2.2 AA gelten; ASVS, SBOM/VEX/SLSA, Produkt-AI-SBOM und Zero Trust sind fuer diese reine Intake-Aktualisierung begruendet `N/A`. Kein Produkt-Build oder DocFX-Lauf, keine Remote-Aktion. *One visible session added bilingual CEFR-B2 prerequisites, first-use terms, and equivalent normative rules. The 715 net documentation and evidence lines correspond to 8.9 conservative or 5.7 Thorsten-solo days as delivery-density estimates; product code and runtime remain unchanged, while the successor review is intentionally pending.* |
| 2026-09-13 | Didaktisches Kommentar-Intake einzeln geprueft / Didactic comment intake reviewed individually | Dieselbe sichtbare Agentensitzung auf Branch `codex/intake-ir002-learner-clarity`. Der hashgebundene Single-Review pruefte ein Ziel und keine Worker. Ergebnis `NeedsRemediation`: Der Kern von `IR002` ist behoben, aber `API`, `Runtime`, `A11Y`, `CEFR B2` und `Spec Kit` benoetigen noch kurze deutsch-englische Erst-Erklaerungen; ein Medium-Befund, keine Critical-/High-/Low-Befunde, Risiken oder offenen Fragen. Umfang vor Statistik-Selbstnachweis: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `131` neue Dokumentations-/Review-Evidence-Zeilen. Konservative Referenz: `1.6` Arbeitstage, ca. `12.8` Stunden und `0.08` Monate; Thorsten-Solo-Referenz: `1.0` Arbeitstage, ca. `8.2` Stunden und `0.05` Monate. Gegen einen sichtbaren Aktivtag sind `1.6x` und `1.0x` blended repository speedup beziehungsweise Lieferdichte, keine Stoppuhrmessung. Review-Resultat bestand den Bash- und PowerShell-Validator; kein Feature, Build, DocFX-Lauf oder Remote-Vorgang wurde gestartet. *The hash-bound Single review covers one target and no workers. One Medium learner-clarity remainder keeps the outcome at NeedsRemediation; 131 evidence lines correspond to 1.6 conservative or 1.0 Thorsten-solo days as delivery-density estimates. No feature or remote action started.* |
| 2026-09-13 | IR002-Restbefund repariert und neu geprueft / IR002 residual finding repaired and re-reviewed | Dieselbe sichtbare Agentensitzung auf Branch `codex/intake-ir002-learner-clarity`. API, Runtime-Verhalten, A11Y, CEFR B2 und der minimale geregelte Spec-Kit-Ablauf wurden kurz und gleichwertig deutsch-englisch erklaert. Intake-, Receipt- und Serienvorgaenger sind byteidentisch archiviert; Scope, Nicht-Ziele, Reihenfolge, neun Hard Gates, vier Wurzeln, Lifecycle und `LocalImplementation` blieben unveraendert. Der vollstaendige neue Single-Re-Review supersediert Review `417516f8-a708-453b-8eda-3416bb42bd58` mit Ergebnis `Ready`: ein Ziel, keine Worker, Befunde, akzeptierten Risiken oder offenen Fragen. Umfang vor Statistik-Selbstnachweis: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `+861 / -55 = 806` Dokumentations-, Governance- und Evidence-Zeilen netto einschliesslich Archivevidenz. Konservative Referenz: `10.1` Arbeitstage, ca. `78.6` Stunden und `0.47` Monate; Thorsten-Solo-Referenz: `6.4` Arbeitstage, ca. `50.3` Stunden und `0.30` Monate. Gegen einen sichtbaren Aktivtag sind `10.1x` und `6.4x` blended repository speedup beziehungsweise Lieferdichte, keine Stoppuhrmessung. Authoring-, Serien-, Alignment- und Re-Review-Validatoren bestanden in Bash und PowerShell; kein Produkt-Build, DocFX-Lauf, Feature oder Remote-Vorgang. *The narrow residual repair adds five bilingual explanations and preserves every delivery boundary. The complete Single re-review is Ready with no findings; 806 net governance and evidence lines correspond to 10.1 conservative or 6.4 Thorsten-solo days as delivery-density estimates, including preserved archives.* |
| 2026-09-13 | TinyCalc-Gesamtserie nach IR002-Reparatur neu geprueft / TinyCalc full series re-reviewed after IR002 repair | Dieselbe sichtbare Agentensitzung auf Branch `codex/intake-ir002-learner-clarity`. Der vollstaendige hashgebundene Serienreview umfasst `13` Ziele, `4` Wurzeln, `9` verbindliche Hard Gates und keine Worker. `IR002` ist durch den erfolgreichen Single-Re-Review geschlossen; `IR003` und `IR004` bleiben als zwei mittlere Befunde zur Lernendenklarheit in den bereits vorhandenen Secure-Development- und Sandbox-Intakes offen. Ergebnis `NeedsRemediation`: keine Critical-, High- oder Low-Befunde, keine akzeptierten Risiken und keine offenen Fragen. Umfang vor Statistik-Selbstnachweis: `0` Produktionscode-Zeilen, `0` Testcode-Zeilen und `348` neue Review- und Evidence-Zeilen. Konservative Referenz: `4.4` Arbeitstage, ca. `33.9` Stunden und `0.20` Monate; Thorsten-Solo-Referenz: `2.8` Arbeitstage, ca. `21.7` Stunden und `0.13` Monate. Gegen einen sichtbaren Aktivtag sind `4.4x` und `2.8x` blended repository speedup beziehungsweise Lieferdichte, keine Stoppuhrmessung. Request und Resultat bestanden die Bash- und PowerShell-Validatoren; kein Feature, Build, DocFX-Lauf oder Remote-Vorgang wurde gestartet. *The complete hash-bound series review covers 13 targets, four roots, nine binding hard gates, and no workers. IR002 is closed while two Medium learner-clarity findings remain in the existing IR003 and IR004 intakes. The 348 new review-evidence lines correspond to 4.4 conservative or 2.8 Thorsten-solo days as delivery-density estimates.* |

| 2026-09-13 | Autorisierte Whitespace-Lieferkorrektur / Authorized whitespace delivery repair | Sechs Markdown-Zeilenumbrüche in drei noch uncommitteten Intake-Snapshots ersetzt; 21 Dokument-/Belegdateien kausal neu hashgebunden, Originalbytes verlustfrei mit SHA-256/Base64 gesichert. Frühere Bytegleichheitsangaben beziehen sich auf die gesicherten Originale, die lesbaren Archive sind normalisierte Kopien. Ein neuer vollständiger Einzelreview Ready; Serienstatus weiterhin NeedsRemediation mit IR003/IR004. 0 Produktionscode- und 0 Testcode-Änderungen; vorhandene Bash-/PowerShell-Validatoren bestanden. Sichtbares Arbeitsfenster 2026-09-13 auf codex/intake-ir002-learner-clarity; Referenzen 80/125 Zeilen je Arbeitstag, keine zusätzliche manuelle Aufwandsschätzung. UpdateRequired; Statistikblock generiert aus Git. / Six Markdown breaks normalized with lossless original evidence; a fresh Single review passes while unrelated series findings remain open. No product or test code changed; existing cross-shell validators passed. |
| 2026-09-13 | Mermaid und Abschlussberichte | Neue textbasierte Diagrammregel, Berichtsvorlage, Agent-Paritaet und versionierte Governance; kein Produktcode. / Text-first diagram and completion-report governance; no product code. Branch codex/mermaid-completion-governance-20260913; Phase Governance-Rollout; Git-Fenster 2026-09-13T23:02:13+02:00 bis 2026-09-13T23:15:33+02:00 (keine aktive Arbeitszeit). Messstand 13fb141a0dc4..e03909a7075a, ohne Ledger: 25 Dateien, +902/-29 Dokumentations-/Governance-/Evidence-Zeilen; Produktion 0, Produkt-Tests 0 (N/A: keine Produktlogik). Arbeitspakete: Regel, Profile/Agenten/Bootstrap, Berichtsvorlage, Quellenbindung, Lieferung. Validierung: lokale Paritaet/Erhalt, Mermaid-Rendernachweis, Staged-Gate bestanden; finale CI und Merge/Sync siehe PR https://github.com/hindermath/TinyCalc/pull/83. Referenzen 80/125 Zeilen pro Tag: 11.28/7.22 rechnerische Tage, keine Aufwandmessung. / Declared Git-window and net documentation/evidence diff; no product code or tests; gate evidence in PR; reference days are not measured effort. |

| 2026-09-14 | Statistik-Pilotinstallation / Statistics pilot installation | Branch codex/project-statistics-installation; eine sichtbare Sitzung. v0.1.0 lokal im 14er-Profil installiert, 26 importierte Paketdateien und 15 generierte Command-Dateien; 0 geaenderte C#-Produkt-/Produkttestdateien. Bestehende 13 Presets erhalten, Bash-/PowerShell-CheckOnly, Resolve und Lifecycle-Fixtures bestanden. Keine Messung oder Feldtest-Abnahme. UpdateRequired; bestehendes Statistik-Rendering folgt dem Inhaltscommit, Referenzen 80/125 unveraendert, keine neue Aufwandsschaetzung. Nachweis: docs/maintenance/project-statistics-installation-v010.md. / Local installation verified; imported package is not new product logic. Measurements, human review and remote delivery remain pending. |

| 2026-09-15 | Statistik-Pilot: GSDB-Nachprüfung / Statistics pilot GSDB follow-up | Branch codex/project-statistics-installation; gezielt genehmigte technische Nachprüfung in einer sichtbaren Sitzung. Quelleninventar 88, Presets 14; Standardbasis 8 unverändert. 157 Kontrollzeilen, 16 externe Pflichten und 13 Findings erhalten. GSDB002 als roter Ausgangsbefund; Quellen-/Schema-/Zuordnungsprüfung und PowerShell-Fixtures einschließlich fünf neuer Negativfälle grün, finaler plattformübergreifender Nachweis in PR #85. Keine Produktcode-, API-, Risiko- oder Freigabeänderung; Dokumentation, Schema und Validator/Testlogik geändert. Referenzen 80/125 unverändert; keine neue Aufwandsschätzung oder Pilotmessung. UpdateRequired; bestehender Profil-2-Block wird nach dem Inhaltscommit generiert. / Authorized bounded review preserves all control dispositions and adds only the optional preset mapping; no security effectiveness or acceptance inferred. Exact-head PR evidence governs delivery. |

| 2026-09-18 | Statistik-Feldtest TinyCalc / TinyCalc statistics field test | Separater UTC-Pilot fuer Project Statistics Governance v0.1.0: eigene Konfiguration, native Linux-/Windows-CI und Quellen-/Encoding-/Read-only-Pruefung. Bestehende Profil-2-Statistik und Referenzen 80/125 bleiben erhalten; keine Produktcode-, Runtime-, API- oder Buildversionsaenderung. Sichtbares Arbeitsfenster: eine Agentensitzung; keine Arbeitszeit- oder KI-Produktivitaetsmessung. UpdateRequired fuer Pilotdokumentation/CI, separate GeneratedUpdate fuer Statistik. Technische Ergebnisse und Freigabegrenzen im [Pilotbericht](project-statistics-pilot/README.md). / Separate reproducible field test, without product changes or inferred human acceptance; exact Git-bound volume is rendered below. |

| 2026-09-28 | Authoring v0.3.5 / Authoring v0.3.5 | Veröffentlichtes Paket ersetzt den Drei-Dateien-Backport; 13 übrige Presets erhalten, Quellenbindung und installierte Regression geprüft. Keine Produkt-/API-/Buildversionsänderung. Bestehende Methodiken und Referenzen 80/125 unverändert. / Published package replaces the three-file backport; other presets preserved; no product change. [Nachweis / Evidence](maintenance/intake-authoring-v035.md). |

| 2026-09-28 | GSDB-Nachprüfung Authoring v0.3.5 / GSDB follow-up | Genehmigte technische Nachprüfung: zwei Quellenbindungen und exakte Version aktualisiert, vier Negativfälle ergänzt; Kontroll-, Risiko- und Freigabedispositionen erhalten. Keine Produktänderung. / Authorized technical follow-up preserves dispositions and adds four negative cases. [Nachweis / Evidence](security/gsdb-intensive-review/authoring-v035-follow-up-2026-09-28.md). |

| 2026-10-03 | Koordinierter Governance-Pilot / Coordinated governance pilot | Fuenf veroeffentlichte Presets und Wartungsdateien integriert; technische Baseline-/GSDB-/RL-SE-Quellenbindung aktualisiert, Statusachsen/Findings/menschliche Freigaben erhalten. Restore, Release-Build, 82 xUnit-Tests und TUI-Smoke bestanden. Keine Produkt-API-/Featureimplementierung; Buildzaehler vor Build/Test erhoeht. Bestehende Statistiken werden ohne Methodikaenderung reproduzierbar erneuert; keine Produktivitaetsmessung. / Bounded source-binding refresh and product regression, no feature implementation or new human approval. [Evidence](maintenance/coordinated-governance-oct03.md). |

| 2026-10-03 | Portabler Paritaetstest / Portable parity test | PurePosixPath korrigiert den Windows-Separatorvergleich im manifestgebundenen OpenCode-Test; ungueltige Pfade blockieren weiterhin. UpdateRequired fuer Nachweis, GeneratedUpdate fuer bestehende Statistik; kein Produkt-/Evidence-Delta. / Host-independent manifest parsing, unchanged safety gates and existing statistics methodology. |

| 2026-10-04 | Vollstaendiger Serien-Intake-Review / Full series intake review | main; lokales Evidence-Fenster 10/03/2026 23:07:10..2026-10-03T23:11:53Z UTC, keine Messung der gesamten Arbeitsdauer. 13 Ziele mit 2951 Bestandszeilen inhaltlich geprueft; 0 Produkt-/0 Testzeilen geaendert; 206 Berichtzeilen neu, 30 alte Berichtzeilen unveraendert archiviert; JSON-Request/-Ergebnis und Auditkopien sind Governance-Evidence, keine neue Produktimplementierung. NeedsRemediation: 6 Medium, keine Risikoannahme; README-Drift zweier Receipts bleibt offen. Vorhandenes Profil 2 und ASCII-Trends ueber die read-only Renderer-Vorschau aktualisiert; 80/125 Zeilen pro Arbeitstag bleiben manuelle Referenzen, keine Review-Speedup-/Stoppuhrbehauptung. / Evidence-only review and explicit supersession; targets and receipts unchanged, no delivery actions. [Archivierter Bericht / Archived report](../requirements/intakes/series-archive/tinycalc-delivery/20261004-language-repair/intake-review-report.md). |

| 2026-10-04 | Genehmigte Intake-Sprach-/Quellenreparatur / Approved intake language/source repair | codex/intake-language-repair-oct04; sichtbares Evidence-Fenster beginnt 2026-10-03T23:56:45Z UTC, unterbrochene Arbeit ohne Stoppuhr-/Dauerbehauptung. 0 Produkt-/0 Testzeilen; 1015 additive Vertrags-/Lesehilfezeilen in acht Intakes, vollstaendiger neuer Serienbericht und PR-Dokumentation; byteidentische Archive und JSON-Lineage sind Governance-Evidence, keine neue Produktimplementierung. Alle sechs Medium-Befunde behoben; neuer 13-Ziel-Review Ready. Beide Validatorpfade, ganze Ausrichtung, Scope-/Archiv-/DAG-Proof und 10 Legacy-/26 Linked-Negativfaelle bestanden. Lieferauftrag MergeAndSync, Admin nur formal; kuenftige Feature-Prompts unveraendert LocalImplementation. Profil 2/ASCII-Trends reproduzierbar erneuert; manuelle Referenzen 80/125 Zeilen je Arbeitstag, 21.5 Tage je Monat und 7.8 Stunden je Tag bleiben unveraendert. / Bounded bilingual maintenance and provenance renewal, no feature start or measured review speedup. [Bericht / Report](../requirements/intakes/series/tinycalc-delivery/intake-review-report.md). |

| 2026-10-04 | Intake-Review-Follow-up / Intake review follow-up | codex/intake-language-repair-oct04; 0 Produkt-/0 Testzeilen. Ergaenzender Archiv-Wegweiser und Bericht-/PR-Verweise machen die historischen Snapshots trotz umgezogener Original-Links erreichbar; hashgebundene Archivbytes bleiben erhalten. Alle lokalen Ziele und unveraenderlichen Git-Ziele des Wegweisers geprueft. Fachliches Provider-Review ohne blockierende Vertragsbefunde; technische Nachweise bleiben eigene Gates. Bestehende 80/125-Zeilen-, 21.5-Tage/Monat- und 7.8-Stunden/Tag-Basen unveraendert; kein neuer Feature-Lauf. / Readable historical navigation, no archive rewriting or feature implementation; no measured speedup. |
| 2026-10-04 | Stabile Assurance-Veröffentlichung / Stable Assurance publication | codex/assurance-v013-stable-adoption; Dokumentationsübernahme der zentralen v0.1.3-Abnahme, unveränderte Paketbytes und 14er-Matrix. 0 Produkt-/0 Testzeilen, keine neue Produktfreigabe oder Implementierung; vorhandene Statistik-Konfigurationen und Referenzen bleiben erhalten. / Documentation-only adoption; retain packages, decisions and statistics methodology, no measured productivity claim. [Nachweis / Evidence](maintenance/assurance-v013-stable-publication.md). |

| 2026-10-05 | Authoring v0.3.7: technische GSDB-Nachpruefung / Technical GSDB recheck | UpdateRequired: stabiler Patch mit Tag-/Commit-/ZIP-Bindung und unveraenderten anderen Presets; fuenf geaenderte GSDB-Quellen technisch neu gebunden, 157 Kontrollzeilen/16 externe Pflichten/13 Findings und Summen unveraendert. Alte v0.3.6-Presetversion/-Hash blockieren weiterhin. Keine neue Produkt-, Risiko- oder Releasefreigabe. Bestehende Statistik wird nach Quellencommit reproduzierbar gerendert; Methodik unveraendert. / Bounded integration and technical evidence refresh, no human-state promotion or measured productivity claim. [Evidence](maintenance/intake-authoring-v037.md). |
| 2026-10-06 | macOS-15 CI runner migration | CI-Matrizen und gemeinsame Guidance auf macOS 15 umgestellt; Linux-/Windows-Auswahl erhalten, Required-Check-Migration und exakte PR-CI als Liefergates. / Migrated CI labels and guidance; preserved other platforms and required exact-head CI proof. |
| 2026-10-06 | PL/0 macOS-15-Governance-Aktualisierung / PL/0 macOS-15 governance refresh | Branch `codex/pl0-macos15-governance-refresh`; sichtbares Evidence-Fenster beginnt 2026-10-06T12:44:56Z UTC, keine Stoppuhr- oder Gesamtdauerbehauptung. Vor dem Statistik-Selbstnachweis: `0` Produktionscode-, `0` Produkttest- und `+2062 / -587 = 1475` netto Dokumentations-, Governance- und Evidence-Zeilen einschließlich byteidentischer Archive. Arbeitspakete: CI-/Plattformgrenze in AC-009, elf geordnete Intake-Quellen, Intake-/Serien-Lineage, Review-Supersession, PR-Text und Validierung; TinyPl0-Stufe 1, TinyCalc-Preflight, 17 Anforderungen, 12 Abnahmekriterien, Rang 8 und `Blocked` unverändert. Konservative Referenz: `18.4` Arbeitstage, ca. `143.8` Stunden und `0.86` Monate; Thorsten-Solo-Referenz: `11.8` Arbeitstage, ca. `92.0` Stunden und `0.55` Monate. Gegen einen sichtbaren Aktivtag sind `18.4x` und `11.8x` blended repository speedup beziehungsweise Lieferdichte, keine Aufwandmessung. Profil-2-Vorschau: reproduzierbar ausführbar, `DRY_RUN` mit erwarteter Drift; der Schreibmodus bleibt bis zur separat autorisierten sauberen Commit-Grenze gesperrt. Kein Produktlauf, DocFX oder Remote-Vorgang. / Bounded CI-evidence and provenance refresh with byte-identical archives and an intentionally pending independent review. Product/runtime scope is unchanged; reference days and factors are delivery-density comparisons, not measured effort. |
| 2026-10-06 | PR-Review-Follow-up zur PL/0-Governance / PL/0 governance PR review follow-up | Branch `codex/pl0-macos15-governance-refresh`; dieselbe sichtbare Agentensitzung, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und vor diesem Statistik-Selbstnachweis `+71 / -5 = 66` netto Dokumentations-/Governancezeilen. Arbeitspakete: `sourceRevision` der Review-Supersession auf den tatsächlich geprüften Commit korrigiert, einen bilingualen Archiv-Wegweiser für alle 13 unveränderlichen historischen Ziele ergänzt und die PR-Grenzen an die nachträglich autorisierte Governance-Lieferung angepasst. Konservative Referenz: `0.8` Arbeitstage bzw. ca. `6.4` Stunden; Thorsten-Solo-Referenz: `0.5` Arbeitstage bzw. ca. `4.1` Stunden. Die Faktoren gegen denselben sichtbaren Aktivtag beschreiben nur blended repository delivery density. Intake-/Serienstatus, Produkt, Tests, API, Pakete, Laufzeit und unabhängiger Review bleiben unverändert. / Corrected review provenance and restored valid archive navigation without rewriting bound snapshots or changing product and lifecycle scope. |
| 2026-10-06 | Unabhängiger Serienreview nach macOS-15-Update / Independent series review after macOS-15 update | Branch `codex/pl0-macos15-intake-review`; eine sichtbare Agentensitzung, keine Stoppuhrmessung. Vor diesem Statistik-Selbstnachweis: `0` Produktionscode-, `0` Produkttest- und `434` neue Review-/Governancezeilen. Vollständiger schema-1.1-Review aller 13 Ziele, vier Wurzeln und neun Hard Gates; zwölf unveränderte Zielhashes neu bewertet und das geänderte PL/0-Intake vollständig auf CI-Grenze, Liefergate und Autorität geprüft. Live-Nachweise: TinyCalc PR 99, TinyPl0 `v0.4.1`, Quellcommit, Release-Lauf und beide öffentlichen NuGet-Pakete. Ergebnis `Ready`, keine Befunde, Risiken oder offenen Fragen; genau ein `Eligible`-Kandidat, PL/0 weiter Rang 8 und `Blocked`. Konservative Referenz: `5.4` Arbeitstage, ca. `42.3` Stunden und `0.25` Monate; Thorsten-Solo-Referenz: `3.5` Arbeitstage, ca. `27.1` Stunden und `0.16` Monate. Gegen einen sichtbaren Aktivtag sind `5.4x` und `3.5x` blended repository speedup beziehungsweise Lieferdichte, keine Aufwandmessung. NIST SSDF, CWE Top 25, anwendbares WCAG 2.2 AA und Supply-Chain-Nachweise geprüft; ASVS, Zero Trust und Produkt-AI-SBOM begründet `N/A`. Kein Feature-, Produkt-, Paket-, DocFX- oder Remote-Lauf. / Complete independent Ready review with live delivery recheck; ordering evidence grants no implementation or delivery authority. |

| 2026-10-07 | Feature 006 spezifiziert und lokal committed / Feature 006 specified and committed locally | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster sind Specify und Commit in dieser Agentensitzung, keine Stoppuhrmessung. `0` Produktionscode- und `0` Produkttestzeilen; `305` neue Spezifikations-/Checklistenzeilen vor diesem Statistik-Selbstnachweis. Vollständige 17 Vertragsfamilien, 17 FR und sechs AC/SC, vier Nutzungsszenarien, Quellen-/Konfliktregel, Impact-Matrix, versionsneutraler Preflight und DE/EN-Governance-Evidenzgrenzen. Regulatorische Anwendbarkeit bleibt Open bis zum Plan-Gate. Feature-Zeiger auf 006 gesetzt; Version, AssemblyVersion und FileVersion commitkonform auf `1.6.1.30` angeglichen, Build-Zähler unverändert. Konservative Referenz 80 Zeilen/Tag: `3.8` Tage, `29.7` Stunden, `0.18` Monate; Thorsten-Solo 125 Zeilen/Tag: `2.4` Tage, `19.0` Stunden, `0.11` Monate bei 7.8 Stunden/Tag und 21.5 Arbeitstagen/Monat. Die Referenzen sind Lieferdichte, keine gemessene Review- oder Entwicklungszeit. Quellen-/Review-Bindung in Bash/PowerShell, Familien-/ID-/Aliasprüfung, UTF-8/LF, Secret- und exakter Staging-Kandidatencheck. Lokaler Commit enthält auch den vorherigen Serienreview; kein Produktlauf, Push oder PR. / Complete bilingual specification and checklist with unchanged product/test code, preserved review evidence and aligned version metadata; statistics rendered at the clean commit boundary. Manual references describe delivery density, not measured development time. |

| 2026-10-07 | Feature 006 geklärt / Feature 006 clarified | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster: Clarify-Frage, Nutzerantwort A und lokaler Commit in dieser Sitzung, keine Stoppuhrmessung. `0` Produktionscode- und `0` Produkttestzeilen; vor Statistik-/Versionspflege `+20 / -6 = 14` netto Spezifikations-/Checklisten-Zeilen. FR-003 und SC-001 verlangen automatisierte Tests für alle automatisierbaren Funktionswege; menschliche Nachweise sind ergänzend. Eine Frage beantwortet, 17 FR und sechs SC erhalten; regulatorische Einzelentscheidungen mit bestehendem datiertem Nachweis abgeglichen, verbleibender Follow-up im Plan-Gate. UTF-8/LF, Klärungs-/ID-Anzahlen, Secret-, Diff- und exakte Staging-Prüfung bestanden. Versionsfelder commitkonform angeglichen; kein Build/Test-Lauf, Push oder PR. Statistikprofil 2 an sauberer Commit-Grenze gerendert; Referenzen 80/125 Zeilen je Arbeitstag, 7.8 Stunden/Tag und 21.5 Tage/Monat unverändert, keine neue Zeit- oder Beschleunigungsbehauptung. / One accepted clarification makes automation mandatory for automatable paths and preserves supplementary human assessment. Existing regulatory screening remains distinct from pending follow-up. Fourteen net specification/checklist lines, no product/test code changes; existing statistical baselines retained without measured productivity claims. |

| 2026-10-07 | Feature 006 technisch geplant / Feature 006 technically planned | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster: ein Plan-Aufruf mit lokaler Quellenrecherche, Design und Validierung am 2026-10-07, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und `440` neue Planungs-/Design-/Checklisten-Zeilen vor diesem Statistik-Selbstnachweis. Arbeitspakete: vollständiger 17-Familien-Vertrag, interne TUI-Sitzungsgrenze, Editor-/Dialogautomation, macOS-PTY, Daten-/Evidenzmodell, read-only Driftvalidator, native CI-/Pushfilter- und Scriptparität sowie Security-/A11Y-/Dokumentationsgates. 17 FR und sechs AC/SC erhalten; Human-only-Plan-Gate Open, Produkt-Lockquellen fehlen als späterer Preflight-Blocker. PowerShell/Bash-Prerequisites, aktuelle Serienreview-/Manifestbindung, UTF-8/LF, Links, Vollständigkeit, Gitleaks und Diffprüfung bestanden. Keine Implementierung, Builds/Tests, Versionserhöhung, Tasks, Commit-/Remoteaktion oder Folgefeature. Referenzen: 80 Zeilen/Tag = `5.5` Tage, `42.9` Stunden, `0.26` Monate; 125 Zeilen/Tag = `3.5` Tage, `27.5` Stunden, `0.16` Monate bei 7.8 Stunden/Tag und 21.5 Tagen/Monat; keine gemessene Produktivität. Generierter Profil-2-Git-Block samt ASCII-Trends bleibt bis zur separat genehmigten sauberen Commit-Grenze historisch gebunden; dann Vorschau, Render und CheckOnly. / Six planning artifacts preserve full scope without product changes. Human approval remains Open and execution-time pin/lock proof is required. Reference estimates are not measured effort; generated statistics refresh remains pending an authorised clean Git boundary. |

| 2026-10-07 | Feature 006 Anforderungscheckliste mit Durchführungshinweisen / Feature 006 requirements checklist with procedure notes | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster ein Checklist-Aufruf am 2026-10-07, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und `144` neue Dokumentationszeilen vor diesem Statistik-Selbstnachweis. Neue `checklists/requirements-review.md`: 36 offene Anforderungsqualitätsfragen, je ein DE/EN-Durchführungshinweis und Quellenbezug; vollständiger Funktions-, Abnahme-, Security-/A11Y-, Pin-/Impact- und Governance-Scope. Dokumentenreview statt Produkt-Testplan; bestehende Checklisten und Planungsartefakte unverändert. Bash-Prerequisites, 36 sequenzielle IDs, 36 bilinguale Hinweise, 100 Prozent Quellenbezug, UTF-8/LF, Links, Gitleaks und Diffprüfung bestanden; keine Review-Ergebnisse vorweggenommen. Human-only-/Preflight-Gates bleiben offen. Referenzen 80 Zeilen/Tag: `1.8` Tage, `14.0` Stunden, `0.08` Monate; 125 Zeilen/Tag: `1.2` Tage, `9.0` Stunden, `0.05` Monate bei 7.8 Stunden/Tag und 21.5 Tagen/Monat; keine gemessene Beschleunigung. Keine Implementierung, Builds/Tests, Commit-/Remoteaktion oder Folgephase. Generierter Statistikblock samt Trends bleibt bis zur separat genehmigten sauberen Commit-Grenze gebunden. / Generated 36 requirements-quality questions with bilingual document-review guidance, without executing acceptance checks or changing earlier artifacts. Reference estimates are not measured productivity; generated Git statistics remain pending authorised clean-boundary refresh. |

| 2026-10-07 | Feature 006 Durchführungshinweise abgearbeitet / Feature 006 procedure notes reviewed | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster ein vollständiger Dokumentenreview mit direkten Korrekturen am 2026-10-07, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und `144` netto zusätzliche Dokumentationszeilen gegenüber dem vor diesem Review erfassten Arbeitsbaum, vor Statistik-Selbstnachweis. Neun Feature-Dateien angepasst: Spec, Plan, Datenmodell, Contracts, Research, Quickstart und drei Checklisten. 36 Durchführungshinweise abgearbeitet: 33 Anforderungsqualitäts-Pass, drei Open für Slash-/ASCII-Vorrang, zusätzliche/widersprüchliche gebündelte Hilfeangebote und fehlende Formelsemantik. Direkte Präzisierungen: vollständiger Tupel-Nenner, dauerhafte PR-/Push-Automation einschließlich NoFunctionalImpact, Dialog-/Fehlerinvarianten, finale Commitgleichheit ohne Evidence-only-Ausnahme sowie reviewte Infrastrukturfristen. Historische Autorenbewertungen erhalten und durch aktuellen Stand ergänzt. 17 FR, sechs AC/SC und Intake-Hash unverändert; Human-only-/Pin-/Produktgates nicht als erfüllt ausgegeben. UTF-8/LF, Markdown-Links, 36 Ergebniszuordnungen, 36 bilinguale Hinweise, PowerShell-/Bash-Serienreviewbindung, Gitleaks, Scope- und Diffprüfung bestanden. Referenzen 80/125 Zeilen/Tag: `1.8`/`1.2` Tage, `14.0`/`9.0` Stunden, `0.08`/`0.05` Monate bei 7.8 Stunden/Tag und 21.5 Tagen/Monat; keine gemessene Beschleunigung. Keine Produkt-/Intake-/API-/Paket-/Versionsänderung, kein Build/Test, Commit/Push/PR oder Folgefeature. Generierter Profil-2-Block bleibt bis genehmigter sauberer Commit-Grenze unverändert. / Reviewed every procedure note and corrected requirement/design wording directly, preserving three unresolved source decisions and all execution/approval boundaries. Statistics compare document volume only, not measured effort or acceptance. |

| 2026-10-07 | Feature 006 Slash-Kontext geklärt / Feature 006 slash context clarified | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster Nutzerantwort A und lokale Dokumentintegration in dieser Klärungssitzung, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und `19` netto zusätzliche Feature-Dokumentationszeilen vor Statistik-Selbstnachweis. RQ-001/CHK023 entschieden: Raster `/` öffnet Palette, offener Editor `/` Eingabetext, andere druckbare ASCII-Zeichen starten Rasterbearbeitung. Spec-Klärungsprotokoll, Baseline-Kontext, Plan, Datenmodell, Contracts, Research, Quickstart und Checklisten synchronisiert; 34 Anforderungsqualitäts-Pass, zwei Open, Produkt-/Quellenangleichung und Human-only-Gate nicht vorweggenommen. 17 FR/sechs SC sowie Intake/Serie, Produkt, Tests und Versionen unverändert. Gitleaks, Scope- und Diffprüfung bestanden. Referenzen 80/125 Zeilen je Arbeitstag bleiben Modellannahmen; keine neue Beschleunigungsbehauptung. Kein Build/Test, Intake-Update, Commit/Push/PR oder Folgefeature. Generierter Statistikblock bleibt an bisherige saubere Commit-Grenze gebunden. / User answer A resolves the slash ambiguity by context and updates feature documents only; remaining source and approval gates stay Open. |

| 2026-10-07 | Feature 006 historische Hilfeangebote geklärt / Feature 006 historical help offers clarified | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster zweite Nutzerantwort A mit lokaler Dokumentintegration in dieser Klärungssitzung, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und `21` netto zusätzliche Feature-Dokumentationszeilen vor Statistik-Selbstnachweis. RQ-002/CHK003 entschieden: historische Funktionen und Tasten erhalten, Raster/Editor/Befehlsauswahl kontextabhängig getrennt; Ctrl-G zusätzlicher Raster-Rechtsalias und Editor-Löschung rechts, Raster-`/` Neuzeichnen plus Palette. Baseline-Discovery innerhalb bestehender Familien, keine Deprecation oder Scancode-Emulation. Spec, Design und Checklisten integriert; 35 Anforderungsqualitäts-Pass, ein Open für RQ-003. 17 FR/sechs SC erhalten; Intake/Serie, Produktcode, Tests, Pakete und Versionen unverändert. UTF-8/LF, eindeutiger Klärungseintrag, Secret-, Scope- und Diffprüfung bestanden. Statistikreferenzen 80/125 Zeilen je Arbeitstag unverändert; keine neue Produktivitätsbehauptung. Keine Produktprüfung, menschliche Freigabe, Intake-Mutation, Commit-/Remoteaktion oder Folgefeature. Generierter Statistikblock wartet weiterhin auf genehmigte saubere Commit-Grenze. / The second answer A preserves historical offers by context and updates feature documents only; formula semantics and execution/approval gates remain pending. |

| 2026-10-07 | Feature 006 FACT-Grenzen geklärt / Feature 006 FACT bounds clarified | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster dritte Nutzerantwort A und lokale Dokumentintegration dieser Klärungssitzung, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und `30` netto zusätzliche Feature-Dokumentationszeilen vor Statistik-Selbstnachweis. FACT nur für ganze Argumente 0 bis 33, Null ergibt 1; Bruchteile, negative und größere Argumente Fehler ohne Truncation. Spec, Plan, Forschung, Daten-/Vertragsdesign, Quickstart und Checklisten angepasst; aktuelle Truncation als Implementierungsdrift dokumentiert. 35 Anforderungsqualitäts-Pass, ein Open für verbleibende RQ-003-Formelsemantik. 17 FR/sechs SC erhalten; Intake/Serie, Produktcode, Tests, Pakete und Versionen unverändert. UTF-8/LF, eindeutiger Klärungseintrag, Secret-, Scope- und Diffprüfung bestanden. Statistikreferenzen 80/125 Zeilen je Arbeitstag unverändert; keine neue Produktivitätsbehauptung. Keine Produktprüfung, menschliche Freigabe, Intake-Mutation, Commit-/Remoteaktion oder Folgefeature. Generierter Statistikblock wartet auf genehmigte saubere Commit-Grenze. / The third answer A clarifies strict FACT bounds in feature documents only; remaining formula semantics, product proof and approval remain pending. |

| 2026-10-07 | Feature 006 Operatorbindung geklärt / Feature 006 operator binding clarified | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster vierte Nutzerantwort A und lokale Dokumentintegration dieser Klärungssitzung, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und `38` netto zusätzliche Feature-Dokumentationszeilen vor Statistik-Selbstnachweis. Potenzketten rechtsassoziativ, Potenz vor unären Vorzeichen, Klammern zuerst; sieben konkrete Operator-Orakel und spätere test-first Parserkorrektur dokumentiert. Spec, Plan, Forschung, Daten-/Vertragsdesign, Quickstart und Checklisten integriert; bestehende Vertrags-ID-Familie `OP-*` erhalten. 35 Anforderungsqualitäts-Pass, ein Open für verbleibende numerische Definitions-/Ergebnisgrenzen in RQ-003. 17 FR/sechs SC erhalten; Intake/Serie, Produktcode, Tests, Pakete und Versionen unverändert. UTF-8/LF, eindeutiger Klärungseintrag, Secret-, Scope- und Diffprüfung bestanden. Statistikreferenzen 80/125 Zeilen je Arbeitstag unverändert; keine neue Produktivitätsbehauptung. Keine Produktprüfung, menschliche Freigabe, Intake-Mutation, Commit-/Remoteaktion oder Folgefeature. Generierter Statistikblock wartet auf genehmigte saubere Commit-Grenze. / The fourth answer A clarifies operator binding in feature documents only; numeric boundaries, product proof and approval remain pending. |

| 2026-10-07 | Feature 006 numerische Fehlerpolitik geklärt / Feature 006 numeric error policy clarified | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster fünfte Nutzerantwort A und lokale Dokumentintegration dieser Anforderungsnachprüfung, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und `40` netto zusätzliche Feature-Dokumentationszeilen vor Statistik-Selbstnachweis. Endliche reelle Ergebnisse; Definitionsfehler, Überläufe und NaN/Unendlich als verständliche Fehler statt erfolgreicher numerischer Zellwerte. Vier Fehlerorakel und spätere test-first Prüfung dokumentiert. Spec, Plan, Forschung, Daten-/Vertragsdesign, Quickstart und Checklisten integriert; ursprünglicher Clarify-Lauf und fünf Fragen der Nachprüfung getrennt dokumentiert. 35 Anforderungsqualitäts-Pass, ein Open für Quellenbindung verbleibender Winkel-/Logarithmus-/ROUND-Detailorakel in RQ-003; Fragenlimit erreicht, keine Annahmen als Norm übernommen. 17 FR/sechs SC erhalten; Intake/Serie, Produktcode, Tests, Pakete und Versionen unverändert. UTF-8/LF, eindeutige Klärung, Secret-, Scope- und Diffprüfung bestanden. Statistikreferenzen 80/125 Zeilen je Arbeitstag unverändert; keine neue Produktivitätsbehauptung. Keine Produktprüfung, menschliche Freigabe, Intake-Mutation, Commit-/Remoteaktion oder Folgefeature. Generierter Statistikblock wartet auf genehmigte saubere Commit-Grenze. / The fifth answer A documents numeric error policy; five follow-up questions are answered, while detailed source bindings, product proof and human clearance remain pending. |

| 2026-10-08 | Feature 006 Winkeleinheit geklärt / Feature 006 angle unit clarified | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster erste Nutzerantwort A des gesonderten Detailklärungs-Laufs und lokale Dokumentintegration, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und `40` netto zusätzliche Feature-Dokumentationszeilen vor Statistik-Selbstnachweis. SIN/COS-Eingabe und ARCTAN-Ausgabe in Bogenmaß; fünf mathematische Orakel ohne neues π-Syntaxangebot, mit vor Ausführung reviewten Toleranzen. Spec, Plan, Forschung, Daten-/Vertragsdesign, Quickstart und Checklisten integriert. 35 Anforderungsqualitäts-Pass, ein Open für LN/LOG-Basis und ROUND-Oberpräzision in RQ-003; menschliche Planfreigabe und Produktnachweise ausstehend. 17 FR/sechs SC erhalten; Intake/Serie, Produktcode, Tests, Pakete und Versionen unverändert. UTF-8/LF, eindeutige Klärung, Secret-, Scope- und Diffprüfung bestanden. Statistikreferenzen 80/125 Zeilen je Arbeitstag unverändert; keine neue Produktivitätsbehauptung. Keine Produktprüfung, Intake-Mutation, Commit-/Remoteaktion oder Folgefeature. Generierter Statistikblock wartet auf genehmigte saubere Commit-Grenze. / The first answer A of the new clarification run binds radian units in feature documents only; logarithm bases, ROUND precision and approval remain pending. |

| 2026-10-08 | Feature 006 Logarithmusbasen geklärt / Feature 006 logarithm bases clarified | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster zweite Nutzerantwort A des Detailklärungs-Laufs und lokale Dokumentintegration, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und `38` netto zusätzliche Feature-Dokumentationszeilen vor Statistik-Selbstnachweis. LN zur Basis e, LOG zur Basis 10; vier Erfolgsorakel und Null-/Negativfehler gebunden. Spec, Plan, Forschung, Daten-/Vertragsdesign, Quickstart und Checklisten integriert. 35 Anforderungsqualitäts-Pass, ein Open nur für ROUND-Oberpräzision in RQ-003; menschliche Planfreigabe und Produktnachweise ausstehend. 17 FR/sechs SC erhalten; Intake/Serie, Produktcode, Tests, Pakete und Versionen unverändert. UTF-8/LF, eindeutige Klärung, Secret-, Scope- und Diffprüfung bestanden. Statistikreferenzen 80/125 Zeilen je Arbeitstag unverändert; keine neue Produktivitätsbehauptung. Keine Produktprüfung, Intake-Mutation, Commit-/Remoteaktion oder Folgefeature. Generierter Statistikblock wartet auf genehmigte saubere Commit-Grenze. / The second answer A binds logarithm bases in feature documents only; ROUND precision and approval remain pending. |

| 2026-10-08 | Feature 006 ROUND geklärt und Quellenreview geschlossen / Feature 006 ROUND clarified and source review closed | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster dritte Nutzerantwort A des Detailklärungs-Laufs, Dokumentintegration und gezielte CHK022-Nachprüfung, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und `38` netto zusätzliche Feature-Dokumentationszeilen vor Statistik-Selbstnachweis. ROUND: nichtnegative Präzision abschneiden, danach 0 bis 15; größere Werte und negative Rohargumente verständliche Fehler, keine Begrenzung. Spec, Plan, Forschung, Daten-/Vertragsdesign, Quickstart und Checklisten integriert; RQ-001–RQ-003-Anforderungslücken geschlossen, Reviewhistorie erhalten. Aktuell 36 Anforderungsqualitäts-Pass, null Open; keine Produktabnahme oder unabhängige Freigabe. Menschliches Plan-Gate bleibt Open: qualifiziertes datiertes Rollen-/Scope-Review samt gebundener Owner-Bestätigung fehlt. Preflight-/Lock-/Security-/Plattformnachweise bleiben spätere Umsetzungsgates. 17 FR/sechs SC erhalten; Intake/Serie, Produktcode, Tests, Pakete und Versionen unverändert. UTF-8/LF, drei eindeutige Antworten dieser Sitzung, Secret-, Scope- und Diffprüfung bestanden. Statistikreferenzen 80/125 Zeilen je Arbeitstag unverändert; keine neue Produktivitätsbehauptung. Keine Builds/Produkttests, Intake-Mutation, Commit-/Remoteaktion oder Folgefeature. Generierter Statistikblock wartet auf genehmigte saubere Commit-Grenze. / Three detail answers resolve the source findings and all requirement-quality items pass; qualified human clearance and execution proof remain outstanding. |

| 2026-10-08 | Feature 006 private Scope-Entscheidung und Dokumenten-PR / Feature 006 personal scope decision and documentation PR | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster Owner-Korrekturauftrag vom 2026-10-08 sowie lokaler Dokumentenabschluss, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und `1122` netto Dokumentationszeilen gegenüber HEAD vor Statistik-Selbstnachweis (`1129` hinzugefügt, `7` entfernt; einschließlich bisher uncommittierter Plan-/Checklistenartefakte, ohne Ledger). Zusätzliche externe qualifizierte Rollen-/Scope-Review-Pflicht supersediert; privates persönliches Projekt ausdrücklich von öffentlicher GitHub-Sichtbarkeit getrennt. Historische regulatorische Einzelstatus und konkrete Änderungstrigger bleiben erhalten, keine pauschale Rechtsbefreiung. Alle 36 Anforderungsqualitäts-Punkte Pass; Owner-PR-Review und spätere Produkt-/Security-/Preflight-/Plattform-/A11Y-Nachweise separat. Spec, vollständiger Plan, Forschung, Daten-/Vertragsdesign, Quickstart, Checklisten, regulatorischer Projektnachweis und PR-Text geliefert; kein Produktcode oder Folgefeature. Versionsmetadaten gemäß Branchregel auf `1.6.5.30` für den fünften Commit angeglichen, Buildzähler unverändert. Bash-/PowerShell-Authoring-/Serien-/Review-/Alignment-Prüfungen, UTF-8/LF, Secret-/Scope-/Diffprüfung bestanden; bestehende Statistik zunächst Vorschau, Render nach sauberem Commit und abschließender CheckOnly. 80/125 Zeilen/Arbeitstag bleiben Referenzen ohne neue Produktivitätsbehauptung. Aktuelle Autorität: Commit, Push und PR zur Nutzerprüfung; kein Merge/Admin-Bypass oder Implementierungsstart. / Owner scope supersedes the extra external review barrier; deliver the validated documentation PR for owner review, preserving technical gates and public visibility without implementation or merge. |

| 2026-10-08 | Feature 006 Statistik-Render zur Dokumentenlieferung / Feature 006 statistics render for documentation delivery | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster sauberer Statistik-Vorschau/Render nach Quellen-Commit `9f217003d90a`, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttestzeilen; generierter Ledger vor Selbstnachweis `19` Zeilen hinzugefügt und `19` entfernt, netto `0`. Bestehendes Statistikprofil 2 mit Methodik v2 erhalten, 228041 Textzeilen und 92 Git-aktive Tage aus Quellenbindung; Vorschau DRY_RUN, Render UPDATED und CheckOnly CURRENT. Manuelle Historie und 80/125-Referenzen erhalten, keine neue Produktivitätsbehauptung. Finaler Versionsstand `1.6.6.30` gemäß sechstem Branch-Commit; Buildzähler unverändert. Lieferumfang ausschließlich Dokumente/Versionsmetadaten, Commit/Push/PR zur Owner-Prüfung; kein Merge oder Produktstart. / Clean preview, render and reproducibility check refresh the existing statistics without changing methodology or granting implementation/merge authority. |

| 2026-10-08 | Feature 006 Copilot-Synchronisierung und Metadaten / Feature 006 Copilot synchronisation and metadata | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster ausdrücklich genehmigter Fast-forward von `675e155` auf `0017c1a` sowie Metadatenkorrektur, keine Stoppuhrmessung. Importierte GSDB-Hash-/Frische-/Locator- und englische Governance-Korrekturen erhalten; vollständiger GSDB-Validator über PowerShell/Bash Pass. Authoring-/Serien-/Review-/Alignment-Prüfung über beide Varianten Pass; 17 FR/sechs SC unverändert, keine neue Scope-/Produktentscheidung. `0` Produktionscode-, `0` Produkttest- und `15` netto PR-Dokumentationszeilen vor Statistik-Selbstnachweis (`18` hinzugefügt, `3` entfernt). Versionsfelder im Quellen-Commit auf `1.6.8.30`, nach separat gerenderter Statistik final `1.6.9.30`; Buildzähler 30 unverändert. UTF-8/LF, Secret-, Scope-, Versions- und Diffprüfung; Statistik-Render erst nach sauberem Commit, mit Vorschau und CheckOnly. CI am importierten Remote-Head benötigt GitHub-Aktion; lokale Validator-Pass sind kein CI- oder Produktnachweis. Referenzen 80/125 Zeilen/Arbeitstag bleiben Modellwerte. Aktuelle Autorität Commit/Push/PR-Aktualisierung, kein Merge/Admin-Bypass/Produktlauf/Folgefeature. / Import the reviewed remote fixes by fast-forward, validate governance and refresh version/statistics metadata; update the existing PR without merging or starting implementation. |

| 2026-10-08 | Feature 006 Statistik nach Copilot-Follow-up / Feature 006 statistics after Copilot follow-up | Branch `006-tui-functional-contract`; sichtbares Arbeitsfenster sauberer Vorschau/Render nach Quellen-Commit `3c138b1915dc`, keine Stoppuhrmessung. `0` Produktionscode-/Produkttestzeilen; generierter Ledger vor Selbstnachweis `7` Zeilen hinzugefügt und `7` entfernt, netto `0`. Bestehendes Profil 2/Methodik v2 erhalten; Quellenbindung `3c138b1915dc`, 228056 Textzeilen und 92 Git-aktive Tage. Vorschau DRY_RUN, Render UPDATED, CheckOnly CURRENT; Referenzen 80/125 Zeilen/Tag unverändert, keine neue Produktivitätsbehauptung. Finale Assembly-Felder `1.6.9.30` für neunten Branch-Commit; kein Buildzähleranstieg. Kein Produktlauf, Merge, Admin-Bypass oder Folgefeature; aktualisierten PR weiterhin dem Owner-Review übergeben. / Refresh the existing statistics with clean preview/render/check, source binding and final branch version; retain owner review and no-merge boundaries. |

| 2026-10-08 | Feature 006 Aufgabenliste nach Owner-Planreview / Feature 006 task breakdown after owner plan review | Lokaler Branch `codex/tui-functional-contract-tasks`; Feature `006-tui-functional-contract`, freigegebene Planungsbasis `6693ee5`, PR #101 gemergt als `541d883`. Sichtbares Arbeitsfenster: ausdrücklich beauftragter Tasks-Aufruf und lokale Dokumentprüfung am 2026-10-08, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und `200` neue Aufgaben-Dokumentationszeilen vor Ledger-Selbstnachweis; 82 offene Aufgaben in sieben Phasen und vier Stories. Alle 17 Familien, 17 FR/sechs SC, additive IDs, echte Editor-/Dialogwege, Rot–Grün–Refactor, versionsneutraler Preflight, permanente Linux-/Windows-Regression, macOS-PTY/VoiceOver, Security/Architektur/A11Y/Dokumentation und frische Exact-head-Evidenz erhalten. Owner-Planreview erfolgt; keine erneute externe pauschale Rollenprüfung, keine Produktabnahme/Implementierungsautorität. PowerShell-/Bash-Prerequisites mit explizitem Featurekontext und Source-/Series-/Review-Alignment über PowerShell Pass; Aufgabenformat, Abdeckung, UTF-8/LF, Links, Secret- und Diffprüfung lokal prüfen. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 Stunden/Tag und 21.5 Tage/Monat bleiben Modellwerte ohne neue Beschleunigungsbehauptung. Bestehender Statistikrenderer im Vorschau-Modus DRY_RUN, Quellenrevision `3c138b1915dc`, Methodik 2; generierter Block bleibt unverändert bis separat genehmigter sauberer Commit-Grenze. Keine Produktläufe, Paket-/Lock-/Versionsänderungen, Intake-Mutation, Commit, Push, PR, Merge oder Folgefeature. / Create the complete future task breakdown after owner plan review, validate documents locally and preserve every contract and authority boundary; retain the historical generated statistics until an authorised clean render boundary. |

| 2026-10-08 | Feature 006 Analyze-Befunde C1/I1/U1 korrigiert / Feature 006 Analyze findings corrected | Branch `codex/tui-functional-contract-tasks`; sichtbares Arbeitsfenster autorisierter Dokumentkorrekturlauf am 2026-10-08, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und `17` netto Dokumentationszeilen vor Ledger-Selbstnachweis (`24` hinzugefügt, `7` entfernt in Spec/Plan/Tasks). C1: additive T014A für kompilierbare rote Producer-Tests vor T015, danach Grün/Refactor. I1: Owner-Planreview/Merge mit freigegebenem Head in aktuellen Statusfeldern, ältere Pending-Aussagen explizit historisch. U1: testseitiger Legacy-UI-Adapter mit begrenzter Reflection auf produktive View-Erzeugung, echte Eingabeinjektion und Infrastruktur-Gate vor T019/T020; keine direkten Fachaktionsaufrufe als UI-Ersatz. Formel-Rot bleibt bis T026–T030, Slice-Grün vor T032. 83 offene Tasks, bisherige IDs und 17 Familien/17 FR/sechs SC erhalten; keine Produktprüfung oder Implementierungsfreigabe. Aufgabenformat, Hash-/Umfangs-/UTF-8-/Link-/Secret-/Diffprüfung und bestehende Source-/Serienreview-Validatoren als lokale Dokumentprüfung; keine behauptete Produktabnahme. Referenzen 80/125 Zeilen/Tag, 7.8 h/Tag, 21.5 Tage/Monat bleiben Modellwerte. Generierter Statistikblock unverändert bis separat genehmigter sauberer Commit-Grenze. Keine Produkt-/Paket-/Lock-/Versions-/Intakeänderung, Builds/Tests, Commits, Pushes, PRs oder Folgefeatures. / Apply the authorised document-only remediation, preserve the complete baseline and stable task IDs, and keep implementation, acceptance and delivery boundaries separate. |

| 2026-10-08 | Feature 006 Tasks-Dokumentationslieferung / Feature 006 task documentation delivery | Branch `codex/tui-functional-contract-tasks`; sichtbares Arbeitsfenster autorisierter Commit-/Push-/MergeAndSync-Auftrag am 2026-10-08, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und `44` neue PR-Dokumentationszeilen vor Ledger-Selbstnachweis; vorherige Tasks-/Korrekturzeilen bleiben in ihren historischen Einträgen. Wiederholte read-only Analyze: C1/I1/U1 behoben, 83 eindeutige offene Tasks, 17 FR/sechs SC vollständig zugeordnet, 14 CR und 17 Familien erhalten, keine verbleibenden Befunde; keine Produktnachweise. Lokale Delivery-set-/Secret-/Governance-/Homogenitäts-/Diffprüfung und sauberer Statistik-Render vor Remote-Lieferung; technische PR-Checks und exakten Head vor Merge prüfen. 80/125 Zeilen/Tag, 7.8 h/Tag, 21.5 Tage/Monat bleiben Modellwerte. Admin-Bypass erteilt keine technische Ausnahme, Produktabnahme oder Implementierungsautorität. / Prepare the authorised documentation-only delivery with repeated analysis and exact-head validation; preserve historical scope, manual baselines and all execution boundaries. |

| 2026-10-08 | Feature 006 PR-102-Reviewkorrekturen / Feature 006 PR 102 review corrections | Branch `codex/tui-functional-contract-tasks`; sichtbares Review-Follow-up am 2026-10-08, keine Stoppuhrmessung. `0` Produktionscode- und `0` Produkttestzeilen; vier Dokumente betroffen, `2` netto Planzeilen, je eine Task-/PR-Textzeile ersetzt, vor Ledger-Selbstnachweis. Negative Producer-Fixtures verlangen konkrete fehlerhafte Kandidaten und explizite rote Ablehnungsassertions an isolierter zunächst permissiver Testnaht; fehlendes Bundle oder Ausnahme genügt nicht. PR-Text bindet bereits bestandene lokale Prüfungen mit Pflicht zur Wiederholung nach Folgecommit. 83 offene Tasks und vollständige Baseline bleiben erhalten; keine Produktimplementierung oder Abnahme. Erneute Dokument-/Staging-/Secret-/Statistikprüfung und technische Exact-head-PR-Prüfung vor Merge, 80/125 Zeilen/Tag und 7.8 h/Tag unverändert. / Correct producer negative-red semantics and align versioned validation status without changing product scope or acceptance authority. |

| 2026-10-10 | Feature 006 Implement: Preflight und Vertragsfundament / Preflight and contract foundation | Branch `006-tui-functional-contract`, Basis `ffc3d56`; sichtbares lokales Arbeitsfenster 2026-10-10 bis Checkpoint 15:06 Europe/Berlin, keine Stoppuhrmessung. Checkpoint vor dieser Ledger-Ergänzung und späterem Architekturpaket: `0` Produktionscode-, `355` Test-, `21228` Dokumentations-/Vertrags-, `147` Infrastruktur- und `612` generierte Lockzeilen netto, 39 betroffene Dateien. Der große Dokumentationsanteil besteht überwiegend aus strukturiertem generiertem JSON für 17 Familien/364 Pfade und ist keine entsprechende manuelle Schreibzeit. T001–T008: neue lokale Autorität, aktuelle Quellen-/Serien-/Receipt-Prüfung in PowerShell/Bash, vier genehmigte Locks ohne Paketdrift, Locked Restore, Online-CVE-/Lizenzaudit und dispositionierte Automationspflege. Foundation-Schema-/Digestprüfung bestanden; Producer erst 18 tatsächlich rote Tests, danach 24 grüne einschließlich C#/PowerShell-Digestparität und isolierter Bundle-Schemas. Kein Produktfix, keine native Linux-/Windows-, PTY-, VoiceOver- oder unabhängige Abnahme behauptet. Buildzähler 33–38 jeweils vor Build/Test erhöht. Statistikvorschau Exit 0/DRY_RUN, Methodik 2, Quelle `ea8d99052656`; generierter Git-Block bleibt gemäß LocalImplementation unverändert bis separat genehmigter sauberer Commit-Grenze. Basen 80/125 Zeilen/Arbeitstag, 7.8 h/Tag, 21.5 Tage/Monat bleiben Modellannahmen, keine neue Beschleunigungsbehauptung. Keine Commits, Pushes, PRs, Merges, Upgrades oder Folgefeatures. / Record the local preflight and foundation checkpoint, distinguish generated contract volume from manual effort, retain historical generated statistics and all unfulfilled acceptance boundaries. |

| 2026-10-10 | Feature 006 Implementierungs-Zwischenstand / Implementation checkpoint | Branch `006-tui-functional-contract`, Basis `ffc3d56`; sichtbares Arbeitsfenster 2026-10-10 bis 16:30 Europe/Berlin, keine Stoppuhrmessung. Vor dieser Ledger-/Lieferergänzung: 94 betroffene Dateien, netto `91` Produktionscode-, `1748` Test-, `21994` Dokumentations-/Vertrags-, `1036` Infrastruktur- und `616` generierte Lockzeilen. Session-Verschiebung ist keine entsprechende Neuentwicklung; großer JSON-Anteil ist keine manuelle Schreibzeit. 39/83 Tasks nachgewiesen; echte test-first Formel-/TUI-/Load-Korrekturen, 580 grüne Solution-Tests (Core 217/TUI 363), 28 semantische und acht Pfadsicherheitsfixtures sowie synthetische 1092-Tupel-Dateiprüfung mit identischer schreibfreier Preview. Native vollständige Vertragsläufe, PTY, menschliche VoiceOver-Abnahme, Coverage und finale unabhängige Gates offen. DocFX erfolgreich, 84 Warnungen; repräsentative ARIA-/Lynx-Textprüfung durchgeführt, fehlendes HTML-lang dokumentiert, kein WCAG-Pass. Commit/Push nun ausdrücklich genehmigt; Draft-Zwischenstand, kein Merge oder Featureabschluss. Statistikvorschau Exit 0/DRY_RUN, Methodik 2, Quelle `ea8d99052656`; historischen generierten Git-Block im schmutzigen Arbeitsbaum nicht überschrieben. Basen 80/125 Zeilen/Arbeitstag, 7.8 h/Tag, 21.5 Tage/Monat bleiben Referenzmodelle; keine neue Beschleunigungsbehauptung. / Save the partial implementation and real local proof without claiming platform or product acceptance; preserve historical generated statistics and distinguish generated volume from manual effort. |

| 2026-10-10 | Feature 006 Validator-/Policy-Fortsetzung / Validator and policy continuation | Branch `006-tui-functional-contract`, Basis `8115513`; sichtbares lokales Fortsetzungsfenster 2026-10-10 nach 16:30 Europe/Berlin, keine Stoppuhrmessung. Snapshot vor Ledger und abschließendem Statussatz: 24 betroffene Dateien, netto `0` Produktionscode-, `0` C#-Test-, `280` Testskript-, `305` Infrastruktur- und `1350` Dokumentations-/Vertragszeilen. Davon 1100 generierte Katalogzeilen; keine entsprechende manuelle Schreibzeit. Nun 50/83 Tasks nachgewiesen. Policy zunächst 44/50 rot, danach 51 grün; Katalog zunächst 12/15 rot, danach 15 grün. Öffentliche Bindungs-/Ausgabeschutzfälle, echte PowerShell-/Bash-/Cmdlet-/Help-/Preview-Parität und vollständige synthetische 1092-Tupel-Dateiprüfung grün, null Repository-Schreibzugriffe. Vier GSDB-Quellbindungen nach additivem Diff erneuert; GSDB001–010 grün, keine neue Human-/Security-Abnahme. C# unverändert, 580 vorher grüne Tests nicht pauschal wiederholt. T043/T049, vollständige neue-ID-/Rot-Bindung, CI-Producer, native Plattform-/PTY-/VoiceOver-/Coverage-/Review-Abnahme bleiben offen. Claude-Providerfehler auf Nutzerwunsch zurückgestellt, nicht als Pass gewertet. Statistikvorschau Exit 0/DRY_RUN, Methodik 2, Quelle `8115513d803b`; generierte Trends bleiben bis genehmigter sauberer Commit-Grenze historisch, kein Dirty-Guard-Bypass. Basen 80/125 Zeilen/Tag, 7.8 h/Tag, 21.5 Tage/Monat bleiben Modelle ohne neue Beschleunigungsbehauptung. Kein Commit/Push/Merge, keine Intake-/Serienmutation oder Folgefeatures in diesem Paket. / Record the local partial proof and generated volume honestly; preserve all outstanding acceptance gates and defer generated statistics to an authorised clean boundary. |

| 2026-10-10 | Feature 006 echte UI-Beleganbindung / Real UI proof binding | Branch `006-tui-functional-contract`, Basis `8115513`; sichtbares Testfenster 17:17–17:43 Europe/Berlin, Dokumentation anschließend, keine Arbeitszeitmessung. Kumulativer Arbeitsbaum-Snapshot gegen diese Basis vor Ledger-Ergänzung: netto `0` Produktionscode-, `508` C#-Test-, `472` Testskript-, `317` Infrastruktur- und `1495` Dokumentations-/Vertragszeilen, davon weiterhin 1100 generierte Katalogzeilen. Nicht zusätzlich zum vorherigen Arbeitsbaum-Snapshot zählen. Neuer Schwerpunkt: echte Assertions, atomare Teilbelege, typisierte vollständige Zustandszusammenführung, sichere eigene Ausgabepfade und TRX-/Klassen-/Zeit-/Hashbindung. Schreiber zuerst 6/9 rot, Producer zusätzlich 5/5 rot, danach 46 gezielte Producer-Tests grün; drei neue Semantikfälle rot, danach 31 grün. Build 71: 140 Pass einschließlich 124 UI-Pfaden; Build 72: 16 Ausgabeguards; Build 73: 111 Editorpfade, jeweils null Fail/Skip. Insgesamt 235 unterschiedliche Teilpfade und 333 serialisierte Assertions aus getrennten Zwischenläufen, keine finale Versions-/Plattformbindung. Fünf manipulierte Originalkopien korrekt verworfen; zusätzlicher Testklassen-Bypass rot/grün, Inputs/Repositorybytes unverändert. 50/83 Tasks bleiben vollständig nachgewiesen; vollständige Story-/Producer-/CI-/PTY-/Human-/Review-Gates offen, kein pauschaler 580-Test-Neulauf. Repository-Profil-2-Vorschau Exit 0/DRY_RUN, Quelle `8115513d803b`; generische Preset-Konfiguration nicht passend, keine Migration und kein Dirty-Guard-Bypass. Generierte Statistik bleibt bis sauberer autorisierter Grenze historisch. Basen 80/125 Zeilen/Tag, 7.8 h/Tag und 21.5 Tage/Monat unverändert, keine neue Beschleunigungsbehauptung. Kein Commit/Push/Merge oder Folgefeature. / Record real partial proof and cumulative volume without double-counting, measured-effort claims or replacing outstanding acceptance. |

| 2026-10-24 | Serienreview nach Quellen-Lineage / Series review after source lineage | Branch `main`, Basis `8820342`; beobachtbares Arbeitsfenster: beauftragter Intake-Review, Hashvergleich, Quellen-/Serienprüfung und Ergebnisdokumentation, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttest- und `442` Zeilen in den aktuellen Review-Ergebnisdateien vor Ledger-Selbstnachweis. Ergebnis `Ready` für 13 Intake-Dokumente, vier Wurzeln, neun harte Abhängigkeiten; null Befunde, Risiken und Fragen. Alle 13 Hashes stimmen mit dem archivierten unabhängigen Fachreview überein; dessen Semantikprüfung wird ausdrücklich weiterverwendet. Frische Quellenprüfung bestätigt fünf Receipt-Lineages und byteidentische Intake-Archive; heutiger Lauf ist kein neuer unabhängiger oder menschlicher Review. PowerShell-/Bash-Alignment einschließlich Authoring-, Serien- und Reviewvalidatoren bestehen mit Exit 0. UTF-8/LF, Secret-Scans und Diffprüfung bestanden. DocFX-HTML: Exit 0, 105 Warnungen; drei Seiten mit Snapshot/axe/lynx geprüft, null automatische Verstöße. Kontrast-/Textlinkbewertung unvollständig, zwei bestehende HTML-404-Links offen. Statistik-Check-only DRIFT und Homogenität Score 97/Exit 1 ausschließlich wegen Statistikdrift; Render bleibt bis genehmigter sauberer Commit-Grenze offen. Reihenfolge, Fortschrittsstatus und historische Abnahmen bleiben erhalten. Keine Feature-007-Implementierungsfreigabe. NIST SSDF/CWE Top 25 anwendbar; TDD/Coverage und Produkt-AI-SBOM mangels Produktänderung N/A, bei Code-/Runtimeänderung neu prüfen. Generierter Profil-2-Block bleibt der bestehende Commit-Nachweis; kein neuer Clean-Source-Render. Referenzen 80/125 Zeilen je Arbeitstag, 7.8 Stunden je Tag und 21.5 Tage je Monat unverändert, keine neue Beschleunigungsbehauptung. Kein Produkt-Build, Produkttest, Commit oder Push. / Review 13 unchanged targets using exact-hash prior independent semantic evidence and fresh provenance checks; Ready concerns document quality only. Preserve order, states and historical acceptance, with no product permission or fresh generated statistics claim. Both validator paths pass; HTML checks find no automatic axe violations but retain incomplete contrast/link assessments and two existing 404 links. Statistics/homogeneity remain open for clean-source rendering. |

| 2026-10-25 | Review-/Analyze-Lieferung und separater Statistikabschluss / Review and analysis delivery with separate statistics closure | Branch `codex/intake-review-statistics-oct25`, Ausgangsbasis `8820342`; Arbeitsfenster: genehmigter Review-Commit, sauberer Statistik-Render und PR-Lieferung, keine Stoppuhrmessung. `0` Produktionscode- und `0` Produkttestzeilen; 545 netto Dokumentationszeilen (561 hinzugefügt, 16 entfernt, einschließlich Ledger und PR-Text), generierte Statistik getrennt. Beide Alignment-Wege samt 13 Receipts/Serienreview Exit 0; UTF-8/LF, Secrets, Diff und exakter Staging-Kandidat bestanden. DocFX Exit 0 mit 105 Warnungen; vier Seiten Snapshot/axe/lynx, null automatische Verstöße. Unvollständige Kontrast-/Textlinkbewertungen und zwei bestehende HTML-404-Links bleiben offen. Der lesende Feature-007-Analyze bestätigt geplante Abdeckung von 27 Anforderungskennungen und acht Abnahmen durch 60 offene Aufgaben, null neue Befunde; kein Produkt-Pass. Aktueller Serienreview Ready für 13 unveränderte Intakes, vier Wurzeln, neun Abhängigkeiten; alte unabhängige Fachprüfung nur bei identischem Zielhash weiterverwendet. Erst Quellen/Ledger/PR-Text committen, dann Profil 2 an sauberer Quellenbasis Vorschau → Render → Check, Statistik separat committen. Privatdatei ausgeschlossen; kein Produktbuild/-test/-restore, Paket-/Versions-/Lastenheft-/Serienstatuswechsel. NIST SSDF/CWE Top 25 gelten; TDD/Coverage mangels Codeänderung N/A mit Trigger Codeänderung. Referenzen 80/125 Zeilen/Tag, 7.8 Stunden/Tag und 21.5 Tage/Monat bleiben Modelle ohne neue Beschleunigungsbehauptung. MergeAndSync/Admin-Bypass nach grünen technischen Gates ausdrücklich genehmigt; Claude ausgenommen, kein behaupteter Pass. / Deliver document review and planned coverage only; preserve historical native/HTML proof limits and perform generated statistics at a separate clean source boundary. Product scope and execution remain unchanged. |
| 2026-11-03 | Model Routing Governance 0.2.1 | UpdateRequired: hashgebundenes Release, ein Preset aktualisiert, andere 13 erhalten; vollständige Resolver-Ressourcen und Root-/Preset-Parität geprüft. Keine Modellaufrufe oder Profilmigration. / Hash-bound release, one preset updated, other 13 preserved; complete runtime closure and root/preset parity verified. No inference or profile migration. [Evidence](maintenance/model-routing-v021-installation.md). |
| 2026-11-03 | Model Routing Governance 0.2.3 | UpdateRequired: hashgebundenes Release mit strukturiertem Harness-Rückkanal und kanonischem Adapterpfad, ein Preset aktualisiert, andere 13 erhalten; vollständige Resolver-Ressourcen und Root-/Preset-Parität geprüft. Keine Modellaufrufe oder Profilmigration. / Hash-bound release with structured harness result transport and canonical adapter path, one preset updated, other 13 preserved; complete runtime closure and root/preset parity verified. No inference or profile migration. [Evidence](maintenance/model-routing-v023-installation.md). |
| 2026-11-05 | Model Routing 0.2.6 und Autonomous Run 0.4.10 | N/A | N/A | N/A | UpdateRequired: zwei hashgebundene Presets installiert, andere zwölf erhalten; Matrix, Payloads und lokale Verträge grün. Keine Modellaufrufe oder Profilmigration. / Two hash-bound presets installed, other twelve preserved; matrix, payload and local contracts passed. No model calls or profile migration. [Evidence](maintenance/model-routing-v026-installation.md). |

| 2026-11-30 | Receipt-Lineage-Reparatur und Feature-007-Nachprüfung / Receipt lineage repair and Feature 007 recheck | Branch `codex/feature007-receipt-lineage-repair`, Basis `d9ab83c`; sichtbares Arbeitsfenster genehmigter lokaler Reparaturlauf mit Quellenbewertung, Kandidaten-/Negativprüfungen, getrenntem Serienreview und Analyze, keine Stoppuhrmessung. `0` Produktionscode-, `0` Produkttestzeilen; Zwischensnapshot vor diesem Ledger und abschließender Prüfmetadata: netto `20088` Dokumentations-/Evidenzzeilen, davon `8272` bytekopierte Archivzeilen in 42 Dateien; große JSON-/Snapshotanteile sind generierte Audit-Evidence, keine entsprechende manuelle Neuschöpfung. 13 Receipts erneuert, Intake-IDs und alle Zielbytes erhalten; sechs Quellenbindungen bewertet/erneuert, übrige Quellen erhalten. 68 Prüfungen: bekannte Altfehler, gültige Kandidaten und acht Negativfälle jeweils in PowerShell/Bash; beide Alignment- und Reviewwege Exit 0. Serienreview Ready nur für Dokumentenqualität, kein neuer unabhängiger/humaner Review. Analyze-Lücken SDK/Runtime und bedingte Risiko-Evidence minimal korrigiert; anschließend 28 Anforderungskennungen, acht Abnahmen, 60 offene Tasks vollständig geplant, null offene Befunde. 55 Checklistenpunkte Dokumentenqualität, keine Produktabnahme. NIST SSDF/CWE Top 25 anwendbar; Produkt-TDD/Coverage N/A mit Trigger Codeänderung, Governance-Tests ausgeführt. Lokaler DocFX-Manifestaufruf ohne Tool-Restore nicht verfügbar; vorhandenes versionsgleiches DocFX 2.81.0 mit temporärem Major-Roll-forward erzeugt HTML unter unveränderter Konfiguration, kein Installieren/Restore. HTML-/A11Y-Endergebnisse im Reparaturbericht. Generierter Profil-2-Block bleibt historisch: Check-only DRIFT, Render bis genehmigter sauberer Commit-Grenze offen. Referenzen 80/125 Zeilen/Tag, 7.8 Stunden/Tag und 21.5 Tage/Monat unverändert, keine neue Beschleunigungsbehauptung. Kein Produkt-Build/-Test/Restore, Commit, Push, PR oder Folgefeature; Privatdatei ausgeschlossen. / Local governance repair and complete planned coverage only; generated audit/archive volume is not manual authored effort. Preserve product scope/history, retain actual HTML limits and defer generated statistics without a dirty-guard bypass. |

| 2026-11-30 | Receipt-Reparatur liefern und Statistik getrennt erneuern / Deliver receipt repair and refresh statistics separately | Folgeauftrag: geprüfte Reparaturquellen committen, pushen und einen fokussierten PR eröffnen; danach kanonisches Profil 2 am sauberen Quellencommit vorschauen, rendern, validieren und separat committen/pushen. Kein Merge oder Produktlauf. Frühere Drift- und HTML-Nachweisgrenzen bleiben historische Ergebnisse. Produkt-/Testcode 0/0; keine Paket-/Runtime-/Versionsänderung auf dem codex-Wartungsbranch. Private sheet.mcalc.json bleibt ausgeschlossen. SSDF/CWE betreffen Evidenzintegrität; Produkt-TDD/Coverage N/A mit Wiedervorlage bei Codeänderung. DE/EN B2, textorientierte HTML-Prüfung mit offenen manuellen A11Y-Grenzen; keine allgemeine AA-Zusage. Referenzmodelle 80/125 Zeilen je Arbeitstag bleiben Modelle, keine Zeitmessung. / Authorized source commit, push and PR, then preview/render/check canonical Profile 2 from the clean source commit and deliver statistics separately. No merge, implementation, product build/test/restore or private-sheet change. Preserve historical evidence and distinguish automated checks from incomplete manual accessibility proof. |

| 2026-11-30 | TinyCmdr im Familienkonzept ergänzen / Add TinyCmdr to the family concept | Genehmigte Dokumentationsänderung: vier eigenständige TUI-Apps, TinyCmdr mit zwei Verzeichnisfenstern und sechs grundlegenden Operationen; Orientierung an Norton Commander/Midnight Commander, bewusst kleiner Lernumfang. Konzept und bestehendes Issue #108 DE/EN auf CEFR B2 synchronisieren, Kommentare erhalten. Terminal.Gui und anwendbare WCAG 2.2 AA bleiben Zielbasis; native Nachweisgrenzen aus #107 gelten auch für TinyCmdr. NIST SSDF/CWE Top 25: Dokumentationsintegrität; Produkt-TDD/Coverage N/A ohne Produktcode mit Wiedervorlage bei Codeänderung. Produkt-/Testcode 0/0, keine Implementierung, Lastenheft-/Serienänderung, API-/Paketänderung, Build/Restore, Commit, Push oder PR-Anpassung. Generierter Profil-2-Block bleibt bytegleich; keine neue Statistikberechnung oder Zeit-/Speedup-Behauptung. / Extend only the non-normative concept, existing issue and authored ledger. Preserve current delivery order, issue discussion, generated statistics and private sheet. Check bilingual scope, links, UTF-8/LF, secrets and diff; no general accessibility assurance. |

| 2026-11-30 | TinyCmdr-Konzept liefern / Deliver TinyCmdr concept | Folgefreigabe: Konzept, Ledger und PR-Text committen/pushen; anschließend kanonische Profil-2-Statistik am sauberen Quellencommit vorschauen, rendern, validieren und separat committen/pushen. PR #150 aktualisieren, kein Merge. Dokumentationsimpact UpdateRequired: Issue #108 → Konzept → A11Y-Befunde #107, Thorsten verantwortlich. Produkt-/Testcode 0/0, keine Lastenheft-, API-, Paket- oder Versionsänderung auf dem codex-Wartungsbranch. SSDF/CWE zur Integrität; Produkt-TDD/Coverage N/A mit Wiedervorlage bei Codeänderung. HTML-Smoke textorientiert mit Snapshot, axe und lynx; manuelle Grenzen offen halten. Keine aktive Zeitmessung oder neue Speedup-Aussage, private Tabelle ausgeschlossen. / Authorized source and separate generated-statistics delivery into the existing PR, no merge or implementation. Preserve historical ledger entries, methodology and evidence boundaries; verify exact staged sets and remote synchronization. |

| 2026-12-06 | Unabhängiger Serienreview / Independent series review | Stand c5e2274, 13 Ziele, vier Wurzeln, neun Abhängigkeiten. Bash und PowerShell bestätigen die Nachweisbindung. Votum NeedsRemediation mit einem mittleren PL/0-Laufzeitbefund, keine Risikoannahme. 0 Produkt-/Testcodezeilen. T001 und alle 60 Aufgaben offen. Keine Arbeitszeit gemessen. Generierter Statistikblock unverändert. / Review at c5e2274. Both shells validate the evidence. One medium PL/0 runtime finding, with no accepted risk. No product or test code changed. T001 and all 60 tasks remain open. No time measured. Generated statistics unchanged. |

| 2026-12-06 | IR151 beheben und Feature 007 abgleichen / Resolve IR151 and align Feature 007 | PL/0-Laufzeittext auf freigegebene Repository-Basis gebunden. Intake- und Seriennachweise erneuert, Historie bytegleich archiviert. Unabhängiger Serienreview Ready; IR151 geschlossen. Bash und PowerShell bestätigen 13 Ziele, vier Wurzeln, neun Abhängigkeiten und aktuelle Review-Bindungen. Feature 007 trennt SDK, Zielframework und C#-Stand. 60 Aufgaben offen; kein Produktcode, keine Ausführung, kein Commit. NIST SSDF und CWE Top 25 für Nachweisintegrität. Keine Arbeitszeit gemessen. / Renewed intake and series evidence, independently reviewed 13 targets and aligned Feature 007. All tasks remain open. No product code or execution. Generated statistics preserved. |

| 2026-12-07 | Feature 007: CQ-001 revidieren / Revise CQ-001 for Feature 007 | Native VoiceOver-Abnahme je Lauf auf einem geeigneten Mac A, B oder C. Historische Mac-A-Befunde erhalten und Nachweise pro Host und Lauf binden. Dokumentenabgleich DE/EN, erneute Analyse und Alignment. 60 Aufgaben offen, 0 Produkt-/Testcodezeilen, keine Zeitmessung. NIST SSDF/CWE Top 25 für Nachweisintegrität. Generierter Statistikblock unverändert. / Revise the reference-host choice, bind evidence per host and run, and verify documentation. Retain historical evidence and all open tasks. No product or test code changed. |

| 2026-12-07 | CQ-001-Review-Hinweise abgleichen / Address CQ-001 review comments | Fünf Hinweise in PR #155 in den Planungsunterlagen korrigiert und im Prüfbericht zugeordnet. Gerätezuordnung für Mac B durch den Owner und Pflichtnachweise je Lauf präzisiert. 60 Aufgaben offen, 0 Produkt-/Testcodezeilen, keine Zeitmessung. Statistikblock separat. / Address five review comments in planning documents. Clarify the owner-confirmed Mac B assignment and per-run evidence. All 60 tasks remain open. No product or test code changed. Refresh generated statistics separately. |

## Statistikprofil-1-Archiv / Statistics Profile 1 Archive
Basis dieses Schlussblocks sind die aktuell dokumentierten Snapshot- und
Phasenwerte aus den Abschnitten `## Gesamtstand des Repositories` und
`## Phasen und grundlegende Arbeiten` weiter oben.

| Kennzahl | Verdichteter Gesamtblick |
|---|---:|
| Artefaktbasis gesamt | `20379` Zeilen |
| Produktions- und Testcode zusammen | `3503` Zeilen (`17.2 %`) |
| Dokumentationsanteil | `16876` Zeilen (`82.8 %`) |
| Spec-Kit-Anteil innerhalb der Doku | `7922` Zeilen (`46.9 %`) |
| Governance-/Agent-Anteil innerhalb der Doku | `1910` Zeilen (`11.3 %`) |
| Beobachtbarer Projektzeitraum | `2026-02-07` bis `2026-05-05` |
| Git-Commits pro sichtbarem Aktivtag | `8.5` (`68 / 8`) |
| Dokumentierte Gesamtzeilen pro sichtbarem Aktivtag | `2547.4` (`20379 / 8`) |
| Dokumentierte Gesamtzeilen pro Commit | `299.7` (`20379 / 68`) |
| Konservative Einzelentwickler-Untergrenze | `254.7` Arbeitstage / `1987.0` Stunden |
| Thorsten-Solo-Untergrenze | `163.0` Arbeitstage / `1271.6` Stunden |
| Kleines 3er-Team mit Koordinationsaufschlag | `101.9` Arbeitstage |
| Repo-weiter Speedup gg. 80-Zeilen-Referenz | `31.8x` |
| Repo-weiter Speedup gg. Thorsten-Referenz | `20.4x` |

Kurzfazit:
Der aktuell dokumentierte Snapshot ist klar dokumentationslastig: Rund
`82.8 %` der sichtbaren Basis liegen in Markdown-, Governance- und
Planungsartefakten, waehrend Produktions- und Testcode zusammen `17.2 %`
ausmachen. Das passt zum beobachtbaren Verlauf von `TinyCalc`, in dem
Portierung, Governance, Spezifikation und Nachweis sehr frueh stark
mitgewachsen sind. Die Beschleunigungsfaktoren beschreiben dabei keine
Stoppuhr, sondern die sichtbare Lieferdichte gegen konservative manuelle
Referenzen.

Short summary:
The currently documented snapshot is clearly documentation-heavy. About
`82.8 %` of the visible baseline sits in Markdown, governance, and planning
artifacts, while production and test code together make up `17.2 %`. This
matches the visible `TinyCalc` trajectory, where porting, governance,
specification, and proof artifacts grew strongly from the start. The
acceleration factors therefore describe visible delivery density, not a
stopwatch measurement.

### ASCII-Diagramme

```text
Artefaktmix nach aktuell dokumentiertem Snapshot (Zeilen)
Produktion     | #####                          | 2728 | 13.4 %
Tests          | #                              |  775 |  3.8 %
Dokumentation  | ############################## |16876 | 82.8 %
```

Dieses Diagramm zeigt, wie der aktuell dokumentierte Repository-Snapshot
zwischen Produktionscode, Tests und Dokumentation verteilt ist. Laengere Balken
bedeuten mehr Zeilen innerhalb derselben Vergleichsgruppe.

This chart shows how the currently documented repository snapshot is split
between production code, tests, and documentation. Longer bars mean more lines
inside the same comparison group.

```text
Dokumentierte Phasenbasis nach Netto-Volumen (Zeilen)
0 main   | ######################## | 7368
1 init   | ###########              | 3456
2 001    | ##########               | 2962
3 harden | ###                      |  782
4 002v   | #                        |   42
5 gov    | ####                     | 1089
```

Dieses Diagramm zeigt die grob sichtbare Netto-Basis der dokumentierten
Phasenpakete. So wird schnell lesbar, welche Phase besonders viel sichtbaren
Umfang erzeugt hat.

This chart shows the rough net size of the documented phase packages. It makes
it easy to see which phase created especially large visible scope.

```text
Konservative Handarbeits-Referenz je dokumentierter Phase (Arbeitstage)
0 main   | ######################## | 92.1 d
1 init   | ###########              | 43.2 d
2 001    | ##########               | 37.0 d
3 harden | ###                      |  9.8 d
4 002v   | #                        |  0.5 d
5 gov    | ####                     | 13.6 d
```

Hier werden dieselben Pakete als konservative manuelle Referenz in
Arbeitstagen gezeigt. Damit wird sichtbar, wie gross derselbe Lieferumfang
ohne agentische Unterstuetzung aus klassischer Sicht waere.

Here the same packages are shown again as a conservative manual reference in
workdays. This makes visible how large the same delivery would look without
agentic support.

```text
Dokumentierte Beschleunigungsfaktoren durch agentische KI + Spec-Kit/SDD
Repo 80  | #####################    | 31.8x
Repo125  | ##############           | 20.4x
0 main   | ###############          | 23.0x
1 init   | ##############           | 21.6x
2 001    | ######################## | 37.0x
3 harden | ###                      |  4.9x
4 002v   | #                        |  0.5x
5 gov    | #########                | 13.6x
```

Dieses Diagramm zeigt die dokumentierten Beschleunigungsfaktoren. Es misst
nicht echte Uhrzeit, sondern die sichtbare Verdichtung des Lieferumfangs gegen
gewaehlte manuelle Referenzen.

This chart shows the documented acceleration factors. It does not measure real
clock time. Instead, it compares visible delivery density against the selected
manual references.

```text
Vergleich dokumentierter Gesamtaufwand / sichtbares KI-Lieferfenster
Erfahren   | ############################## | 254.7 d
Thorsten   | ###################            | 163.0 d
KI sichtbar| #                              |   8.0 d
```

Dieses Diagramm vergleicht die drei Gesamtperspektiven direkt: konservative
Erfahrungsreferenz, Thorsten-Solo-Referenz und sichtbares KI-Lieferfenster.
Der Abstand zwischen den Balken macht die dokumentierte Verdichtung gut lesbar.

This chart compares the three overall perspectives directly: conservative
experienced-developer reference, Thorsten solo reference, and the visible
AI-assisted delivery window. The distance between the bars makes the documented
delivery compression easy to read.

```text
ASCII-X/Y-Verlauf der dokumentierten Phasenbasis (Zeilen)
8000 | *
7000 | *
6000 |
5000 |
4000 |   *
3000 |   *   *
2000 |
1000 |           *   *
   0 +---+---+---+---+---+--->
      0   1   2   3   4   5
```

Die X-Achse zeigt die dokumentierten Phasen `0` bis `5`, die Y-Achse das grobe
Netto-Volumen in Zeilen. Das Diagramm ist bewusst einfach gehalten und soll vor
allem den starken Anfangssprung und den spaeteren Abfall des sichtbaren
Phasenvolumens schnell erklaeren.

The X-axis shows the documented phases `0` to `5`, while the Y-axis shows the
rough net volume in lines. The chart is intentionally simple and is meant to
explain quickly the strong early jump and the later decline in visible phase
volume.

| 2026-10-10 | Drei Preset-Patches und GSDB / Three preset patches and GSDB | UpdateRequired: Security 0.7.1, Architecture 0.6.2 und Sequencing 0.2.8 mit unveraenderlichen Quellen, sieben technischen GSDB-Bindungen und neuen Negativfaellen; alle fachlichen Zustandsachsen und menschlichen Entscheidungen erhalten. Restore, Release-Build, 82 Tests und TUI-Smoke bestanden, vorgeschriebener Buildzaehler 31/32. Bestehende Statistikmethodik unveraendert. / Bounded patch delivery and targeted revalidation, no product run or new acceptance. [Nachweis / Evidence](maintenance/preset-patches-2026-10-10.md). |

| 2026-10-10 | Feature 006 lokaler Vollvertrag und Abschlussfortschritt / Local full contract and closeout progress | Branch `006-tui-functional-contract`, Basis `8115513`; sichtbares Testfenster Build 105 19:30:42–19:34:00 Europe/Berlin, Dokumentations-/Validatorfortsetzung bis 20:00, keine Arbeitszeitmessung. Kumulativer Arbeitsbaum-Snapshot gegen diese Basis vor dieser Ledger-Ergänzung: netto `122` Produktionscode-, `1476` C#-Test-, `815` Testskript-, `651` Infrastruktur- und `2324` Dokumentations-/Vertragszeilen; nicht zusätzlich zu früheren Arbeitsbaum-Snapshots zählen. Darin 1100 generierte Katalogzeilen und strukturiertes JSON, keine entsprechende manuelle Schreibzeit. 65/83 Tasks nachgewiesen. Ungefilterte Solution 669 Pass (Core 217/TUI 452), null Fail/Skip; ein tatsächlicher macOS-Lauf bindet 364/364 Pfade und 462 serialisierte Assertions. Changed-Line-Coverage 488/503 = 97.02%, Collector bytegleich zurückgenommen. Hilfe-/PTY-Defekte test-first korrigiert; neue Historienintegration erst 10/11 rot, danach 11/11 grün; 58 Policy-/8 TRX-Guards und öffentliche synthetische 1092-Tupel-/Zero-write-Integration grün. GSDB001–010 nach technischen Quellenhashupdates grün; keine Human-Freigabe daraus abgeleitet. DocFX 106 null Fehler/88 Warnungen, Seitensprache in fünf echten Seiten und ARIA/Lynx geprüft; axe/native finale Plattform-/VoiceOver-/unabhängige Review-/Ownerabnahme offen. Kein Paketupgrade oder Folgefeature. Basen 80/125 Zeilen/Arbeitstag, 7.8 h/Tag und 21.5 Tage/Monat bleiben Modelle, keine neue Beschleunigungsbehauptung. Profil-2-Render erst an genehmigter sauberer Commit-Grenze, kein Dirty-Guard-Bypass. / Record complete actual local coverage and bounded validator proof without double-counting generated volume or claiming final platform/human/product acceptance. |

| 2026-10-10 | Feature 006 deterministische Historienfixture / Deterministic history fixture | Branch `006-tui-functional-contract`, Basis `6124d76`; sichtbare gezielte Korrektur nach 20:05 Europe/Berlin, keine Arbeitszeitmessung. Netto `0` Produktionscode-, `0` C#-Test-, `16` Testskriptzeilen vor Statistik-/Versionspflege. Nach dem Commit war die implizit schmutzige Produktdatei keine manipulierte Blob-Fixture mehr: 1/7 rot. Eigene synthetische Git-Fixture ersetzt diese Zustandsannahme; anschließend 7/7 grün, Produktkopie unverändert. Keine Wiederholung der unveränderten grünen Produktsuite. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 h/Tag und 21.5 Tage/Monat bleiben Modelle. / Remove a dirty-checkout assumption with an isolated synthetic fixture and targeted red/green proof, without product changes or a new feature. |

| 2026-10-10 | Feature 006 gezielter PowerShell-CI-Fix / Targeted PowerShell CI fix | Branch `006-tui-functional-contract`, Basis `6c2f11e`; sichtbare Fortsetzung nach Push, keine Arbeitszeitmessung. `0` Produktionscode-/C#-Testzeilen, Infrastruktur `+4/-4 = 0` netto und `61` zusätzliche Dokumentationszeilen vor Statistik-/Versionspflege. Ein tatsächlicher PSScriptAnalyzer-Befund betraf die automatische Variable Matches; die Hilfsvariable heißt nun ExecutionMatches. Betroffene Datei mit vorhandenem gepinntem Analyzer 1.25.0 und acht TRX-Guards gezielt grün, keine globale Unterdrückung oder Wiederholung der unveränderten Produktsuite. Abnahme-Zwischenstand ordnet alle sechs SC und verbleibende Pflichtentscheidungen zu, keine Accepted-Behauptung. Native CI und unabhängige/Human-Abnahme bleiben getrennt. Basen 80/125 Zeilen/Arbeitstag, 7.8 h/Tag und 21.5 Tage/Monat unverändert. / Fix the observed automatic-variable collision with a behaviour-preserving rename and targeted checks; document all six criteria without waiving other gates. |

| 2026-10-10 | Feature 006 Windows-Größenfixture / Windows size fixture | Branch `006-tui-functional-contract`, Basis `1cc9eff`; sichtbares CI-/Korrekturfenster 20:08–20:17 Europe/Berlin, keine Arbeitszeitmessung. `0` Produktionscode-, `38` C#-Testzeilen netto vor Statistik-/Versionspflege, zusätzlich 43 Dokumentationszeilen im Plattformnachweis. Windows tatsächlich Core 217 grün, TUI 441 grün/11 rot/null Skip wegen 120x30 Hosted-Konsole statt Fixturegrößen; Linux Fail-fast-Abbruch kein Pass. Testadapter nutzt reale gepinnte ANSI-Implementierung mit öffentlicher Größenmonitor-Injektion und stellt ursprüngliche Registrierung wieder her. Build 108 drei gezielte Tests grün mit Nullabilitywarnung; Signatur an Interface angeglichen, Build 109 drei grün ohne Warnung. Kein Produktfix, kein Paketupgrade, keine Assertion-/Größenabsenkung oder globale Unterdrückung. Native finale Vollbelege bleiben offen; unveränderte lokale Produktsuite nicht pauschal wiederholt. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 h/Tag und 21.5 Tage/Monat unverändert. / Correct actual Windows fixture drift through supported test-only size injection and targeted checks; retain real native acceptance requirements. |

| 2026-10-10 | Feature 006 native Launcher-Parität / Native launcher parity | Branch `006-tui-functional-contract`, Basis `1f4960b`; sichtbare Fortsetzung 20:17–20:24 Europe/Berlin, keine Arbeitszeitmessung. `0` Produktionscode-/C#-Testzeilen, `15` Infrastruktur- und `1` Testskriptzeile netto, `45` neue Dokumentationszeilen vor Statistik-/Versionspflege. Native CI führt vorhandenen Launcher-/WhatIf-/Zero-write-Vertrag auf Windows und Linux aus und bewahrt das tatsächliche Protokoll. Neue Workflow-Abschwächung zunächst rot, danach positiver Fall plus sechs Negativfälle grün. Dies ist noch kein nativer Ausführungsnachweis. Paketdeklarationen und materielle Abnahmegrenzen unverändert; keine Wiederholung der unveränderten Produktsuite. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 h/Tag und 21.5 Tage/Monat bleiben Modelle. / Add actual native launcher execution and a targeted red/green workflow guard without claiming future provider results. |

| 2026-10-10 | Feature 006 reale native Folgekorrektur / Actual native follow-up correction | Branch `006-tui-functional-contract`, Basis `891d99f`; sichtbares CI-/Korrekturfenster 20:25–20:35 Europe/Berlin, keine Arbeitszeitmessung. `0` Produktionscode-, `14` C#-Testzeilen netto vor Statistik-/Versionspflege; Plattformdokumentation beschreibt die supersedierte Hypothese ausdrücklich. Linux tatsächlich Core 217 Pass/TUI 444 Pass, neun Publikationsfehler wegen reserviertem Dateinamen; native Rohphasen nun getrennt. Windows widerlegt Registry-Injektion, gepinnte Treiberauswahl erstellt Factory direkt. Testadapter kontrolliert stattdessen öffentlichen ANSI-Größenmodus und stellt ursprünglichen Modus wieder her, kein Produktdefault geändert. Build 110 zwei Publikationsfälle rot, 111 fünf gezielte Fälle grün; 112 Polling-Fall rot, 113 alle sieben gezielten Publikations-/Restaurierungs-/Ablehnungsfälle grün. Keine neue Abhängigkeit, keine Abschwächung, keine pauschale Wiederholung grüner Produkttests. Neuer nativer Vollbeleg bleibt erforderlich. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 h/Tag und 21.5 Tage/Monat bleiben Modelle. / Fix actual observed fixture defects with narrow red/green proof and retain native acceptance boundaries. |

Deutsch: Zur nativen Folgekorrektur gehören zusätzlich netto 37 Dokumentationszeilen im Plattformnachweis; generierte Statistik und Versionsfelder sind nicht enthalten.

English: The native follow-up correction also adds 37 net platform-evidence documentation lines, excluding generated statistics and version fields.

| 2026-10-10 | Feature 006 Hosted-I/O-Isolation / Hosted I/O isolation | Branch `006-tui-functional-contract`, Basis `bed41f1`; sichtbares CI-/Korrekturfenster 20:37–20:46 Europe/Berlin, keine Arbeitszeitmessung. `0` Produktionscode-, `18` C#-Test- und `25` Dokumentationszeilen netto vor Statistik-/Versionspflege. Windows tatsächlich Core 217 Pass, TUI 443 Pass/11 Fail/null Skip: fremde Terminalantworten beeinflussen Fixturegröße auch im ANSI-Modus. Dokumentierten Framework-Hook ausschließlich in serialisierten Buffer-Tests setzen, ursprüngliche Umgebungsvariable/Größenmodus bei Fehler/Dispose wiederherstellen; echte separate macOS-Prozess-PTYs und Human-Anforderungen erhalten. Build 114 zwei echte rote Restaurierungsfälle, Build 115 sieben gezielte Fälle grün. Keine Paketänderung, keine Produktdefault-Änderung oder abgeschwächte Assertion; native Vollabnahme bleibt offen. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 h/Tag und 21.5 Tage/Monat bleiben Modelle. / Isolate controlled framework tests from hosted console I/O with the documented scoped hook and actual targeted red/green proof. |

| 2026-10-10 | Feature 006 unabhängiger Review, native CI und DocFX / Independent review, native CI and DocFX | Branch `006-tui-functional-contract`, Basis `6a1154d`; sichtbares Review-/Korrekturfenster 21:13–21:35 Europe/Berlin, keine Arbeitszeitmessung. Snapshot vor dieser Ledger-/Versionspflege: `0` Produktionscode-/C#-Testzeilen, Testskript `+39/-0`, Infrastruktur `+81/-12`, Dokumentation/Verträge `+395/-97`; spätere Nachweisergänzung in derselben Lieferung separat im Git-Diff sichtbar. 70/83 Tasks nachgewiesen. Tatsächlicher Linux-/Windows-CI-Lauf 38077169518 je 671 Pass, null Fail/Skip, 364 Pfade/462 Assertions; PR-Testmerge und Feature-Head getrennt gebunden. Genehmigter unabhängiger Quell-/Architekturreview abgeschlossen; echte JSON-Lesegrenze test-first korrigiert, vollständige synthetische 1092-Tupel-/Zero-write-Integration und gezielte Policy-/Pfadtests grün. Temporäres externes axe 4.13.0, kleiner DocFX-Overlay-Fix und fünf reale axe/ARIA/lynx-Stichproben grün, manuelle Fälle erhalten. Keine neue Produktabhängigkeit oder Paketaktualisierung. Historische macOS-Evidenz bleibt historisch; VoiceOver, getrennte Ownerabnahme und finale gemeinsame Head-/Lieferbindung offen. Basen 80/125 Zeilen/Arbeitstag, 7.8 h/Tag und 21.5 Tage/Monat bleiben Modelle. / Record actual independent review, native provider results and targeted accessibility fixes without claiming human or final release acceptance. |

| 2026-10-10 | Feature 006 Produktabnahme vorbereiten / Prepare owner acceptance | Branch `006-tui-functional-contract`, Basis `a9759f5`; sichtbare Dokumentations-/Providerinspektion bis 22:14 Europe/Berlin, keine Arbeitszeitmessung. `0` Produktionscode-, `0` Testcode-/Skriptzeilen, `332` Dokumentationszeilen vor Ledgerpflege: 250 Zeilen bilinguale Sitzungsanleitung, 71 Zeilen neuer nativer Originalnachweis und 11 Zeilen Verknüpfung im Abnahmeprotokoll. Vierzehn synthetische Bedienfälle mit Sollresultaten, getrennte VoiceOver-Beobachtung und spätere Ownerentscheidung vorbereitet, nicht ausgeführt oder genehmigt. Bestehende Push-CI 38080340767 read-only ausgewertet, je Linux/Windows 671 Tests/364 Pfade/462 Assertions und 1147 Originalreferenzen gültig; kein neuer Testlauf, keine historische Umetikettierung. Finale macOS-/Supply-Chain-/Headbindung und Humanabnahme bleiben offen. DocFX erfolgreich mit 83 bestehenden Warnungen; unzugängliche breite Hash-Tabelle nach echtem axe-Befund durch Textlisten ersetzt. Keine Paketänderung, kein Intake-/Serienabschluss oder Folgefeature. Profil-2-Schreiben bleibt an der sauberen Commit-Grenze; vorhandene ASCII-Trends bleiben an ihrer angegebenen Quelle gebunden. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 h/Tag und 21.5 Tage/Monat bleiben Modelle. / Prepare concrete synthetic acceptance steps and separate human/owner records; inspect existing provider originals and correct actual documentation accessibility without inventing acceptance or repeating passing tests. |

| 2026-10-10 | Feature 006 technischen Prüfstand einfrieren / Freeze technical test candidate | Branch `006-tui-functional-contract`, Basis `a9759f5`; fortgesetzte sichtbare Abschlusssitzung, keine Arbeitszeitmessung. `0` Produktions-/Testcodeänderungen; bilinguale Prüfstand-/Startbindung. Dokumentationsumfang vor Belegpflege im Commit-Diff nachvollziehbar. Build 116 für genau einen kommenden vollständigen Release-Testlauf reserviert, nicht bereits bestanden. Finale Maschinenoriginale werden nach Commit separat erhalten; keine selbstreferenzielle Folge von Belegcommits. Human/Owner bleibt Open. Statistik-Render-Vorschau, Write und Check folgen an der genehmigten sauberen Grenze. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 h/Tag, 21.5 Tage/Monat bleiben Modelle. / Freeze a technical candidate and copied binary without product changes, invented test results or human acceptance. |

| 2026-10-11 | Feature 006: menschliche Abnahme und finaler Lieferabschluss / Human acceptance and final delivery closeout | Branch `006-tui-functional-contract`, sichtbare Abschlusssitzung am 11.10.2026 Europe/Berlin; aktive Arbeitszeit nicht gemessen. `0` Produktionscode-, `0` Testcode-/Produktskriptänderungen; vor Ledgerpflege `+542/-73 = +469` Dokumentations-/Nachweiszeilen einschließlich drei neuer Abschlussartefakte, zusätzlich ein kleiner Checklistenabgleich. Arbeitspakete: tatsächliche F01–F14-/VoiceOver-/HTML-/Ownerabnahme, 1092 native Tupel, vollständige Story-/SC-/A11Y-/Supply-Chain-Zuordnung, stale Pin-Autoritätsreferenz und abgeleiteter Hash korrigiert, technischer GSDB-SRC-067-Hash erneuert ohne Kontrollaufwertung, PR-/Abschlussbericht und begrenzte finale Delivery-Prozedur. 80/125 Zeilen/Arbeitstag ergeben für 469 Nettozeilen modellhaft 5.86/3.75 Arbeitstage, 45.73/29.27 Stunden bei 7.8 h/Tag, 0.273/0.175 Monate bei 21.5 Tagen/Monat; keine gemessene Beschleunigung dieser Sitzung. Finaler Statistik-Render erst am sauberen Commit; finale Pflichtläufe/Provider-/Merge-/FF-Sync-Evidence getrennt am eingefrorenen Lieferhead, keine selbstreferenzielle Commit-Schleife. Kein Paketupgrade, Intake-Rename oder Folgefeature. / Record actual human acceptance, unchanged product sources, native proof and bounded delivery work; preserve historical evidence and model assumptions, then bind final execution and delivery separately. |

| 2026-10-11 | Feature 006: administrativer Abschluss / Administrative closeout | Branch `codex/feature006-administrative-closeout`, Basis Produktmerge `946e392`; sichtbares Verwaltungsfenster 11.10.2026 Europe/Berlin, keine Arbeitszeitmessung. `0` Produktionscode- und `0` Testcodezeilen geändert. Vor abschließender Ledger-/Profilpflege: 36 Dateien, `+3222/-441 = +2781` Dokumentations-/Governancezeilen, einschließlich bytegleicher Archivkopien statt neuer Produktlogik. Kopiervolumen ist keine manuell neu geschriebene Arbeit. Arbeitspakete: Intake archiviert, 83/83 Tasks mit tatsächlichem Produktabschluss abgeglichen, 13 Serienmitglieder/4 Roots/9 Kanten erhalten, aktive Mitglieder 9 -> 8 und abgeschlossene 4 -> 5, drei ausdrücklich genehmigte Quell-/Receipt-Lineages erneuert, alter Review supersediert und Nachfolgereview ausstehend. Vor Veröffentlichung temporären Gesamtkandidaten mit beiden Shell-Wrappern und Originalbytehashes geprüft. Profil-2-Vorschau/Write/Check folgt an sauberer Commit-Grenze. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 h/Tag und 21.5 Tage/Monat bleiben Modelle; keine neue Speedup-Messung. Kein Folgefeature und kein Paketupgrade. / Administrative archival and source-lineage work only; preserve product evidence, distinguish copied archive volume from authored work, record actual checks and pending review, and refresh statistics only at the authorised clean boundary. |

| 2026-10-11 | Feature 006: genehmigte Verwaltungsrenderer-Korrektur / Approved administrative renderer repair | Branch `codex/feature006-administrative-closeout`; sichtbare Sitzung 11.10.2026 Europe/Berlin, aktive Arbeitszeit nicht gemessen. Produktcode `0`, Governance-Renderer `+6/-0`, Regressionstest `+47/-0`; Dokumentation: Reparaturnachweis, Prüfprotokoll, PR-Text und zwei regenerierte Reihenfolgetabellen. Tatsächliches fachliches Rot vor Fix, danach Grün für Intake-Identität, Kontext, Hashabweichung und bytegleiches fremdes Intake sowie bestehende Fixture-Matrix. Historische featurelokale Snapshot-Belege bleiben unverändert, keine allgemeine Härtung behauptet. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 Stunden/Tag und 21.5 Tage/Monat bleiben Modellannahmen; kein gemessener Speedup, kein Paketupgrade und kein Folgefeature. Profil-2-Vorschau/Write/Check am sauberen Fix-Commit. / Record the authorised bounded renderer repair and actual red/green proof, keep historical evidence limits explicit, and refresh statistics at a clean boundary without repeating unchanged product checks. |

| 2026-10-11 | Serienreview nach Feature-006-Abschluss / Series review after Feature 006 closeout | Branch `main`, Quelle `ade6927f5b16`; sichtbare Reviewsitzung am 11.10.2026 Europe/Berlin, keine Arbeitszeitmessung. `0` Produktionscode- und `0` Testcodezeilen; vor Ledgerpflege `419` neue Dokumentations-/JSON-Zeilen in drei lokalen Review-Artefakten. Arbeitspakete: 13 unveränderte Intake-Inhalte hashgebunden mit dem archivierten Gesamt-Review abgeglichen, A11Y vollständig neu gelesen, TUI-Archivierung und drei Quell-Lineages sowie 4 Roots/9 Kanten/5 Completed/8 aktive Ziele geprüft; Ready ohne Befunde, Risiken oder Fragen. Konfiguration, Gesamt-Alignment und aktuelle Reviewbindung in PowerShell/Bash bestanden; TinyPl0-Release und öffentliche Paketverfügbarkeit read-only bestätigt, ohne TinyCalc-Integrationsgates aufzuheben. Profil-2-Vorschau Exit 0/DRY_RUN, keine Drift, Quelle `e292514f7526`, 264209 Textzeilen/94 aktive Tage; generierter Block und ASCII-Trends bleiben an diese saubere Git-Quelle gebunden, kein Dirty-Guard-Bypass. Referenzen 80/125 Zeilen/Arbeitstag ergeben modellhaft 5.24/3.35 Tage und 40.85/26.15 Stunden bei 7.8 Stunden/Tag, keine neue Speedup-Messung. Kein Produktlauf, Commit/Push/PR/Merge oder Featurestart; DocFX-/Text-A11Y-Nachweis für die Ledgerfortschreibung separat lokal. / Record a bounded local Series review, reuse exact-content semantic evidence explicitly and review the changed lifecycle handoff. Reference volumes are not measured effort; preserve the clean-source statistics and all execution/acceptance boundaries. |

| 2026-10-11 | Serienreview zur Lieferung vorbereiten / Prepare Series review delivery | Branch `codex/intake-series-review-closeout`; sichtbare Liefersitzung am 11.10.2026 Europe/Berlin, keine Arbeitszeitmessung. `0` Produktions-/Testcodezeilen; zusätzlich zur vorherigen Review-Zählung `63` PR-Dokumentationszeilen und Profil-2-Refresh `+10/-10`, vor diesem Ledger-Selbstnachweis. Arbeitspakete: genehmigte enge Git-Lieferung, PR-Text, exakte Staging-Pfad-/Indexbindung und Secret-Scan; keine Intakes, Pakete, Versionen oder ausführbaren Validatoren geändert. Saubere Profil-2-Vorschau/Write/Check jeweils Exit 0: Quelle `0973c600c7e7`, 264407 getrackte Textzeilen/94 aktive Tage, ASCII-Trends synchron; keine selbstreferenzielle Neurenderschleife. Referenzen 80/125 Zeilen/Arbeitstag und 7.8 Stunden/Tag bleiben Modelle, keine neue Speedup-Messung. Finale Head-CI, tatsächlicher Merge und Fast-Forward-Sync werden separat am Provider nachgewiesen, nicht vorweg als bestanden behauptet. / Prepare the authorised maintenance delivery with bounded scope, staged candidate proof, secret checks and reproducible statistics. Preserve review-time history and distinguish pending provider delivery gates from actual local passes; start no feature. |

| 2026-10-12 | Unverbindliches Grundkonzept TinyCalc/TinyEdit/TinyDB / Non-normative family concept | Branch `codex/tiny-tools-family-concept`; sichtbares Arbeitsfenster 11.–12.10.2026 Europe/Berlin mit Unterbrechungen, keine Arbeitszeitmessung. Produktionscode `0`, Testcode `0`; vor diesem Ledger-Eintrag `+316/-0` Dokumentations-/JSON-Zeilen in Konzept, PR-Text und Documentation Impact. Arbeitspakete: Produktidee mit Thorsten als Verantwortlichem, getrennte Programme im bestehenden Repository, offene DBF-/Format-/Frameworkentscheidungen, Diskussions-Issue #108 und Leserpfad zum A11Y-Issue #107. Intake-/Serien-/Review-Alignment in beiden Shells bestanden, 13 Ziele/4 Roots/9 Kanten unverändert; DocFX 2.81.0 ohne Konfigurationsänderung und Produktbuild erfolgreich, 84 bestehende Linkwarnungen außerhalb der neuen Seiten. Snapshot/axe für vier repräsentative Seiten: null Verstöße, zwei unvollständige Regelbewertungen ausdrücklich keine Pass-Nachweise; lynx-Textprüfung erfolgreich. Quellencommit vor sauberer Statistik-Vorschau/Render in separatem Checkout desselben Commits; generierter Block separat committen, Check-only und Homogenität danach erneut prüfen. `sheet.mcalc.json` ignoriert. Referenzen 80/125 Zeilen/Arbeitstag ergeben für 316 Zeilen modellhaft 3.95/2.53 Tage, 30.81/19.72 Stunden bei 7.8 h/Tag und 0.184/0.118 Monate bei 21.5 Tagen/Monat; kein gemessener Speedup dieser Sitzung. Keine Änderung der Lastenheft-Abarbeitung, keine Produktimplementierung. / Record the bilingual non-normative idea, discussion and bounded documentation checks; preserve the delivery sequence, distinguish incomplete accessibility rules from passes, and refresh generated statistics at a clean source boundary. Reference effort is a model, not measured time. |

| 2026-10-12 | TinyEdit-Formate und PL/0-Lernpfad / TinyEdit formats and PL/0 learning path | Branch `codex/tiny-tools-family-concept`, sichtbare Erweiterungssitzung am 12.10.2026 Europe/Berlin, aktive Arbeitszeit nicht gemessen. Produktionscode `0`, Testcode `0`; vor diesem Ledger-Eintrag `+112/-13 = +99` Dokumentations-/JSON-Zeilen. TinyEdit um Markdown/JSON/YAML/INI/PL/0 und optionale kleine IDE ergänzt; verbindlich geplante TinyCalc-Integration und bereits gelieferte TinyPl0-NuGet-Komponenten von offener TinyCalc-Umsetzung und neuer TinyEdit-Konzeptrichtung getrennt. Zielgruppe ab erstem Lehrjahr, CEFR B2, WCAG 2.2 AA soweit anwendbar und kleine didaktische Beispiele; Issue #108 synchron fortgeschrieben. Dokumentations-, HTML-/A11Y-, Intake-/Serien-, Secret- und Staging-Prüfungen für diese Erweiterung erneut ausführen, Ergebnisse am neuen PR-Head dokumentieren. Profil-2-Vorschau/Render am sauberen Quellencommit in separatem Checkout; generierter Block separat committen und Check-only ausführen. Referenzen 80/125 Zeilen/Arbeitstag ergeben für 99 Nettozeilen modellhaft 1.24/0.79 Tage, 9.65/6.18 Stunden bei 7.8 h/Tag und 0.058/0.037 Monate bei 21.5 Tagen/Monat; kein gemessener Speedup. Commit/Push genehmigt, PR #109 bleibt bis erneuter Freigabe offen; kein Merge. Lastenhefte, Serie, Produkt, Pakete und `sheet.mcalc.json` unverändert. / Record the expanded non-normative idea and precise existing PL/0 foundation, repeat bounded documentation checks and refresh statistics at a clean boundary. Reference effort is a model; commit and push only, no merge or product work. |

| 2026-10-12 | TinyDB, Terminal.Gui und PowerShell-Konzept / TinyDB, Terminal.Gui and PowerShell concept | Branch `codex/tiny-tools-family-concept`; sichtbare Abschlussergänzung am 12.10.2026 Europe/Berlin, keine Arbeitszeitmessung. Produktionscode `0`, Testcode `0`; vor Ledgerpflege `+124/-17 = +107` Dokumentations-/JSON-Zeilen. TinyDB: genau eine Tabelle pro Datei, menschenlesbare Speicherrichtung mit JSON als Vorschlag und CSV/Binär/DBF als optionale Vertiefung; Terminal.Gui als gemeinsame UI-Richtung, keine Versionsbindung; PowerShell-Cmdlets/Provider als Zugang zu denselben Fachmodellen, PL/0-Provider nur lose Forschungsoption. Drei Apps, keine vierte Anwendung, keine künstlichen TinyEdit-Cmdlets oder neuen Funktionsbereiche. Konzept, Issue #108, PR-Text und Documentation Impact synchronisieren; Dokumentations-/HTML-/A11Y-/Intake-/Serien-/Secret-/Staging-Prüfungen erneut ausführen und tatsächliche Ergebnisse im PR dokumentieren. Statistik-Vorschau/Render am sauberen Quellencommit, generierten Block separat committen, Check-only/Homogenität erneut prüfen. Referenzen 80/125 Zeilen/Arbeitstag ergeben für 107 Nettozeilen modellhaft 1.34/0.86 Tage, 10.43/6.68 Stunden bei 7.8 h/Tag und 0.062/0.040 Monate bei 21.5 Tagen/Monat; kein gemessener Speedup. Nur Commit/Push; PR #109 bleibt offen. Lastenheft-Abarbeitung, Produkt, APIs, Pakete und `sheet.mcalc.json` unverändert. / Record bounded non-normative concept completion, distinguish proposals from decisions, repeat checks and refresh statistics at a clean source boundary. Model effort is not measured time; no implementation or merge. |

| 2026-10-12 | Feature 007 Specify: A11Y-TUI / Accessible TUI specification | Branch `007-tui-accessibility`, Basis `935fce0d6946`; sichtbare Specify-Sitzung am 12.10.2026 Europe/Berlin, aktive Arbeitszeit nicht gemessen. Produktionscode `0`, Testcode `0`; vor Ledgerpflege `+434/-1` Dokumentations-/JSON-Zeilen: Spec `368`, Qualitätscheckliste `65`, Feature-Zeiger `+1/-1`. Vollständige zehn Intake-Anforderungen, acht Abnahmen und 17 Funktionsfamilien aus Feature 006 erhalten; Issue #107 samt zwei Kommentaren read-only als berichtete Befunde eingeordnet. Zwei Clarify-Fragen zu Referenzhost und sicherer Fokus-/Aktionsvermittlung; Checkliste `18/20`, keine Produktabnahme. Authoring-/Serien-/Review-Alignment in PowerShell/Bash aktuell, 13 Ziele/4 Roots/9 bindende Kanten unverändert, Funktionsvorgänger Completed. Statistik-Vorschau `DRY_RUN`, Check-only `CURRENT`, Exit 0, Quellenrevision `2e7869139db4`, `264929` Textzeilen/95 aktive Tage: keine Aufnahme der neuen ungetrackten Spec-Dateien behauptet. Render benötigt einen später ausdrücklich genehmigten sauberen Quellencommit; kein Stash/Commit als Umgehung. UTF-8/LF, lokale Links, ID-/Checklistenzählung und Gitleaks bestanden. Lokales DocFX 2.81.0 mit unveränderter Konfiguration nur als HTML-Build im temporären Ziel; repräsentative Statistik-/Navigationsseiten per Snapshot/axe/lynx geprüft, null axe-Verstöße; `color-contrast`/`link-in-text-block` bleiben `Incomplete`, kein Voll-WCAG-/nativer Screenreader-Pass. Bestehende Linkwarnungen außerhalb der geänderten Ledgerseite nicht als behoben ausweisen. Geschützte Dateien vor Übergabe per Hash prüfen; Ergebnisse im Chat. Referenzen `80/125` Zeilen/Arbeitstag, `7.8` Stunden/Tag, `21.5` Arbeitstage/Monat bleiben Modelle, kein neuer gemessener Speedup. Keine Implementierung, Plan-/Tasks-Erstellung, Lastenheft-/Serienänderung, Commit, Push, PR oder nachfolgendes Spec-Kit-Kommando; `sheet.mcalc.json` unverändert. / Specify the complete intake and preserve the functional baseline, reported findings and two open Clarify decisions. Distinguish committed statistics from uncommitted sources. Documentation HTML smoke found no automated violations but retained incomplete assessments; it proves neither full WCAG conformance nor native screen-reader acceptance. No product implementation or delivery. |

| 2026-10-12 | Feature 007 Clarify: Referenz und Fokusansage / Reference and focus announcement | Branch `007-tui-accessibility`, Basis `935fce0d6946`; sichtbare interaktive Klärungssitzung am 12.10.2026 Europe/Berlin bis 22:33, keine Arbeitszeitmessung. Produktionscode `0`, Testcode `0`; Spec nach Klärung `380` Zeilen, Qualitätscheckliste `65` Zeilen, zusammen `+12` Netto-Dokumentationszeilen gegenüber dem Specify-Stand vor diesem Ledger-Eintrag. Zwei Fragen durch Thorsten jeweils mit A beantwortet: Mac A mit Terminal.app/VoiceOver als Referenz, Versionen/Einstellungen je Lauf und historischer B01/B02-Host weiterhin unbestätigt; unmittelbare eindeutige Aktionsansage beim Fokuswechsel ohne zusätzliche Leseschritte, keine technische Lösung vorgeschrieben. Klärungsprotokoll, US-002, R-06, Plattformvertrag, CQ-001/002 und Dokumentenstatus synchron; Checkliste `20/20` für Anforderungsqualität, kein Produkt-Pass. Zehn Anforderungen, acht Abnahmen, 17 Vertragsfamilien und Serienreihenfolge unverändert. Statistik-Vorschau/Check-only am bestehenden Quellenstand; generierter Block und ASCII-Trends bleiben commitgebunden, kein Dirty-Guard-Bypass oder erfundener Quellencommit. Referenzen `80/125` Zeilen/Arbeitstag, `7.8` Stunden/Tag und `21.5` Arbeitstage/Monat bleiben Modelle, keine neue Beschleunigungsmessung. Abschließende Dokumentations-/Alignment-/Secret-Prüfungen und lokaler HTML-/A11Y-Smoke werden getrennt von nicht ausgeführten Produkt- oder Screenreader-Tests berichtet; unvollständige A11Y-Bewertungen bleiben unvollständig. Keine Lastenheft-/Serien-/Produkt-/Paketänderung, kein Commit/Push oder Folgebefehl; `sheet.mcalc.json` bleibt unberührt. / Record two accepted clarification answers and their consistent bilingual integration. Document quality is not product acceptance. Preserve the historical evidence gaps, complete baseline, committed statistics and execution limits; report actual validation separately without inventing native screen-reader proof. |

| 2026-10-12 | Feature 007 Plan: A11Y-TUI / Accessible TUI technical planning | Branch `007-tui-accessibility`, Basis `935fce0d6946`; sichtbare Planungssitzung am 12.10.2026 Europe/Berlin, keine Messung aktiver Arbeitszeit. Produktionscode `0`, Testcode `0`, sechs neue Planungsartefakte mit `416` Dokumentationszeilen vor Ledgerpflege: Plan `167`, Research `57`, Datenmodell `45`, Quickstart `61`, Contracts `46`, Plancheckliste `40`. Vollständige zehn Anforderungen, acht AK und 17 Vertragsfamilien erhalten; Mac-A-/VoiceOver-Referenz und unmittelbare Aktionsansage verbindlich, frühes natives Machbarkeitsgate statt unbelegter Frameworkzusage. Read-only Code-/Issue-/Quellenprüfung identifiziert zusätzlich den festen aktiven Intake-Pfad im Funktionsvalidator nach Archivierung; test-first lifecycle-feste Auflösung für spätere autorisierte Umsetzung geplant, jetzt nicht repariert oder als bestanden ausgegeben. Verfassungsprüfung vor/nach Design, Security-/Architektur-/Plattform-/A11Y-/Dokumentationsimpact sowie erwartete Evidenzpfade explizit; 14/14 Punkte als Planabdeckung, kein Produkt-Pass. Authoring-/Serien-/Review-Alignment in PowerShell und Bash, Statistik-Vorschau/Check-only, UTF-8/LF, Links, Secrets und Diffprüfung werden am finalen Dokumentenstand kontrolliert; HTML-Smoke des Ledgers separat, unvollständige A11Y-Bewertungen bleiben unvollständig. Generierte Gesamtstatistik/ASCII-Trends bleiben am bestehenden sauberen Quellenstand, kein Dirty-Guard-Bypass. Referenzen 80/125 Zeilen pro Arbeitstag, 7.8 Stunden pro Tag und 21.5 Arbeitstage pro Monat bleiben Modelle, keine neue Beschleunigungsmessung. Keine Implementierung, Produkt-Builds/-Tests/Restore, Tasks, Governance-/Version-/Paketänderung, Commit/Push/PR oder Folgefeature; `sheet.mcalc.json` unberührt. / Record six bilingual planning artefacts and complete intake/contract preservation, native feasibility and lifecycle-aware validation work for later authorised execution. Planning coverage is not product evidence. Validate documentation separately, preserve committed statistics and incomplete accessibility results, and perform no implementation or delivery. |

| 2026-10-18 | Feature 007: Quellencommit und Durchführungshinweise / Source commit and verification instructions | Branch `007-tui-accessibility`; sichtbare Sitzung am 18.10.2026 Europe/Berlin, aktive Arbeitszeit nicht gemessen. Zuerst genehmigter lokaler Commit `aa6fb52` mit elf gezielt gestagten Dateien, Versionsangleichung `1.7.1.117` ohne Buildzählererhöhung; kein Push. Exakte Staging-Liefermenge, Secret-/Whitespace- und Intake-/Serien-/Reviewprüfung bestanden, `sheet.mcalc.json` ausgeschlossen. Danach 34 bestehende Prüfhinweise konkretisiert: CHK-001–020 und PL-001–014 mit Quellen, Vorgehen und Bestehenskriterien deutsch/englisch. Produktions-/Testcode `0/0`; Checklisten-Änderung gegenüber Quellencommit vor Ledgerpflege `+39` Netto-Dokumentationszeilen. Keine neue Fachentscheidung, Umfangs-/Statusänderung, Produktprüfung oder Implementierung. NIST SSDF/CWE Top 25 und anwendbare WCAG-2.2-AA-Dokumentenregeln gelten; native Nachweise bleiben getrennt. Die neuen Hinweise und dieser Ledger bleiben uncommittet. Profil-2-Vorschau darf den neuen Quellencommit zeigen; generierter Block bleibt bis zum nächsten zulässigen sauberen Render auf seinem bisherigen Stand, keine Umgehung und kein weiterer Commit nur für Statistik. 80/125 Zeilen je Arbeitstag, 7.8 Stunden je Tag und 21.5 Arbeitstage je Monat sind Referenzmodelle, kein gemessener Speedup. / Record the explicitly authorised local source commit, then refine all 34 verification instructions without changing product scope or claiming execution. Keep subsequent documentation uncommitted, preserve clean-source statistics rules and leave the private sheet untouched. |

Dokumentationsprüfung vom 18.10.2026: 34/34 Durchführungshinweise mit deutschem und englischem Block vorhanden; UTF-8/LF, Secret-Scan und `git diff --check` bestanden. DocFX-HTML-Build im eigenen temporären Ziel mit unveränderter Konfiguration abgebrochen: Exit 134, Stack Overflow in `ResolveLinkExtension.UpdateLinks`. Kein erfolgreicher HTML-/Snapshot-/axe-/lynx-Nachweis für diese Änderung; HTML-Abnahme bleibt offen. Der frühere temporäre DocFX-2.81-Werkzeugpfad und das damalige axe-Hilfspaket sind nicht mehr vorhanden. Keine Toolchainreparatur, Installation oder Konfigurationsänderung ausgeführt. Profil-2-Vorschau: Quelle `aa6fb52236a0`, 265790 Textzeilen/96 aktive Tage, `changed=true`; generierter Block bewusst nicht als aktuell bestätigt.

*Documentation verification on 18 October 2026: all 34 instructions have German and English blocks; UTF-8/LF, secret scan and diff checks passed. The unchanged-config HTML build failed with exit 134 and a stack overflow in link resolution. No successful HTML or text-accessibility smoke is claimed; acceptance remains open. Previous temporary tooling is unavailable. No toolchain repair, installation or configuration change was performed. Statistics preview shows the new source revision and a changed generated block; existing generated metrics are not claimed current.*

| 2026-10-18 | DocFX-Stack-Overflow beheben / Recover DocFX HTML build | Branch `007-tui-accessibility`; sichtbare Reparatur-/Prüfsitzung am 18.10.2026 Europe/Berlin, keine Messung aktiver Arbeitszeit. Zuerst genehmigter Quellencommit `44c8b68` für bestehende Hinweise/Ledger und vorgeschriebene Versionsangleichung `1.7.2.117`, kein Push. Reproduktion mit globalem DocFX 2.78.4: Exit 134, rekursive Linkauflösung; isoliertes 2.81.0 verarbeitet dieselbe Konfiguration erfolgreich, Exit 0. Dauerhafte Korrektur über `.config/dotnet-tools.json`, kein globales Update, keine Produktabhängigkeit oder Lockdatei geändert. Produktions-/Testcode `0/0`; neue Dateien sind Werkzeugmanifest, bilinguale Wiederherstellungsdokumentation und PR-Entwurf; genaue Zeilenzahlen bei Übergabe ermitteln. Leserpfad PR-Text → `docs/maintenance/docfx-stack-overflow.md` → Manifest/Prüfnachweis. HTML-Snapshot/axe/lynx wiederholen; tatsächliche Ergebnisse und offene Regeln im Nachweis, kein nativer Reader- oder Voll-WCAG-Pass. NuGet-Restore überspringt Signaturprüfung, keine verifizierte Signatur behauptet. Generierte Statistik/ASCII-Trends bleiben am bisherigen Quellenstand; kein Dirty-Guard-Bypass oder zusätzlicher Selbstreferenzcommit. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 Stunden/Tag und 21.5 Arbeitstage/Monat bleiben Modelle. Reparaturänderungen uncommittet; keine Produktimplementierung, Tests, Lastenheft-/Serienänderung oder Remote-Aktion. / Preserve the authorised source commit, reproduce the old-tool failure and pin the successful local documentation tool without changing global tooling or product dependencies. Record actual HTML/text-accessibility results separately, retain incomplete/manual checks and signature limits, and leave repair changes uncommitted. |

| 2026-10-18 | DocFX projektweit binden und diesen Mac global aktualisieren / Pin project tool and update this Mac globally | Branch `007-tui-accessibility`, Ausgangscommit `44c8b68`; sichtbare Sitzung am 18.10.2026 Europe/Berlin, keine Messung aktiver Arbeitszeit. Genehmigte globale Aktualisierung auf 2.81.0 und unveränderter exakter Projekt-Pin; andere Rechner benötigen erst spätere Repository-Synchronisierung und `dotnet tool restore`, kein Flotten-Rollout. Ein lokaler Quellencommit mit genau fünf Dateien vorgesehen: Manifest, Wiederherstellungsnachweis, PR-Entwurf, Ledger und vorgeschriebene Versionsangleichung `1.7.3.117`; Buildzähler unverändert. Produktions-/Testcode `0/0`; Dokumentations-/Manifestzeilen und tatsächliche Prüfergebnisse bei Übergabe aus dem Index ermitteln. HTML-Build über den lokalen Aufruf und dieselben sechs Snapshot-/axe-/lynx-Seiten erneut prüfen; offene Kontrast-/Linkbewertungen nicht als bestanden ausgeben. Intake-/Serien-/Review-Alignment sowie Manifest-/Link-/UTF-8-/LF-/Secret-/Indexprüfung bleiben Pflicht. Historische Fehler- und Prüfnachweise unverändert; generierte Statistik/ASCII-Trends verbleiben am historischen Quellenstand, keine Behauptung eines frischen Renders. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 Stunden/Tag, 21.5 Tage/Monat bleiben Modelle. Keine Produkt-/API-/Lock-/Lastenheft-/Serienänderung, kein Push/PR/Merge; private Tabelle ausgeschlossen. / Record the authorised host-global update and reproducible project manifest, repeated bounded validation and one exact local source commit. Other computers need later synchronisation and restore; no automatic rollout or remote delivery. Keep historical metrics and incomplete accessibility results explicit. |

| 2026-10-18 | Feature 007: Durchführungshinweise abarbeiten / Execute document-review instructions | Branch `007-tui-accessibility`, Basis `f373437`; sichtbare Dokumentennachprüfung am 18.10.2026 Europe/Berlin, aktive Arbeitszeit nicht gemessen. CHK-001–020 und PL-001–014 einzeln geprüft und in vorhandenen Checklisten mit Ergebnis/Beleg versehen; Pass betrifft Dokumentenkonsistenz, keine Produktabnahme oder unabhängige Freigabe. Produktions-/Testcode `0/0`; Änderungen ausschließlich an acht vorhandenen Feature-Dokumenten und diesem Ledger, Umfangszahlen im finalen Git-Diff. Korrekturen: Workflow-/Rechte-/Readiness-Texte, ID-/Orakelbindung vor Produktkorrekturen, Einfügen-/Überschreib-Orakel, messbare Kontrastregeln, strikte Schema-Versionierung, gemeinsamer PS-/Bash-Archivresolver-Prüfpfad und manifestgebundener DocFX-Check ohne erfundene HTML-Abdeckung nicht veröffentlichter 007-Quellen. Zehn R-IDs, acht AK, 17 Pflichtfamilien/364 Wege je OS und beide CQ-Antworten unverändert. Vier Lock-Hashes read-only mit historischem Pin abgeglichen, kein Locked Restore oder Kompatibilitäts-Pass; Issue #107 samt Kommentaren erneut gelesen. Alignment in beiden Shells, Markdown-/Link-/UTF-8-/LF-/Secret-/Diffprüfung und Ledger-HTML-Smoke am finalen Stand kontrollieren; Incomplete-Regeln bleiben offen. Historischer generierter Statistikblock unverändert, kein Dirty-Guard-Bypass; 80/125 Zeilen/Arbeitstag, 7.8 Stunden/Tag, 21.5 Tage/Monat bleiben Modelle. Keine Produktimplementierung, Builds/Tests/Restore des Produkts, Tasks, Lastenheft-/Serien-/Version-/Lockänderung, Commit/Push oder Folgefeature. / Review all 34 instructions with row-level document evidence and correct the existing specification/design artefacts directly. Preserve full scope, accepted choices, historical product evidence and generated metrics; document quality is not execution or acceptance. Run bounded document validation only and leave all changes uncommitted. |

| 2026-10-18 | Feature 007: ergänzende A11Y-Qualitätscheckliste / Supplementary A11Y requirements checklist | Branch `007-tui-accessibility`, Basis `e6c4d86`; sichtbare Dokumentationssitzung am 18.10.2026 Europe/Berlin, aktive Arbeitszeit nicht gemessen. Neue `checklists/a11y.md` mit zwölf ungeprüften Anforderungsfragen und je einem deutschen/englischen Durchführungshinweis: Quelle, Vorgehen, Bestehenskriterium und Nachweisgrenze. Bestehende 34 Prüfpunkte samt Ergebnissen unverändert; Spec/Plan, zehn Anforderungen, acht Abnahmen und 17 Familien nicht geändert. Produktions-/Testzeilen `0/0`; Dokumentationsumfang: neue Checkliste plus diese Ledgerzeile, exakte Zeilenzahlen bei Übergabe. NIST SSDF/CWE Top 25 und anwendbare WCAG-2.2-AA-Dokumentenregeln gelten; ASVS/Produkt-AI-SBOM/Zero Trust N/A gemäß bestehenden lokalen Produktgrenzen, SBOM/SLSA und bedingtes VEX bleiben späteren Artefakten vorbehalten. Keine neue Produkt- oder native Evidenz. Kein HTML regeneriert, keine frische HTML-A11Y-Abnahme behauptet. Historische generierte Statistik und ASCII-Trends bleiben quellengebunden, kein Dirty-Guard-Bypass. Referenzen 80/125 Zeilen je Arbeitstag, 7.8 Stunden/Tag und 21.5 Tage/Monat bleiben Modelle, kein gemessener Speedup. Keine Implementierung, Builds/Tests/Restore, Versions-/Intake-/Serienänderung oder Git-Lieferung; private Tabelle unberührt. / Add twelve unassessed requirements-quality questions with bilingual source, method and pass guidance. Preserve existing reviews and full feature scope. Record documentation-only work without claiming product, native or fresh HTML evidence; retain historical generated metrics and manual reference models. No implementation or Git delivery. |

| 2026-10-18 | Feature 007: zwölf A11Y-Durchführungshinweise abarbeiten / Review twelve A11Y instructions | Branch `007-tui-accessibility`, Basis `e6c4d86`; sichtbare Dokumentennachprüfung am 18.10.2026 Europe/Berlin, aktive Arbeitszeit nicht gemessen. Alle zwölf Hinweise mit Fundstelle und Dokumentenergebnis in `checklists/a11y.md` bewertet. Korrekturen in Spec, Plan, Data Model, Contracts und Quickstart: zehn individuelle R-/US-/AK-/Nachweiszuordnungen; Erwartung vor nativer Sitzung; fehlende Sitzung Open, begonnene unvollständige Dokumentation Incomplete, beobachteter Fail trotz weiterer Lücken sichtbar. Keine neue Fachentscheidung, zehn Anforderungen/acht Abnahmen/17 Familien und 364 Wege je OS erhalten. Issue #107 samt zwei Kommentaren live gelesen; Berichte bleiben nicht reproduziert. Produktions-/Testzeilen `0/0`; fünf vorhandene Featuredateien, neue Checkliste und Ledger betroffen, genaue Dokumentationszeilen im finalen Diff. Alignment in PowerShell und Bash aktuell; weitere Prüfpfade: Markdown/Links/UTF-8/LF, Secret-Scan und Diff sowie begrenzter DocFX-HTML-/Snapshot-/axe-/lynx-Smoke für tatsächlich erzeugte Seiten, keine HTML-Abdeckung der 007-Quellen. Keine native Sitzung, Kontrastmessung oder Voll-WCAG-Abnahme. SSDF/CWE und bestehende Security-/N/A-/Supply-Chain-Grenzen erhalten. Statistik nur Vorschau am Quellencommit, historische generierte Kennzahlen/ASCII-Trends unverändert, kein Dirty-Guard-Bypass. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 Stunden/Tag, 21.5 Tage/Monat bleiben Modelle. Keine Produktimplementierung, Produkt-Builds/-Tests/-Restores, Versions-/Intake-/Serienänderung, Commit/Push oder Folgephase; private Tabelle unberührt. / Complete all twelve document reviews and correct individual traceability, prior expectations and evidence-state consistency without reducing scope or claiming native/product acceptance. Keep actual reports distinct from proof, preserve historical statistics and record bounded documentation checks separately from execution gates. No implementation or Git delivery. |

| 2026-10-18 | Feature 007: Aufgabenliste / Accessibility task list | Branch `007-tui-accessibility`, Basis `9682077`; sichtbare Aufgabenplanung am 18.10.2026 Europe/Berlin, aktive Arbeitszeit nicht gemessen. `speckit-tasks` angewandt: 60 ungeprüfte Aufgaben in sieben Phasen, nach vier Nutzerabläufen gegliedert, mit frühem nativen Machbarkeitsgate, ID-/Orakelbindung vor Produktkorrekturen, Rot–Grün–Refactor, lifecycle-festem Validator, Script-/bedingter Agentenparität, Security-/Architektur-/Sprach-/Dokumentationsnachweisen und Stop an LocalImplementation. Zehn Anforderungen, acht AK, 17 Familien/364 Wege je OS und CQ-001/CQ-002 erhalten. Produktions-/Testzeilen `0/0`; neue Aufgabenliste `166` Dokumentationszeilen plus zwei eingefügte Ledgerzeilen. Alignment aktuell, weitere bounded Dokumenten-/HTML-Smoke-Ergebnisse bei Übergabe; keine Tasks ausgeführt. SSDF/CWE gelten; ASVS/Produkt-AI-SBOM/Zero Trust und C3A/C5 begründet N/A gemäß bestehenden Grenzen, spätere SBOM/SLSA/bedingte VEX explizit geplant; keine neue Rechtsentscheidung. Historische generierte Kennzahlen/ASCII-Trends unverändert, Statistik höchstens Vorschau, kein Dirty-Guard-Bypass. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 Stunden/Tag, 21.5 Tage/Monat sind Modelle, kein gemessener Speedup. Nur Tasks/Ledger ändern, keine Produkt-/API-/Lock-/Versions-/Intake-/Serienänderung, Produkt-Builds/-Tests/-Restores, Commits/Pushes/PRs oder Folgephase; private Tabelle unberührt. / Generate 60 future tasks preserving full scope and accepted choices, explicit security/architecture/accessibility work, test-first sequencing and separate native proof. Record documentation-only work and historical metric limits without executing implementation or delivery. |

| 2026-10-18 | Feature 007: Analyseläufe und Korrekturen / Analysis runs and corrections | Branch `007-tui-accessibility`, Basis `ad88f62`; sichtbare Dokumentenarbeit am 18.10.2026 Europe/Berlin, aktive Arbeitszeit nicht gemessen. Klarstellung zum vorherigen Eintrag „Aufgabenliste“: Aufgabenliste und Ledger wurden danach auf Auftrag in `ad88f62` committet, einschließlich Versionsabgleich `1.7.5.117` → `1.7.6.117`; der vorherige Eintrag beschreibt den Stand vor diesem Commit und bleibt unverändert. `speckit-analyze` dreimal lesend ausgeführt: Lauf 1 neun Befunde (fünf MEDIUM, vier LOW), Lauf 2 sieben Befunde (ein MEDIUM, sechs LOW), Lauf 3 zwei Befunde (zwei LOW: `I1` Strukturbaum, `I2` Basis-/Nachtragskopf in `tasks.md`), jeweils null CRITICAL/HIGH, Abdeckung 10/10 Anforderungen und 8/8 AK, 60 Aufgaben. Auf ausdrücklichen Auftrag alle Befunde korrigiert: B01-Eingabe mit VoiceOver aus nur von Gate B abhängig; je neuer A11Y-ID genau ein Rot-/Nachweis-Eigentümer; Prüfung des 14er-Presetprofils; datierter Evidence-Pfad nach Verfassungskonvention; Abgrenzung „größere TUI-Änderung“; Commitbindung des frühen nativen Gates; DocFX-Mindestseitenumfang; Platzhalter-, Status-, Strukturbaum-, Kopfreferenz- und Kontrastmessweg-Klarstellungen. Umfang, zehn Anforderungen/acht AK, 17 Familien/364 Wege je OS, CQ-001/CQ-002 und Ausführungsrechte unverändert. Produktions-/Testzeilen `0/0`; Dokumentation Spec `+12/−6`, Plan `+9/−5`, Tasks `+21/−19` Zeilen plus zwei Ledgerzeilen. Keine Produktimplementierung, Builds/Tests/Restores, Intake-/Serienänderung oder Folgephase; Versionsabgleich erst beim nächsten beauftragten Commit; kein Commit/Push in diesem Arbeitsschritt; historische generierte Kennzahlen/ASCII-Trends unverändert, kein Dirty-Guard-Bypass. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 Stunden/Tag, 21.5 Tage/Monat bleiben Modelle. / Clarify that the task list was later committed in ad88f62 with a version alignment, run three read-only analyses with no critical/high findings and correct every finding (including the two final LOW structure/header items I1 and I2) on explicit request without changing scope, accepted answers or execution authority. No implementation, product execution, commit or push. |

| 2026-10-18 | PR #110: Profile-2-Statistikdrift beheben / Repair statistics drift | Branch `007-tui-accessibility`, Quelle `f0dc5d899850`; sichtbare Wartungssitzung am 18.10.2026 Europe/Berlin, aktive Arbeitszeit nicht gemessen. CI-Windows-Homogenität meldete `ASCII Statistics Profile 2 drift`. Vorhandenen Renderer und Konfiguration unverändert verwendet; Check-only bestätigte Drift, saubere lokale Kopie desselben vollständigen Git-Stands lieferte identische Vorschau (266303 Textzeilen, 96 aktive Tage). Darin autorisiert gerendert, ausschließlich generierten Ledger-Diff übernommen; private ungetrackte Tabelle im Original unberührt, kein Stash/Ignore-/Dirty-Guard-Bypass. ASCII-Trends mit aktualisiert, historische Einträge erhalten. Produktions-/Testzeilen `0/0`; Liefermenge Ledger plus Versionsfelder `1.7.8.117`, kein Buildzähleranstieg. SSDF/CWE und anwendbare Dokumenten-A11Y gelten, Produkt-/Supply-Chain-Nachweise mangels Produktänderung nicht erneuert. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 Stunden/Tag, 21.5 Tage/Monat bleiben Modelle, kein gemessener Speedup. Check-only/Alignment/Format/Secret/HTML-A11Y und exakte Liefermenge validieren; Commit/Push ausdrücklich beauftragt, technisches CI am neuen Head nachprüfen. Claude-Review ausgenommen, nicht bestanden; kein Merge oder Produktlauf. / Refresh the existing Profile-2 block from an identical clean local Git copy without changing methodology, configuration, private data or historical ledger entries. Update generated trends and version fields only, validate the bounded documentation delivery and push under separate explicit authority. No merge or product implementation; reference scenarios remain models. |

| 2026-10-18 | Begrenzter 14-Preset-Patch-Rollout / Bounded fourteen-preset patch rollout | Branch `codex/fourteen-preset-patch-rollout`, Basis `d23f6a7`; genehmigte technische GSDB-Versions-/Hashnachpruefung, unveraenderte Kontroll-/Finding-/Human-Achsen und 28 zusaetzliche Negativfaelle. Pakete, aktuelle Guidance, Quellenbindungen und Agentenflaechen gemeinsam aktualisieren; keine Produkt-API oder Intake-Ausfuehrung. Echte Restore-/Release-/Test-/TUI-Smoke-Regressionsgates sowie Paket-/Assurance-/Statistikpruefung vor Lieferung. Exakte Test- und Lieferergebnisse im zugeordneten PR; Kandidat ist keine Abnahme. Produktions-/Test-/Dokumentationsumfang aus Git, sichtbare Sitzung am 18.10.2026, aktive Arbeitszeit nicht gemessen; 80/125 Zeilen je Arbeitstag und 7.8 Stunden bleiben Modelle. Private Tabelle unberuehrt, keine Community-/Flottenfreigabe. / Update the fourteen immutable packages and their bounded technical evidence without changing human decisions. Require real regression and exact-head green delivery, preserve statistics methodology and private user data; no product or wider rollout authority. |
| 2026-10-21 | Gezielter GSDB-/Intake-Abgleich / Targeted GSDB and intake alignment | Branch `codex/gsdb344-intake-alignment`; sichtbares Fenster 2026-10-21T10:45:45Z bis 2026-10-21T11:06:04Z, keine Arbeitszeitmessung. Produktcode `0`, Testcode `0`; vor Ledger und Schlussmetadaten in 50 Dokumentations-/JSON-Dateien `+6887/-582` Zeilen, davon `3706` neue Archivkopiezeilen; maschinelle Hash-/Review-Evidence ist keine handgeschriebene Programmlogik. Arbeitspakete: fünf Receipt-Lineages, zwei Härtungs-Intakes mit getrennten Statusachsen, 50 Kontrollzuordnungen, minimaler Feature-007-Abgleich und unabhängiger Serienreview. 13 Ziele/4 Wurzeln/9 Kanten und Status erhalten; 17 Archivpaare bytegleich, 820 Schutzdateien unverändert, 60 Tasks offen. Beide Shell-Validatorwege und 36 Alignmentfixtures bestanden; Review Ready nur für Dokumente, IR001 behoben, null offene Befunde. HTML-Snapshot/axe/lynx auf sechs Seiten ohne gemeldete axe-Verstöße, mit ausdrücklich offenen manuellen/unvollständigen Regeln und drei historischen defekten Links. Statistik-Preview DRY_RUN/Drift, Check-only DRIFT Exit 1; generierter Block unverändert, Homogenität deshalb nicht vollständig bestanden. Modelle 80/125 Zeilen pro Arbeitstag, 7.8 Stunden/Tag und 21.5 Tage/Monat bleiben unverändert, keine neue Aufwands-/Speedupmessung. Kein Produktlauf oder Git-Delivery; [Bericht / Report](maintenance/gsdb-344-intake-alignment-2026-10-21.md). / Local documentation and lineage update with independent document review, preserved history/order and no implementation or delivery. Counts include copied archives and generated evidence, not measured human effort; statistics and manual HTML/native evidence remain explicitly bounded. |
| 2026-10-21 | Statistikdrift nach Quellencommit beheben / Resolve statistics drift after source commit | Branch `codex/gsdb344-intake-alignment`; sichtbares Lieferfenster am 21.10.2026, keine Arbeitszeitmessung. Quellencommit `1425e9a9ffe7`; Produktions-/Testcode `0/0`, generierter Dokumentationsdiff `+23/-23` vor diesem Ledger-Nachtrag. Arbeitspakete: genehmigter Quellencommit, saubere temporäre Git-Kopie ohne private Tabelle, kanonische Profil-2-Vorschau → Render → Check jeweils Exit 0, unveränderte Methodik/Konfiguration, Quelle mit 299456 Textzeilen und 98 Aktivtagen. Vorherige Drift-/Homogenitätsbefunde bleiben historische Ergebnisse, keine aktuelle Blockadebehauptung; aktuelle Schlussprüfungen werden am PR-Head geführt. Referenzen 80/125 Zeilen/Arbeitstag, 7.8 Stunden/Tag und 21.5 Tage/Monat bleiben Modellannahmen, keine gemessene KI-Beschleunigung. Kein Produktbuild/-test/-restore lokal; bestehende Remote-CI ist technische Lieferung, keine menschliche/native A11Y-Abnahme. Separater Statistikcommit und MergeAndSync mit Admin-Bypass sind jetzt ausdrücklich genehmigt; technische Gates bleiben Pflicht, Claude-Review bleibt ausgenommen und ist kein Pass. / Refresh canonical statistics from the authorised clean source commit without changing methodology or touching the private sheet. Preview/render/check pass; preserve dated earlier failures and report final technical and review gates on the PR head, without inferring product acceptance or measured effort. |

### 2026-10-20 - GSDB 3.4.4 / Assurance 0.1.5 Pilot

DE: Manifestgebundene GSDB-Übernahme aus Level 0 d9898356, 157 IDs erhalten;
Assurance 0.1.5 gezielt integriert, andere 13 Pakete und historische Evidence erhalten.
[Nachweis / Evidence](maintenance/gsdb-344-pilot-2026-10-20.md).
EN: Bounded source/preset adoption and new project evidence; no product or fleet acceptance.

### 2026-10-21 - Governance-/Intake-Abgleich / Governance and Intake Alignment

Deutsch: Der neue Ledger-Eintrag beschreibt nur diesen lokalen Dokumentenlauf. Der nachfolgende generierte Profil-2-Block bleibt am bisherigen sauberen Quellenstand; die aktuelle Vorschau zeigt Drift. Kein frischer Gesamtstand, vollständiger Homogenitäts-Pass oder neue Beschleunigung wird behauptet. Die regelkonforme Neuberechnung benötigt einen gesondert freigegebenen sauberen Quellencommit; private Tabellen bleiben ausgeschlossen. Prüfbericht und unabhängiger Review trennen Dokumentenqualität, technische Checks und spätere Produktabnahme.

English: The new entry records local document work only. Keep the generated Profile 2 block at its historical clean source; the current preview reports drift. Claim no fresh totals, full homogeneity pass or new speedup. A later authorised clean source commit enables regeneration, with private sheets excluded. Keep document review, technical checks and later product acceptance separate.

### 2026-10-21 - Statistikdrift und Lieferfreigabe / Statistics Drift and Delivery Authority

Deutsch: Nach dem Quellencommit `1425e9a9ffe7` wurden Vorschau, Render und Check-only auf einer sauberen temporären Git-Kopie erfolgreich ausgeführt. Nur der generierte Block wird zurückübernommen; manuelle Abschnitte bleiben erhalten. Die oben datierten Drift-/Homogenitätsbefunde dokumentieren den früheren lokalen Prüfstand. Der nachfolgende Profil-2-Block ist jetzt an den neuen Quellencommit gebunden, mit 299456 Textzeilen und 98 sichtbaren Aktivtagen. Aktuelle HTML-/A11Y-, Homogenitäts- und Lieferprüfungen werden im PR geführt; offene manuelle Kriterien und historische Links werden nicht als gelöst ausgegeben. Thorsten hat Commit, Push, PR und MergeAndSync mit Admin-Bypass separat genehmigt; kein Folgefeature.

English: Preview, render and check-only succeeded on a clean temporary Git copy of the source commit. Copy back only the generated block and preserve authored history. Earlier dated drift/homogeneity results describe the previous local state, not current blockers. The following block binds the new clean source, 299456 text lines and 98 visible active days. Record final HTML/accessibility, homogeneity and delivery checks in the PR without claiming manual criteria or historical links resolved. Separate authority now permits Git delivery and admin-bypass MergeAndSync, not another feature.

### 2026-10-24 - Stabile Preset-Pakete / Stable preset packages

Deutsch: Begrenzter Rollout aller 14 stabilen Preset-Releases aus Home Baseline
PR #341. Quellen-, Archiv- und Installed-Locks sind getrennt; historische
GSDB-/Assurance-Evidence bleibt erhalten. 678 lokale Tests bestehen, der
native macOS-Collector bindet 364 Pfade und der Smoke liefert `SMOKE_OK`.
Keine neue Produktfunktion oder Modellprobe. Beide Statistik-Kontexte werden
nach dem Quellencommit getrennt mit Vorschau und ohne Dirty-Guard-Bypass
fortgeschrieben. Referenzen, Zeitzonen und manuelle Abschnitte bleiben erhalten.
Der neue TinyCalc-PR benötigt eigene fachliche Sichtung und Lieferfreigabe.

English: Bounded rollout of fourteen stable preset releases from Home Baseline
PR #341. Source, archive and installed locks are separate; historical
GSDB/Assurance evidence is retained. All 678 local tests pass, native macOS
evidence binds 364 paths and smoke returns `SMOKE_OK`. No new product feature
or model probe. Both statistics contexts are regenerated separately after the
source commit, with previews and no dirty-worktree bypass. Reference estimates,
time zones and authored sections remain unchanged. The new TinyCalc PR needs
its own human review and delivery approval.

### 2026-10-24 - Dokumentationspatches und Quellen-Lineage / Documentation patches and source lineage

Deutsch: Der ausdrücklich begrenzte Nachlauf übernimmt alle 14 veröffentlichten
Dokumentationspatches aus Home Baseline PR #345. 660 Paketdateien stimmen mit
den gebundenen Archiven überein; kein Home-only-Overlay. Die einmalige lokale
Produktsuite besteht mit 678 Tests ohne Skip, 364 gebundenen macOS-Pfaden und
`SMOKE_OK`; keine geänderte Produktlogik. Fünf zusätzlich genehmigte Receipt-
Lineages erneuern acht veraltete Quellenbindungen, bei unveränderten Targets,
DAG, Reihenfolge und Zuständen. Alt-Ready-Review bleibt historisch; neuer Review
ist ausstehend. Kanonische Profil-2-Statistik und getrennter Pilot werden nach
dem sauberen Quellencommit jeweils einmal gerendert. Historische Aussagen,
manuelle Referenzen 80/125 und Berechnungsmethodik bleiben erhalten.

English: The bounded follow-up adopts fourteen published documentation patches
from Home Baseline PR #345, matching 660 archive files without Home-only overlays.
One local product run passes 678 tests with no skips, 364 bound macOS paths and
`SMOKE_OK`; product logic is unchanged. Five separately authorized receipt
lineages renew eight stale source bindings while preserving targets, DAG,
order and states. Preserve old Ready evidence historically; current review is
pending. Render canonical Profile 2 and the separate existing pilot once each
after the clean source commit. Preserve historical statements, manual 80/125
references and methodology.

### 2026-10-29 - Storage-Check-only-Make-Härtung / Storage check-only Make hardening

DE: Der gemeinsame cc65-Storage-Adapter startet in Check-only, Dry-run sowie
Dirty-/Busy-Updates kein projektgesteuertes Make mehr. Sechzehn gezielte
Vertragstests bestanden. Documentation Impact: UpdateRequired; die Manpage
beschreibt die sichere Modusgrenze. Statistik ist Git-basierte Transparenz,
keine gemessene KI-Produktivität.

EN: The shared cc65 storage adapter no longer starts project-controlled Make
in check-only, dry-run, or dirty/busy updates. Sixteen focused contract tests
passed. Documentation Impact: UpdateRequired; the man page documents the safe
mode boundary. Statistics provide Git-based transparency, not measured AI
productivity.

### 2026-10-30 - Formel- und JSON-Ressourcengrenzen / Formula and JSON resource bounds

DE: Zwei Standard-Scan-Befunde werden gemeinsam an der Datei-/Formelgrenze
adressiert. JSON-Load liest maximal 128 KiB bei hoechstens 16 Ebenen und
uebernimmt erst nach vollstaendiger Validierung. Die Neuberechnung memoisiert
Zellwerte nur fuer den aktuellen Lauf und begrenzt Referenz- sowie
Bereichsarbeit deterministisch. Vor diesem Statistik-Selbstnachweis umfasst
der Kandidat netto 153 Produktionscode-, 180 Test- und 81 Dokumentationszeilen,
insgesamt 414 Zeilen. Das entspricht 5,2 konservativen beziehungsweise 3,3
Thorsten-Solo-Arbeitstagen oder etwa 40,4 beziehungsweise 25,8 Stunden. Gegen
einen sichtbaren Aktivtag sind 5,2x und 3,3x reine Lieferdichte, keine
Stoppuhrmessung. 97 fokussierte Core-Regressionen sowie die vollstaendige
Solution mit 226 Core- und 461 TUI-Tests bestanden. DocFX baute die
Dokumentation ohne Warnung oder Fehler; die geaenderten Seiten blieben in der
textorientierten Stichprobe nutzbar.

EN: Two Standard Scan findings are addressed together at the file/formula
boundary. JSON Load reads at most 128 KiB with no more than sixteen levels and
replaces state only after complete validation. Recalculation memoizes cell
values for one run and deterministically bounds reference and range work.
Before this statistics self-record, the candidate contains 153 net production,
180 test and 81 documentation lines, 414 lines in total. This corresponds to
5.2 conservative or 3.3 Thorsten-solo workdays, about 40.4 or 25.8 hours.
Against one visible active day, 5.2x and 3.3x describe delivery density, not
stopwatch time. Ninety-seven focused Core regressions and the complete solution
with 226 Core and 461 TUI tests pass. DocFX built the documentation without a
warning or error, and the changed pages remained usable in the text-oriented
spot check.

### 2026-11-03 - Dependabot-Wartung / Dependabot maintenance

DE: Branch `codex/dependabot-maintenance-20261103`, beobachtbares Arbeitsfenster
2026-11-03. Woechentliche Versionspruefungen, Minor-/Patch-Gruppen, einzelne
Major-Updates und getrennte Sicherheitsgruppen sind konfiguriert. Umfang vor
diesem Statistik-Selbstnachweis: 0 Produktionscode-, 0 Testcode-, 78
Dokumentations- und 85 Konfigurations-/Evidence-Zeilen. YAML/Schema,
Manifestabdeckung, Policy, Dokumentationsentscheidung und Liefermenge werden
vor Commit geprueft; CI-Ergebnisse stehen am PR. Keine Pakete aktualisiert.
Profil 2 behaelt die bestehenden Referenzwerte; keine gemessene KI-Zeitersparnis.

EN: Branch `codex/dependabot-maintenance-20261103`, observable work window
2026-11-03. Configures weekly version checks, minor/patch groups, separate major
updates and independent security groups. Before this statistics self-record:
0 production-code, 0 test-code, 78 documentation and 85
configuration/evidence lines. YAML/schema, manifest coverage, policy,
documentation decision and delivery scope are checked before commit;
hosted results are recorded on the PR. No packages updated. Profile 2 keeps
its existing references; this is not measured AI time savings.

### 2026-11-03 - Claude-GitHub-Integration entfernt / Claude GitHub integration retired

DE: Zwei Claude-PR-/Issue-Workflows auf Ownerwunsch entfernt; GitHub-App widerrufen.
Technische Checks und manuelle Review-Grenzen bleiben verbindlich. Source-only.

EN: Removes two Claude PR/issue workflows at the owner's request and revokes the app.
Technical checks and manual review boundaries remain binding. Source-only.

### 2026-11-04 - README-Quellen-Erneuerung und Serienreview / README source renewal and Series review

DE: Branch `codex/tinycalc-readme-source-renewal`, sichtbares Arbeitsfenster
04.11.2026 Europe/Berlin, keine Stoppuhrmessung. Beide ausdrücklich genehmigten
README-Bindungen nach #133 erneuert, Vorgänger bytegleich archiviert und IR002
behoben. Serienreview `Ready`: 13 unveränderte Intake-Inhalte und IDs, vier
Wurzeln und neun harte Abhängigkeiten. Vor diesem Ledger-Selbstnachweis umfasst
der Kandidat 21 Dateien: 0 Produktionscode-, 0 Testcode-, 1257 hinzugefügte und
11 entfernte Dokumentationszeilen sowie 1240 hinzugefügte und 31 entfernte
Konfigurations-/Evidence-Zeilen. Ein erheblicher Anteil sind unveränderte
Archivkopien; das Volumen ist keine neue Funktionalität oder Produktivitätsmessung.
Bash-/PowerShell-Alignment mit allen 13 Receipts, Review und Serienartefakten,
beide Operationsvalidatoren, Byte-/Hash-Erhaltung, Secret- und Diffprüfung
bestanden. UpdateRequired, zweisprachiger Wartungsnachweis, Source-only, kein
Home-Sync. Referenzen 80/125 Zeilen je Arbeitstag bleiben unverändert; keine
neue Beschleunigungsaussage. Keine Produktimplementierung oder native Abnahme.
Profil 2 wird am sauberen Source-Commit regelkonform separat gerendert.
Der Lieferreview korrigiert zusätzlich die Vorgänger-ID im Archivmarker;
Vorgänger, Nachfolger und archivierter Ergebnis-Hash werden gemeinsam geprüft.

EN: Branch `codex/tinycalc-readme-source-renewal`, observable work window
4 November 2026 Europe/Berlin, not stopwatch time. Renew both explicitly
approved README bindings after #133, archive predecessors byte for byte and
resolve IR002. Series review Ready: 13 unchanged intake contents and IDs, four
roots and nine hard dependencies. Before this ledger self-record, the candidate
has 21 files: zero production/test code, 1257 added/11 removed documentation
lines and 1240 added/31 removed configuration/evidence lines. Many are unchanged
archive copies; this is neither new functionality nor a productivity measure.
Complete Bash/PowerShell alignment, operation validators, preservation, secret
and diff checks pass. UpdateRequired, bilingual maintenance evidence,
source-only, no Home sync. Existing 80/125 lines/workday references stay unchanged;
no new acceleration claim, implementation or native acceptance. Profile 2 is
rendered separately from the clean source commit. Delivery review also corrects
the predecessor ID in the archive marker; predecessor, successor and archived
result hash are checked together.

### 2026-11-09 - Dependabot PR #138 / Dependabot maintenance

DE: Branch codex/dependabot-repair-20261109-tinycalc--138; sichtbares Wartungsfenster 09.11.2026, keine
Stoppuhrmessung. chore(deps): bump actions/setup-dotnet from 5 to 6. Dokumentationsentscheidung: NoUpdateRequired
fuer die technische Aenderung; GeneratedUpdate fuer beide vorhandenen
Statistikprofile. Bestehende Referenzwerte bleiben erhalten. Die beobachtete
Liefermenge ist keine Messung von Lernleistung oder KI-Zeitersparnis.
Aktuelle Head-/Plattform-Pruefungen sind vor dem Merge erforderlich.
Owner: Repository-Maintainer; Source-only, kein Home-Sync.

EN: Branch codex/dependabot-repair-20261109-tinycalc--138; observable maintenance window 9 November 2026,
not stopwatch time. chore(deps): bump actions/setup-dotnet from 5 to 6. Documentation impact: NoUpdateRequired for
the technical change; GeneratedUpdate for the existing statistics profiles.
Existing references remain unchanged. Delivery volume is not a measurement
of learning outcomes or AI time savings. Current head/platform checks are
required before merge. Owner: repository maintainer; source-only, no Home sync.
### 2026-11-12 - Intake Sequencing Governance v0.2.13

DE: Ausschliesslich Intake Sequencing Governance auf das gepruefte
Dokumentationspatch 0.2.13 aktualisiert. Die anderen 13 Presets und alle
Runtime-Vertraege bleiben erhalten. Matrizen und Hash-Locks fortgeschrieben;
Nachweis: [Rollout](maintenance/intake-sequencing-v0213-rollout-2026-11-12.md).
Documentation Impact: UpdateRequired; Statistikblock: GeneratedUpdate.
Owner: Thorsten Hindermann. Git-Aktivitaet ist keine Stoppuhrmessung.

EN: Updated only Intake Sequencing Governance to documentation patch 0.2.13,
retaining the other thirteen packages and runtime contracts. Updated matrices
and source/installed bindings; see the linked rollout record. Statistics are
generated from the existing methodology, not measured working time.

DE/EN: GSDB-Versions-/Manifest-/Registry-Bindung mit unveraendertem historischem Snapshot und Negativfaellen aktualisiert / refreshed GSDB version, manifest and registry bindings with preserved history and stale-source negatives. Kontrollbewertungen bleiben unveraendert / control dispositions are unchanged.

### 2026-11-12 — Sicherheitsrichtlinie / Security policy

DE: Genehmigte Sicherheitsrichtlinie DE zuerst/EN danach auf CEFR-B2-Niveau
harmonisiert, projektspezifische Grenzen und bestehende Reaktionsziele erhalten.
Private Advisory-Links und Sprach-/Überschriftenstruktur geprüft.
Documentation Impact: UpdateRequired; Nachweis unter
`docs/documentation-impact/security-policy-2026-11-12.json`.
Keine Produktlogik geändert; CodeQL unter Tools wird nach Lieferung separat
eingerichtet. Keine AI-Scan-Aktivierung oder neue praktische A11Y-Abnahme.

EN: Harmonised the approved German-first/English-second security policy at
CEFR B2, preserving project boundaries and existing response targets. Checked
private advisory links, language boundaries and heading structure.
Documentation Impact: UpdateRequired; see the evidence path above.
No product logic changed; CodeQL under Tools is configured separately after
delivery. No AI Scan activation or new practical accessibility acceptance.

### 2026-11-13 — Gemeinsame Preset-Sicherheitswartung / Shared preset security maintenance

Vierzehn veroeffentlichte Patch-Releases sind ueber echte Quellen- und Installationsbindungen uebernommen. Gemeinsame Workflow-Rechte sind explizit begrenzt; Produktlogik und Lifecycle bleiben unveraendert. Offene CodeQL-Belegluecken bleiben offen, ohne automatische Alert-Verwerfung.

Fourteen published patches are recorded through real source and installed bindings. Shared workflow permissions are explicitly restricted; product logic and lifecycle remain unchanged. Open CodeQL evidence gaps remain open without automatic alert dismissal.

Documentation Impact: UpdateRequired; [Wartungsnachweis / maintenance evidence](maintenance/shared-security-rollout-2026-11-13.md).

### 2026-11-13 — Intake Authoring 0.3.14 / Intake-Authoring-Folgekorrektur

DE: Die geprüfte Patch-Version 0.3.14 ergänzt den Sicherheitsrollout; Quellen- und Installationsbindungen sowie kompatible Nachweise bleiben getrennt nachvollziehbar. Keine neue Produktfunktion oder menschliche Sicherheitsabnahme.

EN: Verified patch 0.3.14 supplements the security rollout; source, installation and compatible evidence remain separately traceable. No new product feature or human security acceptance.

Documentation Impact: UpdateRequired; [Nachweis / evidence](maintenance/shared-security-rollout-2026-11-13.md).

### 2026-11-13 — npm-Agent-Proben begrenzt / Bound npm agent probes

DE: Die verteilten Wartungsskripte begrenzen npm-Agent-Proben vor der Ausfuehrung. TinyPl0 behaelt seine ausdrueckliche Freigabe fuer alternative Registries. Es wird kein Spec-Kit-Lauf hinzugezaehlt.

EN: Distributed maintenance scripts bound npm agent probes before execution. TinyPl0 retains its explicit opt-in for alternate registries. No Spec Kit run is added.

Documentation Impact: UpdateRequired; [Nachweis / evidence](maintenance/shared-security-rollout-2026-11-13.md).

+### 2026-11-13 — npm-Cachepfad gebunden / Bound npm cache path

DE: Die verteilte Speicherwartung liest den tatsächlich konfigurierten
npm-Cachepfad, prüft ihn innerhalb des Home-Verzeichnisses und bindet genau
diesen Pfad an verify und clean. Eine abweichende Projekt-.npmrc kann die
spätere Bereinigung nicht mehr umleiten. Kein Spec-Kit-Lauf wird ergänzt.

EN: Distributed storage maintenance reads npm's effective cache path, checks
it inside home, and binds that exact path to verify and clean. A different
project .npmrc path can no longer redirect the later cleanup. No Spec Kit run
is added.

Documentation Impact: UpdateRequired; [Nachweis / evidence](documentation-impact/npm-cache-boundary-2026-11-13.json).
## Gesamtstatistik / Overall Statistics

Deutsch: Feature 006 ist in PR #104 vollständig implementiert, menschlich
abgenommen und geliefert: je Plattform 671 erfolgreiche Tests, 364 Pfade und
462 Assertions; Changed-Line-Coverage 97,02 %. Der separat genehmigte
[administrative Abschluss](../specs/006-tui-functional-contract/evidence/administrative-closeout.md)
vollzieht Archivierung und Serienfortschreibung und gleicht alle 83 Tasks ab.
Der erforderliche neue Intake-Review bleibt vor einem Folgefeature ausstehend.
Die folgende generierte Gesamtstatistik bleibt an die angegebene Git-Quelle
gebunden und wird nur an einer sauberen Commit-Grenze fortgeschrieben.

English: PR #104 delivered and recorded human acceptance of Feature 006.
Each native platform passed 671 tests, all 364 paths and 462 assertions;
changed-line coverage is 97.02%. Separately authorised administrative closeout
archives the intake, progresses the series and reconciles all 83 tasks.
A new intake review remains pending before any successor feature. Generated
statistics retain their stated Git source and require a clean commit boundary.

```text
Feature 006: product accepted and delivered; administrative closeout
Paths  [####################] 364 / 364 per platform
Open   [....................]   0 / 364 product paths
Tasks  [####################]  83 /  83 evidenced
Product native CI / human acceptance: PASS; successor intake review: PENDING
```

Deutsch: Die Balken sind grobe textuelle Anteile. Die Zahlen benennen den Stand;
Teilbelege ersetzen keine vollständige Plattform-, Human- oder Reviewabnahme.

English: Bars show approximate text-only proportions; the numbers define the
state. Partial proof never replaces complete platform, human or review acceptance.

<!-- project-statistics-v2:begin -->

Profil 2 verwendet Git-getrackte Textdateien und sichtbare Git-Aktivitaet. Die Werte beschreiben Lieferdichte, keine persoenliche Arbeitszeit.

*Profile 2 uses Git-tracked text files and visible Git activity. The values describe delivery density, not personal working time.*

| Kennzahl / Metric | Wert / Value |
|---|---:|
| Textbasis / Text base | 465413 lines |
| Textdateien / Text files | 2369 |
| Beobachtbarer Zeitraum / Observable period | 2025-12-14..2026-12-07 |
| Aktivtage / Active days | 116 |
| Relevante Commits / Relevant commits | 389 |
| Zeilen je Aktivtag / Lines per active day | 4012.2 |
| Peak-Tag im Fenster / Peak day in window | 2026-10-24 / 58461 |
| Peak-Woche im Fenster / Peak week in window | 2026-10-18 / 106574 |
| Laengste Serie / Longest streak | 8 days |
| Speedup vs. 80 lines/day | 50.2x |
| Speedup vs. 125 lines/day | 32.1x |
| Methodik / Methodology | v2; source `94f683adbac3` |

### Artefaktmix / Artifact Mix

```text
Produktiv / Production          [#...................]   0.7% | 3275
Tests                           [#...................]   3.7% | 17107
Dokumentation / Documentation   [###############.....]  76.8% | 357416
Skripte / Scripts               [##..................]   8.0% | 37112
Konfiguration / Configuration   [##..................]  10.1% | 46822
Daten und Medien / Data and media [....................]   0.0% | 0
Sonstiger Text / Other text     [#...................]   0.8% | 3681
```

Die Balken teilen die aktuelle getrackte Textbasis in stabile Kategorien. Prozent und Zeilenwert sind die genaue, textorientierte Aussage.

*The bars split the current tracked text base into stable categories. Percentages and line counts provide the exact text-first result.*

### Tagesaktivitaet / Daily Activity

```text
Wochen / Weeks 01..26 | 2025-12-14..2026-06-13
So/Su  0 0 0 0 0 0 0 0 1 0 0 1 3 0 4 0 0 2 0 0 0 0 0 0 1 0
Mo/Mo  0 0 0 0 0 0 0 0 1 0 0 0 0 0 0 2 0 1 4 0 4 0 0 0 0 0
Di/Tu  0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 3 0 0 0 0 3 0 0 3 0 0
Mi/We  0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 3 0 2 0 0 0 2 0
Do/Th  0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 4 0 0 0 1 0 4
Fr/Fr  0 0 0 0 0 0 0 0 0 0 4 4 0 0 2 4 0 2 4 0 0 0 4 2 2 0
Sa/Sa  0 0 0 0 0 0 0 4 0 0 4 0 0 0 2 0 0 0 0 0 0 0 0 0 0 0
```

```text
Wochen / Weeks 27..52 | 2026-06-14..2026-12-12
So/Su  4 0 0 0 1 4 4 1 4 4 0 4 4 4 4 0 4 4 4 2 0 4 0 0 0 4
Mo/Mo  0 0 3 1 4 4 0 0 0 2 0 0 0 0 0 3 3 3 0 0 0 2 0 2 4 2
Di/Tu  0 0 2 0 3 4 4 0 0 0 0 4 3 4 0 0 4 0 4 0 4 0 0 0 0 -
Mi/We  4 0 2 0 0 2 4 0 0 0 0 0 0 0 0 0 3 0 4 0 4 0 0 0 0 -
Do/Th  1 0 0 0 1 4 0 0 4 0 0 3 0 0 0 0 3 0 0 2 4 4 0 0 0 -
Fr/Fr  3 2 3 4 4 4 1 0 0 0 0 4 3 2 0 0 0 0 0 3 0 4 4 0 0 -
Sa/Sa  4 0 4 4 0 4 2 0 2 0 3 4 4 0 2 4 4 0 4 0 0 1 0 0 4 -
```

DE: 0 = keine Aenderung; 1 = 1..79; 2 = 80..399; 3 = 400..1599; 4 = 1600+ geaenderte Textzeilen; - = noch nicht abgelaufen.

*EN: 0 = no change; 1 = 1..79; 2 = 80..399; 3 = 400..1599; 4 = 1600+ changed text lines; - = not elapsed.*

### Wochenvolumen / Weekly Volume

```text
Wochen / Weeks 01..26 | 2025-12-14..2026-06-13
   cap 20000 | . . . . . . . . . . . . . . . . . . . . . . . . . .
       16667 | . . . . . . . . . . . . . . . . . . . . . . . . . .
       13333 | . . . . . . . . . . . . . . . . . . . . . . . . . .
       10000 | . . . . . . . . . . # . . . . . . . # . . . . . . .
        6667 | . . . . . . . . . . # . . . # . . . # . # . . . . .
        3333 | . . . . . . . # . . # # . . # . . . # . # . # . . #
           0 +-----------------------------------------------------
```

```text
Wochen / Weeks 27..52 | 2026-06-14..2026-12-12
  cap 200000 | . . . . . . . . . . . . . . . . . . . . . . . . . .
      166667 | . . . . . . . . . . . . . . . . . . . . . . . . . .
      133333 | . . . . . . . . . . . . . . . . . . . . . . . . . .
      100000 | . . . . . . . . . . . . . . . . . . # . . . . . . .
       66667 | . . . . . . . . . . . . . . . . . . # . . . . . . .
       33333 | . . . . . # . . . . . . . . . . # . # . . # . . . .
           0 +-----------------------------------------------------
```

Das Wochenvolumen zeigt Additionen plus Loeschungen. Es ist Aenderungsaktivitaet, nicht die aktuelle Groesse des Repositories.

*Weekly volume shows additions plus deletions. It represents change activity, not the current repository size.*

### Kumulative Entwicklung / Cumulative Development

```text
Wochen / Weeks 01..26 | 2025-12-14..2026-06-13
  cap 100000 | . . . . . . . . . . . . . . . . . . . . . . . . . .
       83333 | . . . . . . . . . . . . . . . . . . . . . . . . . .
       66667 | . . . . . . . . . . . . . . . . . . . . . . . . . #
       50000 | . . . . . . . . . . . . . . . . . . . # # # # # # #
       33333 | . . . . . . . . . . . . . . . # # # # # # # # # # #
       16667 | . . . . . . . . . . # # # # # # # # # # # # # # # #
           0 +-----------------------------------------------------
```

```text
Wochen / Weeks 27..52 | 2026-06-14..2026-12-12
 cap 1000000 | . . . . . . . . . . . . . . . . . . . . . . . . . .
      833333 | . . . . . . . . . . . . . . . . . . . . . . . . . .
      666667 | . . . . . . . . . . . . . . . . . . . . . . . . . .
      500000 | . . . . . . . . . . . . . . . . . . . . . # # # # #
      333333 | . . . . . . . . . . . . . . . . . . # # # # # # # #
      166667 | . . . . . . # # # # # # # # # # # # # # # # # # # #
           0 +-----------------------------------------------------
```

Die kumulative Kurve summiert nur das Brutto-Aenderungsvolumen im Fenster. Sie darf nicht als aktuelle Codebasis gelesen werden.

*The cumulative curve sums gross change volume within the window only. It must not be read as the current code base.*

### Phasenvolumen / Phase Volume

```text
Slots 0..15
   cap 10000 | . . . . . . . . . . . . . . . .
        8333 | . . . . . . . # . . . . . . . .
        6667 | # . . . . . . # . . . . . # . .
        5000 | # . . . . . . # . . . . . # . .
        3333 | # # . . . . . # . . . . . # . .
        1667 | # # # . . . # # . . . . # # . .
           0 +---------------------------------
             00 01 02 03 04 05 06 07 08 09 10 11 12 13 14 15
```

```text
Slots 16..17
     cap 500 | . .
         417 | . .
         333 | . #
         250 | . #
         167 | # #
          83 | # #
           0 +-----
             16 17
```

| Slot | Phase | Nettozeilen / Net lines |
|---:|---|---:|
| 0 | main / main | 7368 |
| 1 | Initialisierung / Initialization | 3456 |
| 2 | 001 / 001 | 2962 |
| 3 | Haertung / Hardening | 782 |
| 4 | 002 Versionierung / 002 versioning | 42 |
| 5 | Governance / Governance | 1089 |
| 6 | 002 Constitution / 002 constitution | 3104 |
| 7 | 003 Terminal.Gui / 003 Terminal.Gui | 8980 |
| 8 | 003 Closeout / 003 closeout | 705 |
| 9 | Grid-Kontrast / Grid contrast | 60 |
| 10 | Dialog-Default / Dialog default | 49 |
| 11 | TUI-Fix-Lieferung / TUI fix delivery | 68 |
| 12 | Assurance-Preset / Assurance preset | 3327 |
| 13 | 004 RL-SE-Selbstpruefung / 004 RL-SE self-assessment | 6760 |
| 14 | 004 RL-SE-Closeout / 004 RL-SE closeout | 1265 |
| 15 | Feature 032 verlinkte Intake-Evidence / Feature 032 linked intake evidence | 1359 |
| 16 | Storage-Check-only-Make-Härtung / Storage check-only Make hardening | 187 |
| 17 | Formel- und JSON-Ressourcengrenzen / Formula and JSON resource bounds | 414 |

Die festen Slots halten den Phasenvergleich auch bei fehlenden oder spaeter ergaenzten Werten stabil.

*Stable slots keep the phase comparison consistent when values are missing or added later.*

### Beschleunigungsfaktoren / Acceleration Factors

```text
Scale: 0..100x
80 lines/day       [##########..........] 50.2x
125 lines/day      [######..............] 32.1x
```

Die Faktoren vergleichen sichtbare Lieferdichte mit den dokumentierten manuellen Referenzen. Sie messen keine Arbeitszeit.

*The factors compare visible delivery density with documented manual references. They do not measure working time.*

### Durchsatzvergleich / Throughput Comparison

```text
Scale: 0..5000 lines/day
Experienced manual [#...................] 80
Thorsten solo      [#...................] 125
Visible repository [################....] 4012.2
```

Die gemeinsame Skala vergleicht Referenzen und sichtbare Lieferdichte. Sie schreibt die Git-Aktivitaet keiner Person oder KI pauschal zu.

*The common scale compares references with visible delivery density. It does not attribute Git activity to a person or AI by default.*

### Textalternative / Text Alternative

DE: Das Fenster beginnt am 2025-12-14 und endet am 2026-12-07. Es enthaelt 116 aktive und 243 inaktive vergangene Tage. Peak-Tag: 2026-10-24 / 58461. Peak-Woche: 2026-10-18 / 106574. Laengste Serie: 8 Tage (2026-07-19..2026-07-26).

*EN: The window starts on 2025-12-14 and ends on 2026-12-07. It contains 116 active and 243 inactive elapsed days. Peak day: 2026-10-24 / 58461. Peak week: 2026-10-18 / 106574. Longest streak: 8 days (2026-07-19..2026-07-26).*

| Monat / Month | Geaenderte Textzeilen / Changed text lines |
|---|---:|
| 2026-01 | 0 |
| 2026-02 | 17964 |
| 2026-03 | 14281 |
| 2026-04 | 17917 |
| 2026-05 | 13420 |
| 2026-06 | 37273 |
| 2026-07 | 74031 |
| 2026-08 | 26210 |
| 2026-09 | 70997 |
| 2026-10 | 167479 |
| 2026-11 | 104868 |
| 2026-12 | 20278 |

<!-- project-statistics-v2:end -->

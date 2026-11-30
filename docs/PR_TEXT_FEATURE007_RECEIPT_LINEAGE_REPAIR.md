# Receipt-Lineage für Feature 007 / Receipt lineage for Feature 007

## Deutsch

Die aktuelle Governance-Prüfung scheiterte an 13 Vorgänger-/Archiv-Aliassen
und sechs veralteten Quellenbindungen. Die lokale Reparatur erneuert die
Receipts mit getrennten byteidentischen Vorgänger-/Archivdateien und belegten
Quellenänderungen. Intake-Texte, Identitäten, Serie, historische Abnahmen und
Produktcode bleiben erhalten.

Der getrennte Serienreview ist Ready für Dokumentenqualität. Analyze ergänzt
minimal SDK-/Runtime-Trennung und bedingte Assurance-Risikofelder, anschließend
keine offenen Befunde. Alle 60 Implementierungsaufgaben bleiben offen.

[Prüfbericht und Nachweisgrenzen](maintenance/feature007-receipt-lineage-repair-2026-11-30.md).
68 Receipt-/Negativprüfungen, beide Alignment- und Reviewwege bestanden.
Fünf HTML-Seiten sind mit Snapshot, axe und lynx geprüft: keine automatisierten
Verstöße, aber offene manuelle Bewertungen und drei historische Evidenzlinks
mit HTML-404 auf der Statistikseite. Statistikrender bleibt genehmigungsgemäß
offen; Homogenität meldet ausschließlich diesen Drift. Details im Bericht.
Kein allgemeiner A11Y-/Produkt-Pass.
Hauptrisiko: Herkunfts- und Dokumentenqualität könnte als Produktfreigabe
missverstanden werden; der Bericht trennt diese Aussagen ausdrücklich.

Documentation Impact: UpdateRequired; deutsch zuerst/englisch danach,
CEFR B2, textorientiert; Bericht/Review/Feature-Artefakte/Ledger, sourceOnly,
kein Home-sync oder Navigations-/API-Wechsel. Keine neue Runtime- oder
Paketwahl. Produkt-TDD/Coverage N/A ohne Produktcodeänderung mit Trigger
Codeänderung; Governance-Tests sind verpflichtend.

Die Reparatur selbst blieb lokal. Der Folgeauftrag vom 30.11.2026 erlaubt
jetzt Quellencommit, Push und PR sowie danach einen separaten Statistikcommit
mit Vorschau, Render und Check. Kein Merge oder Implementierungsauftrag.
Produktbuild, Produkttest und Restore bleiben außerhalb des Umfangs.

### Ergänzung: TinyCmdr im Familienkonzept

Der Folgeauftrag erweitert ausschließlich das unverbindliche Familienkonzept
und Issue #108: TinyCmdr ist die vierte eigenständige TUI-App. Zwei
Verzeichnisfenster und Tastaturbedienung orientieren sich an Norton Commander
und Midnight Commander. Der Einstieg umfasst Verzeichnisnavigation, Kopieren,
Verschieben, Umbenennen, Löschen und Ordner anlegen. Weitere Werkzeuge und
konkrete Operationsregeln bleiben einem späteren eigenen Intake vorbehalten.
Terminal.Gui, CEFR B2 und WCAG 2.2 AA soweit anwendbar gelten weiterhin;
Issue #107 begrenzt die A11Y-Nachweise auch für TinyCmdr.

Documentation Impact: UpdateRequired für Konzept und bestehendes Issue #108;
Leserpfad Issue → Familienkonzept → A11Y-Befunde #107, Verantwortung Thorsten.
Keine Lastenheft-/Serienänderung oder Implementierungsfreigabe. Der Auftrag
umfasst Quellencommit/Push und einen separaten Statistikcommit/Push in PR #150,
aber keinen Merge. Die bisherigen Reparaturergebnisse bleiben erhalten.

## English

Thirteen aliased predecessor/archive bindings and six stale source hashes
blocked governance checks. Renew local receipts with physically separate
byte-identical evidence and assessed source updates. Preserve intake texts,
identities, series, historical acceptance and product code.

Separate Series review is Ready for document quality. Analyze resolves only
SDK/runtime separation and conditional Assurance risk fields; no findings
remain and all sixty implementation tasks are unchecked. See the linked report
for 68 checks, both shell alignment/review results and actual HTML/accessibility
limits. Mistaking document quality for product approval is the principal risk;
the report explicitly separates them.

Five HTML pages have snapshot, axe and lynx evidence: no automated violations,
but incomplete manual checks and three historical evidence links returning
HTML 404 on statistics. Statistics rendering is deferred as authorized;
homogeneity reports only that drift. These limits remain open.

Documentation Impact is UpdateRequired: bilingual B2, text-first, source-only,
no Home sync, navigation, API, runtime or dependency change. Product TDD/
coverage are N/A without product changes, subject to reassessment; governance
tests remain mandatory. The repair itself stayed local. The subsequent
30 November request authorizes a source commit, push and PR, followed by a
separate statistics commit after preview, render and checks. No merge or
implementation is authorized; product builds, tests and restores remain out
of scope.

### Addition: TinyCmdr in the family concept

The follow-up extends only the non-binding family concept and issue #108:
TinyCmdr is the fourth independent TUI app. Two directory panes and keyboard
controls take inspiration from Norton Commander and Midnight Commander.
The introduction covers directory navigation, copying, moving, renaming,
deleting and creating directories. Further tools and concrete operation
rules remain for a later separate intake. Terminal.Gui, CEFR B2 and WCAG
2.2 AA wherever applicable remain the baseline; issue #107 also limits
TinyCmdr accessibility evidence.

Documentation Impact is UpdateRequired for the concept and existing issue
#108, owned by Thorsten. Follow issue → family concept → A11Y findings #107.
No requirements/series change or implementation approval. Authorize a source
commit/push and a separate statistics commit/push in PR #150, with no merge.
Preserve the earlier receipt-repair results.

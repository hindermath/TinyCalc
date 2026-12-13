# TinyCalc · Serienprüfung / Series review

e5ae4025-5035-4ec5-8356-8973342e4534 · Ready · 2026-12-12T23:50:54Z

[Prüfumfang / Scope](../../../consolidation.md) · [Zuordnung / Mapping](../../../roadmap.md) · [Reihenfolge / Order](order.md)

Geprüft wurden 28 Ziele, 3 Wurzeln und 25 Abhängigkeiten. Die 5 archivierten Ziele bleiben unverändert. Die 23 offenen Ziele enthalten Lernziel, Abgrenzung, Vorgänger und Prüffall. Die Serienprüfung betrifft den Zuschnitt und die Übergaben, keine Ausführungsfreigabe. Keine akzeptierten Risiken, keine offenen Entscheidungen zum Zuschnitt. Der Zeitpunkt bezieht sich auf den Inhaltsstand mit Hashbindung im Ergebnis.

*Reviewed 28 targets, 3 roots and 25 edges. The 5 completed targets remain unchanged. The 23 open targets specify learning goals, boundaries, dependencies and tests. Scope and handoff review only. No execution permission, accepted risks or open scope decisions. Result hashes bind the reviewed content.*

Nächste Statusprüfung / Next status check: `$speckit-intake-series-status`

## Abschluss der Konsolidierung / Consolidation results

Auf macOS bestanden die Serien-, Nachweis- und Zuordnungsprüfungen in PowerShell und Bash. Der neue Test für einen veralteten Quellhash schlug vor der Korrektur fehl und bestand danach mit den übrigen Node-Tests. Der erste DocFX-Lauf mit 135 Linkwarnungen ist überholt. Nach der Linkkorrektur bestand `docfx build docfx.json --warningsAsErrors` mit 0 Warnungen und 0 Fehlern. Playwright und axe fanden auf 26 Seiten in den geprüften Regeln keine Verstöße. Die aktiven Lastenhefte waren in lynx lesbar. Das ersetzt keine manuelle Prüfung mit Hilfsmitteln. Andere Plattformen wurden nicht geprüft. Produktabnahme und Paketlieferungen stehen aus.

*PowerShell and Bash series, evidence and alignment checks passed on macOS. The new stale source hash test failed before the fix and passed afterwards with the other Node tests. The initial DocFX run with 135 link warnings is superseded. After the link fixes, `docfx build docfx.json --warningsAsErrors` passed with 0 warnings and 0 errors. Playwright and axe found no violations of the tested rules across 26 pages. Active requirements were readable in lynx. Manual assistive technology testing remains separate. Other platforms were not tested. Product acceptance and package deliveries remain pending.*

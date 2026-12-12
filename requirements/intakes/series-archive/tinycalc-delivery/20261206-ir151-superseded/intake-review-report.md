# Unabhängiger Serienreview / Independent series review

Stand / Date: 6 December 2026. Basis / Base: `c5e2274647248d8f337109fab4a1cdf2304531a6`.
Ergebnis / Outcome: **`NeedsRemediation`**. 13 Ziele / targets, 0 Kampagnen-Worker / campaign workers.
Befunde / Findings: 0 Critical, 0 High, 1 Medium, 0 Low. Keine akzeptierten Risiken, keine offenen Klärungsfragen / No accepted risks or open questions.
[Prüfergebnis / Machine-readable result](intake-review-result.json).

## Deutsch

Der unabhängige Prüfer hat die 13 Intake-Texte und ihre Übergaben geprüft. **IR151 (Medium)** betrifft das PL/0-Lastenheft. Die Zeilen 426 und 609 verlangen weiterhin .NET 10. Das Repository und die Konstitution verwenden .NET 11 und C# 15. IAD003 erklärt Versionsangaben als Momentaufnahmen. Die zwei Anweisungen zur Beibehaltung von .NET 10 sind undatiert und können einen späteren Lauf fehlleiten.

Nächster Schritt: Thorsten beauftragt ein begrenztes Intake-Update. Beide Stellen und die betroffenen Nachweisbindungen erneuern und danach die Serie unabhängig erneut prüfen. Die 17 Anforderungen, zwölf Abnahmekriterien, Reihenfolge und der TinyPl0-Liefernachweis bleiben erhalten. Der TinyCalc-Preflight bleibt erforderlich.

## English

The independent reviewer checked the 13 intake texts and their handoffs. **IR151 (Medium)** concerns the PL/0 intake. Lines 426 and 609 still instruct the reader to keep .NET 10. The repository and constitution use .NET 11 and C# 15. IAD003 treats versions as snapshots, but the two undated instructions can still misdirect a later run.

Next step: Thorsten commissions a targeted intake update. Update both passages and the affected evidence bindings, then independently review the resulting series. Preserve all 17 requirements, 12 acceptance criteria, delivery order and TinyPl0 release evidence. The TinyCalc preflight remains required.

## Geprüfte Ziele / Reviewed targets

| Ziel / Target | Einordnung / Disposition |
| --- | --- |
| Constitution 002 | Historischer Abschluss / Historical completion |
| Terminal.Gui 003 | Migration und Nachweisgrenzen beibehalten / Retain migration and evidence limits |
| Funktionsabnahme 006 | Vertrag, Regression und historische Abnahme erhalten / Preserve contract, regressions and historical acceptance |
| A11Y | Nach 006, automatisierte und native Nachweise getrennt / Follows 006, separates automated and native evidence |
| Rename | Nachgelagerte Umbenennung / Later rename |
| Didaktische Kommentare | Begrenzter Kommentarauftrag / Bounded comment scope |
| Secure Development Hardening | Anwendbarkeit, Umsetzung und offene Maßnahmen getrennt / Separate applicability, fulfilment and open actions |
| PL/0 | **IR151**, TinyCalc-Preflight weiterhin erforderlich / TinyCalc preflight remains required |
| Legacy-Kompatibilität | Formatreferenzen, Herkunft und Eingabegrenzen / Format references, provenance and input limits |
| Formelkopie und Tabellenoperationen | Kopieren, Referenzen, Persistenz und Regression / Copy, references, persistence and regression |
| Sandbox-Härtung | Aktuelle Runtime, alter Build separat, eigene Wurzel / Current runtime, historical build kept separate, independent root |
| RL-SE 004 | Historische Selbstprüfung / Historical self-assessment |
| GSDB 005 | Historischer Prüfauftrag / Historical review scope |

## Nachweisgrenze und nächster Schritt

Der frühere Review `9b53f8f0-b268-4f75-a716-b8db0fb6eac0` bleibt im [Archiv](../../series-archive/tinycalc-delivery/20261205-net11-csharp15-review-superseded/README.md). Der neue Nachweis bindet den aktuellen Manifest- und Zielstand. Die Vorprüfungen in Bash und PowerShell bestätigen die Quellen- und Receipt-Bindungen, die Rollen und Sammlungen nach Schema 2.0 sowie 13 Ziele, vier Wurzeln und neun gerichtete Abhängigkeiten. Migration, Funktionsabnahme, A11Y und Rename behalten ihre Reihenfolge.

Feature 007: T001 verlangt die dokumentierte Owner-Prüfung von Spec, Plan und Tasks sowie einen ausdrücklichen Umsetzungsauftrag. T002 bindet den aktuellen Serienreview und überprüft die Quellen nochmals. Für T003 muss die Planung nach dem Wechsel auf `net11.0` und C# 15 überprüft werden. Der Feature-Plan nennt noch `net10.0`. Das A11Y-Lastenheft selbst bindet C#/.NET ohne feste Versionsnummer. Die 60 Aufgaben bleiben offen.

NIST SSDF und CWE Top 25 gelten für Quellen- und Nachweisintegrität. Produktbezogene neue Tests und Nachweise sind für diese Dokumentenprüfung N/A. Produktänderungen oder ein Release lösen deren Neubewertung aus. Anwendbare WCAG-2.2-AA-Regeln und die native Prüfung mit Hilfsmitteln bleiben Teil des späteren Feature-Nachweises.

## Evidence boundary and next step

The archived review remains bound to its earlier revision. The new record binds the current manifest and all 13 targets. Bash and PowerShell verified the source and receipt bindings, schema 2.0 roles and collections, four roots and nine directed dependencies. The migration, functional acceptance, accessibility and rename sequence is unchanged.

Feature 007 requires the owner to review the specification, plan and tasks and explicitly authorize implementation under T001. T002 binds the current series review and rechecks the sources. The feature plan still names `net10.0`; T003 needs a toolchain check after the switch to `net11.0` and C# 15. The accessibility intake leaves the C#/.NET version open. All 60 tasks remain open.

NIST SSDF and CWE Top 25 apply to source and evidence integrity. New product tests and product evidence are N/A for this document review. Reassess them on product changes or release. Applicable WCAG 2.2 AA criteria and native assistive technology checks remain part of future feature evidence.

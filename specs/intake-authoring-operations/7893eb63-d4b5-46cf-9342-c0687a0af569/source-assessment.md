# Quellenbewertung / Source assessment

## Deutsch

Auftrag: genehmigte lokale Receipt-Lineage-Reparatur vom 30.11.2026.
Basis: `d9ab83cfc9a189a7b6f67dfb14fcd9ccf1d5541d`.
Ein Receipt ist ein Herkunftsnachweis; Supersession bezeichnet die belegte
Ablösung eines Vorgängers. Alle 13 Intake-Texte und IDs bleiben erhalten.
Ein Hash ist ein Inhaltsfingerabdruck. Alte und neue Fingerabdrücke stehen
in baseline.json und lineage.json neben diesem Bericht.

| Quelle | Gebundener Altstand | Fachliche Bewertung und Behandlung |
|---|---|---|
| Assurance-Evidenzvertrag | `17660cff9daf059f475d5446d6558a930df6147e` | Der Diff ergänzt bei akzeptierten Risiken scope/rationale, gültiges noch nicht abgelaufenes UTC-reviewDue und vollständige assessmentIds-Zuordnung für ReadyWithAcceptedRisks. Das präzisiert spätere Governance-Evidence, ohne A11Y-Funktion oder Abnahme zu erweitern. Drei Bindungen erneuern; im Feature-007-Abgleich bedingte Nachweisregel prüfen. Keine Risikoannahme in diesem Lauf. |
| AGENTS.md | `dc5d64a277bb5fb1adb833247c1b79ad1feacbd3` | Verbindlicher Einstieg und Verlagerung der Detailregeln nach docs/agent-guidance.md; veröffentlichte Preset-Stände fortgeschrieben. Beide Dokumente wurden gelesen. Eine PL/0-Quellenbindung erneuern; keine PL/0-Implementierungs- oder Lieferfreigabe. |
| README.md | `3b859ce74e95d6440c24a48817f1cf780fd8c605` | Routing-/Autonomous-Integrationshinweise sowie Trennung von SDK 11 für Build und net10.0 für Ausführung/Tests. Zwei Bindungen erneuern. Keine neue Runtimewahl und kein Upgrade durch diesen Auftrag; Ausführungsvorprüfung bleibt Pflicht. |

Es wurden genau sechs abweichende Quellenbindungen in fünf Receipts gefunden.
Alle weiteren ursprünglichen Quellen bleiben mit ihren Hashes und relativer
Reihenfolge erhalten. Zwei unmittelbare Vorgängerquellen werden vorangestellt:
bytegleiches Intake-Archiv und eingefrorenes aktuelles Receipt. Das letztere
bewahrt auch die vollständige historische Quellenkette.

Die aktuelle Validator-Fassung 0.3.14 weist gleiche physische Dateien für
Vorgänger und Archiv explizit zurück; der installierte Lifecycle-Test enthält
diesen Negativfall. Deshalb keine Validatoränderung und kein Downgrade.
Jeder neue Vorgänger-Snapshot und seine Archivkopie sind getrennte Dateien mit
gleichen Bytes. Historische Receipts werden nicht passend umgeschrieben.

Keine zusätzlichen ungeklärten Quellenabweichungen oder neuen fachlichen
Produktpflichten festgestellt. NIST SSDF/CWE Top 25 gelten für Quellen- und
Evidenzintegrität. Produkt-ASVS, Zero Trust und Produkt-AI-SBOM sind für diesen
lokalen Dokumentenauftrag N/A; bei Dienst-/KI-/Architekturänderung neu prüfen.
SBOM/VEX/SLSA bleiben spätere Produkt-/Artefaktpflichten. Keine neue
rechtliche Bewertung. Produkt-TDD/Coverage N/A ohne Produktcodeänderung,
Trigger Codeänderung; Governance-Validatoren und Negativfälle werden geprüft.

## English

This assessment implements the authorized local receipt repair at the exact
revision above. A receipt records origin; supersession binds a predecessor;
a hash fingerprints content. Preserve all thirteen intake texts and identities.
The adjacent baseline and lineage files record old/new hashes.

The Assurance contract adds accepted-risk scope/rationale, valid unexpired UTC
reviewDue and full assessmentIds coverage for ReadyWithAcceptedRisks. Rebind
three sources and check this conditional evidence rule in Feature 007 without
accepting any risk or adding product scope. AGENTS moves detailed guidance into
docs/agent-guidance.md and refreshes preset references; both were read. Rebind
one PL/0 source without execution authority. README updates integration notes
and distinguishes SDK 11 from the net10.0 runtime; rebind two sources without
selecting or upgrading a runtime.

Exactly six source bindings drift across five receipts. Preserve every other
original source/hash and relative order, preceded by the immediate byte-identical
intake archive and frozen receipt. The latter preserves historical provenance.

Installed 0.3.14 lifecycle tests deliberately reject aliased predecessor/archive
files. Use separate files with identical bytes; change no validator or historical
receipt and perform no downgrade. No unexplained source drift or new functional
product requirement was found.

SSDF/CWE govern integrity. Product ASVS/Zero Trust/AI-SBOM are N/A for this local
document work and are reassessed for changed service/AI/architecture scope.
Retain later product supply-chain duties; make no legal or risk decision.
Product TDD/coverage are N/A without product changes; governance fixtures remain
mandatory. All product scope, acceptance and lifecycle boundaries remain.

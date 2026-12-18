Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$RepositoryRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../..'))
$Validator = Join-Path $RepositoryRoot 'scripts/validate-gsdb-intensive-review.ps1'
$ValidFixture = Join-Path $PSScriptRoot 'valid-assessment.json'
$ProductionAssessment = Join-Path $RepositoryRoot 'docs/security/gsdb-intensive-review/evidence-matrix.json'
$FixtureRoot = Join-Path ([IO.Path]::GetTempPath()) (
    'tinycalc-gsdb-fixtures-{0}' -f [guid]::NewGuid())
$Utf8NoBom = [Text.UTF8Encoding]::new($false)

function Copy-GsdbFixture {
    param(
        [Parameter(Mandatory)][string]$Name,
        [Parameter(Mandatory)][scriptblock]$Mutate
    )

    $Document = Get-Content -LiteralPath $ValidFixture -Raw |
        ConvertFrom-Json -AsHashtable -Depth 100
    & $Mutate $Document
    $Target = Join-Path $FixtureRoot "${Name}.json"
    # ConvertTo-Json folgt auf Windows der Plattform-Zeilenendung. Fixtures
    # müssen den produktiven LF-Vertrag trotzdem auf jedem Runner erfüllen.
    # ConvertTo-Json follows the platform newline on Windows. Fixtures must
    # still meet the production LF contract on every runner.
    $Json = ($Document | ConvertTo-Json -Depth 100).Replace("`r`n", "`n").Replace("`r", "`n")
    [IO.File]::WriteAllText($Target, ($Json + "`n"), $Utf8NoBom)
    return $Target
}

function Get-GsdbFixtureHash {
    param([Parameter(Mandatory)][string]$Path, [switch]$Binary)
    $Bytes = [IO.File]::ReadAllBytes($Path)
    if (-not $Binary) {
        $Utf8 = [Text.UTF8Encoding]::new($false, $true)
        $Text = $Utf8.GetString($Bytes).Replace("`r`n", "`n").Replace("`r", "`n")
        $Bytes = [Text.UTF8Encoding]::new($false).GetBytes($Text)
    }
    return [Convert]::ToHexString([Security.Cryptography.SHA256]::HashData($Bytes)).ToLowerInvariant()
}

function Copy-GsdbProductionAssessment {
    param(
        [Parameter(Mandatory)][string]$Name,
        [Parameter(Mandatory)][scriptblock]$Mutate
    )

    $Document = Get-Content -LiteralPath $ProductionAssessment -Raw |
        ConvertFrom-Json -AsHashtable -Depth 100
    # DE/EN: Rebind only the synthetic negative-test copy to the currently installed
    # payload. The dated production assessment remains immutable historical evidence.
    foreach ($Source in $Document.sourceInventory) {
        $BoundPath = Join-Path $RepositoryRoot ([string]$Source.path)
        $Source.normalizedSha256 = Get-GsdbFixtureHash -Path $BoundPath -Binary:($Source.sourceClass -eq 'ManagedBinary')
    }
    $Installed = Get-Content -LiteralPath (Join-Path $RepositoryRoot '.specify/presets/.registry') -Raw |
        ConvertFrom-Json -AsHashtable -Depth 100
    foreach ($Preset in $Document.presetAssessments) {
        $Preset.version = [string]$Installed.presets[$Preset.presetId].version
    }
    & $Mutate $Document
    $Target = Join-Path $FixtureRoot "production-${Name}.json"
    $Json = ($Document | ConvertTo-Json -Depth 100).Replace("`r`n", "`n").Replace("`r", "`n")
    [IO.File]::WriteAllText($Target, ($Json + "`n"), $Utf8NoBom)
    return $Target
}

function Assert-GsdbFailure {
    param(
        [Parameter(Mandatory)][string]$Assessment,
        [Parameter(Mandatory)][string]$ExpectedCode,
        [string]$ValidationRoot = $RepositoryRoot
    )

    $Output = @(
        & pwsh -NoProfile -File $Validator -Action Validate `
            -Assessment $Assessment -RepositoryRoot $ValidationRoot 2>&1
    )
    $ExitCode = $LASTEXITCODE
    if ($ExitCode -eq 0) {
        throw "Expected non-zero for ${ExpectedCode}."
    }
    $Text = $Output -join "`n"
    if ($Text -notmatch "^${ExpectedCode}:") {
        throw "Expected ${ExpectedCode}; output was: $Text"
    }
    $OtherCode = [regex]::Match($Text, 'GSDB[0-9]{3}').Value
    if ($OtherCode -cne $ExpectedCode) {
        throw "Expected only ${ExpectedCode}; observed ${OtherCode}."
    }
}

New-Item -ItemType Directory -Path $FixtureRoot | Out-Null
try {
    $Missing = Join-Path $FixtureRoot 'missing.json'
    Assert-GsdbFailure -Assessment $Missing -ExpectedCode 'GSDB001'

    $Fixtures = [ordered]@{}
    $Fixtures.GSDB002 = Copy-GsdbFixture -Name 'unsafe-source' -Mutate {
        param($Document)
        $Document.sourceInventory[0].normalizedSha256 =
            ([string]$Document.sourceInventory[0].normalizedSha256).ToUpperInvariant()
    }
    $Fixtures.GSDB003 = Copy-GsdbFixture -Name 'unknown-id' -Mutate {
        param($Document)
        $Document.checklistRows[0].id = 'CL-99-99'
    }
    $Fixtures.GSDB004 = Copy-GsdbFixture -Name 'compendium-mismatch' -Mutate {
        param($Document)
        $Document.fixtureCanonicalBlock = 'canonical'
        $Document.fixtureCompendiumBlock = 'different'
    }
    $Fixtures.GSDB005 = Copy-GsdbFixture -Name 'missing-learning-stage' -Mutate {
        param($Document)
        $Document.checklistRows[0].Remove('learningStage')
    }
    $Fixtures.GSDB006 = Copy-GsdbFixture -Name 'unsupported-positive' -Mutate {
        param($Document)
        $Document.checklistRows[0].evidence = @()
    }
    $Fixtures.GSDB007 = Copy-GsdbFixture -Name 'fabricated-human-approval' -Mutate {
        param($Document)
        $Document.checklistRows[0].humanOnly = $true
    }
    $Fixtures.GSDB008 = Copy-GsdbFixture -Name 'missing-preset' -Mutate {
        param($Document)
        $Document.presetAssessments = @()
        $Document.fixtureExpectedPresetIds = @('security-governance')
    }
    $Fixtures.GSDB009 = Copy-GsdbFixture -Name 'missing-finding-link' -Mutate {
        param($Document)
        $Document.checklistRows[0].findingIds = @('GSDB-FINDING-001')
        $Document.findings = @()
    }
    $Fixtures.GSDB010 = Copy-GsdbFixture -Name 'summary-drift' -Mutate {
        param($Document)
        $Document.summary = @{ checklistTotal = 2 }
    }

    foreach ($Pair in $Fixtures.GetEnumerator()) {
        Assert-GsdbFailure -Assessment $Pair.Value -ExpectedCode $Pair.Key
    }

    $UnsafeEvidence = Copy-GsdbProductionAssessment -Name 'absolute-evidence' -Mutate {
        param($Document)
        $Document.checklistRows[0].evidence[0].path = '/tmp/not-repository-evidence'
    }
    Assert-GsdbFailure -Assessment $UnsafeEvidence -ExpectedCode 'GSDB001'

    foreach ($UnsafePath in @('../outside.json', 'C:/outside.json', 'docs\outside.json')) {
        $UnsafeSource = Copy-GsdbFixture -Name ('unsafe-path-' + [guid]::NewGuid()) -Mutate {
            param($Document)
            $Document.sourceInventory[0].path = $UnsafePath
        }
        Assert-GsdbFailure -Assessment $UnsafeSource -ExpectedCode 'GSDB002'
    }

    $SymlinkRoot = Join-Path $FixtureRoot 'symlink-root'
    New-Item -ItemType Directory -Path $SymlinkRoot | Out-Null
    New-Item -ItemType SymbolicLink -Path (Join-Path $SymlinkRoot 'linked-source.json') `
        -Target (Join-Path $RepositoryRoot 'docs/secure-development/baseline-manifest.json') | Out-Null
    $SymlinkSource = Copy-GsdbFixture -Name 'symlink-boundary' -Mutate {
        param($Document)
        $Document.sourceInventory[0].path = 'linked-source.json'
    }
    Assert-GsdbFailure -Assessment $SymlinkSource -ExpectedCode 'GSDB002' `
        -ValidationRoot $SymlinkRoot

    $PlaceholderLocator = Copy-GsdbProductionAssessment -Name 'placeholder-locator' -Mutate {
        param($Document)
        $Document.checklistRows[0].evidence[0].locator = 'Evidence for CL-01-01'
    }
    Assert-GsdbFailure -Assessment $PlaceholderLocator -ExpectedCode 'GSDB006'

    $MissingLocator = Copy-GsdbProductionAssessment -Name 'missing-locator-target' -Mutate {
        param($Document)
        $Document.checklistRows[0].evidence[0].locator = 'definitely-missing-locator-target'
    }
    Assert-GsdbFailure -Assessment $MissingLocator -ExpectedCode 'GSDB006'

    foreach ($LocatorCase in @(
        @{ Name = 'json-locator'; Row = 'CL-01-03'; Path = 'docs/security/sbom/tinycalc-terminalgui.spdx.json' },
        @{ Name = 'script-locator'; Row = 'CL-10-06'; Path = 'scripts/scan-agent-secrets.ps1' },
        @{ Name = 'registry-locator'; Row = 'CL-12-06'; Path = '.specify/presets/.registry' }
    )) {
        $InvalidLocator = Copy-GsdbProductionAssessment -Name $LocatorCase.Name -Mutate {
            param($Document)
            $TargetRow = $Document.checklistRows | Where-Object id -CEQ $LocatorCase.Row | Select-Object -First 1
            $TargetEvidence = $TargetRow.evidence | Where-Object path -CEQ $LocatorCase.Path | Select-Object -First 1
            $TargetEvidence.locator = 'definitely-missing-exact-locator'
            $TargetEvidence.supports.de = "$($TargetRow.id) bindet $($TargetEvidence.path) an definitely-missing-exact-locator."
            $TargetEvidence.supports.en = "$($TargetRow.id) binds $($TargetEvidence.path) at definitely-missing-exact-locator."
        }
        Assert-GsdbFailure -Assessment $InvalidLocator -ExpectedCode 'GSDB006'
    }

    $UnboundEvidence = Copy-GsdbProductionAssessment -Name 'unbound-evidence' -Mutate {
        param($Document)
        $Document.checklistRows[0].evidence[0].path = 'README.md'
        $Document.checklistRows[0].evidence[0].locator = '# TinyCalc'
        $Document.checklistRows[0].evidence[0].supports.de = 'CL-01-01 bindet README.md an # TinyCalc.'
        $Document.checklistRows[0].evidence[0].supports.en = 'CL-01-01 binds README.md at # TinyCalc.'
    }
    Assert-GsdbFailure -Assessment $UnboundEvidence -ExpectedCode 'GSDB006'

    $StaleEvidence = Copy-GsdbProductionAssessment -Name 'stale-positive-evidence' -Mutate {
        param($Document)
        $ThreatSource = $Document.sourceInventory | Where-Object path -CEQ 'docs/security/threat-model.md' | Select-Object -First 1
        $ThreatSource.freshness = 'Stale'
    }
    Assert-GsdbFailure -Assessment $StaleEvidence -ExpectedCode 'GSDB006'

    $AvailabilityDrift = Copy-GsdbProductionAssessment -Name 'availability-freshness-drift' -Mutate {
        param($Document)
        $Document.checklistRows[0].evidence[0].freshness = 'Planned'
    }
    Assert-GsdbFailure -Assessment $AvailabilityDrift -ExpectedCode 'GSDB006'

    $StaleFeatureBinding = Copy-GsdbProductionAssessment -Name 'stale-feature-heading' -Mutate {
        param($Document)
        $TargetRow = $Document.checklistRows | Where-Object id -CEQ 'CL-01-02' | Select-Object -First 1
        $TargetEvidence = $TargetRow.evidence | Where-Object path -CEQ 'docs/security/asvs-verification.md' | Select-Object -First 1
        $TargetEvidence.locator = 'ASVS-Anwendbarkeit: TinyCalc Feature 003'
        $TargetEvidence.supports.de = 'CL-01-02 bindet docs/security/asvs-verification.md an ASVS-Anwendbarkeit: TinyCalc Feature 003.'
        $TargetEvidence.supports.en = 'CL-01-02 binds docs/security/asvs-verification.md at ASVS-Anwendbarkeit: TinyCalc Feature 003.'
    }
    Assert-GsdbFailure -Assessment $StaleFeatureBinding -ExpectedCode 'GSDB006'

    $GenericRationale = Copy-GsdbProductionAssessment -Name 'generic-rationale' -Mutate {
        param($Document)
        $Document.checklistRows[0].rationale.de = 'Der Kontrollpunkt CL-01-01 ist allgemein bewertet.'
        $Document.checklistRows[0].rationale.en = 'The control CL-01-01 is assessed generically.'
    }
    Assert-GsdbFailure -Assessment $GenericRationale -ExpectedCode 'GSDB005'

    $GenericSupport = Copy-GsdbProductionAssessment -Name 'generic-support' -Mutate {
        param($Document)
        $Document.checklistRows[0].evidence[0].supports.de = 'Der Locator CL-01-01 in constitution.md dokumentiert den aktuellen Teilnachweis.'
        $Document.checklistRows[0].evidence[0].supports.en = 'The locator CL-01-01 in constitution.md records the current evidence.'
    }
    Assert-GsdbFailure -Assessment $GenericSupport -ExpectedCode 'GSDB006'

    $PresetDrift = Copy-GsdbProductionAssessment -Name 'preset-semantic-drift' -Mutate {
        param($Document)
        $Document.presetAssessments[0].mappedGateIds = @('GSDB-GATE-001')
    }
    Assert-GsdbFailure -Assessment $PresetDrift -ExpectedCode 'GSDB008'

    $PresetChecklistDrift = Copy-GsdbProductionAssessment -Name 'preset-checklist-drift' -Mutate {
        param($Document)
        $Document.presetAssessments[0].mappedChecklistIds = @($Document.presetAssessments[0].mappedChecklistIds | Select-Object -Skip 1)
    }
    Assert-GsdbFailure -Assessment $PresetChecklistDrift -ExpectedCode 'GSDB008'

    # DE: Der optionale Pilot darf weder fehlen noch Sicherheitswirkung vortäuschen.
    # EN: The optional pilot must neither disappear nor imply security effectiveness.
    $MissingStatistics = Copy-GsdbProductionAssessment -Name 'missing-statistics-preset' -Mutate {
        param($Document)
        $Document.presetAssessments = @($Document.presetAssessments | Where-Object presetId -ne 'project-statistics-governance')
    }
    Assert-GsdbFailure -Assessment $MissingStatistics -ExpectedCode 'GSDB001'
    foreach ($Mutation in @('Version', 'Priority', 'ControlClaim', 'StandardMatrix')) {
        $StatisticsDrift = Copy-GsdbProductionAssessment -Name "statistics-$Mutation" -Mutate {
            param($Document)
            $Preset = $Document.presetAssessments | Where-Object presetId -eq 'project-statistics-governance'
            switch ($Mutation) {
                'Version' { $Preset.version = '0.0.0' }
                'Priority' { $Preset.priority = 91 }
                'ControlClaim' { $Preset.mappedChecklistIds = @('CL-01-01') }
                'StandardMatrix' { $Preset.standardMatrixMember = $false }
            }
        }
        Assert-GsdbFailure -Assessment $StatisticsDrift -ExpectedCode 'GSDB008'
    }

    # DE: Ein Patch-Upgrade erneuert konkrete Bindungen, nicht die Fehlertoleranz.
    # EN: A patch upgrade refreshes exact bindings, not validation tolerance.
    foreach ($OldSource in @(
        @{ Path = '.specify/presets/intake-authoring-governance/preset.yml'; Hash = '647920968d4f49290b0b04ed3a7cd3381f0303d21de224c02ed8351c961441ff' },
        @{ Path = '.specify/presets/intake-authoring-governance/preset.yml'; Hash = '3c934d29268fd284aa8641b491d6725cda54480c19065482dc7d270bf27f0186' },
        @{ Path = '.specify/presets/.registry'; Hash = '2186bf44b3ef1f7f425b9c4da9d53133a66099af11b8818bbcedb7a0152429d6' }
    )) {
        $StaleAuthoringSource = Copy-GsdbProductionAssessment -Name ('authoring-source-' + [guid]::NewGuid()) -Mutate {
            param($Document)
            $Source = $Document.sourceInventory | Where-Object path -CEQ $OldSource.Path
            $Source.normalizedSha256 = $OldSource.Hash
        }
        Assert-GsdbFailure -Assessment $StaleAuthoringSource -ExpectedCode 'GSDB002'
    }
    foreach ($WrongVersion in @('0.3.4', '0.3.6', '99.0.0')) {
        $AuthoringVersionDrift = Copy-GsdbProductionAssessment -Name "authoring-version-$WrongVersion" -Mutate {
            param($Document)
            $Preset = $Document.presetAssessments | Where-Object presetId -CEQ 'intake-authoring-governance'
            $Preset.version = $WrongVersion
        }
        Assert-GsdbFailure -Assessment $AuthoringVersionDrift -ExpectedCode 'GSDB008'
    }

    # DE: Die Model-Routing-Aktualisierung erneuert genau Manifest und Registry.
    # EN: The Model Routing update refreshes exactly the manifest and registry bindings.
    foreach ($OldRoutingSource in @(
        @{ Path = '.specify/presets/model-routing-governance/preset.yml'; Hash = '9e1165e8178d05fef4c989c991ce138ad0a202e1c3f830dc2d8e1b75c0579bbc' },
        @{ Path = '.specify/presets/.registry'; Hash = '359189d3d3a98e7025eb6621c21f30ea9a30f31a45e4a9849cfbda1625bbc2be' },
        @{ Path = '.specify/presets/model-routing-governance/preset.yml'; Hash = '76e85056a99d016ebf46dd55c429c2f62357682ea9036a0da9d69656a4d28a79' },
        @{ Path = '.specify/presets/.registry'; Hash = '2d09ef81f8ccc904cbfde5ec113eb2f65db8991cff5617de99c1d9950d5cb4eb' },
        @{ Path = '.specify/presets/model-routing-governance/preset.yml'; Hash = '547f47c5377f2eb7df32cbdc5099376d6a0342065572b280aaf330dd32fd10ba' },
        @{ Path = '.specify/presets/.registry'; Hash = '0812b128211f98ca2c9bb0ec10c2dd288701efaa99add2b6ac8ba9e672848860' }
    )) {
        $StaleRoutingSource = Copy-GsdbProductionAssessment -Name ('model-routing-source-' + [guid]::NewGuid()) -Mutate {
            param($Document)
            $Source = $Document.sourceInventory | Where-Object path -CEQ $OldRoutingSource.Path
            $Source.normalizedSha256 = $OldRoutingSource.Hash
        }
        Assert-GsdbFailure -Assessment $StaleRoutingSource -ExpectedCode 'GSDB002'
    }
    foreach ($WrongVersion in @('0.1.7', '0.2.0', '0.2.1', '0.2.2', '99.0.0')) {
        $RoutingVersionDrift = Copy-GsdbProductionAssessment -Name "model-routing-version-$WrongVersion" -Mutate {
            param($Document)
            $Preset = $Document.presetAssessments | Where-Object presetId -CEQ 'model-routing-governance'
            $Preset.version = $WrongVersion
        }
        Assert-GsdbFailure -Assessment $RoutingVersionDrift -ExpectedCode 'GSDB008'
    }

    # DE: Alle vierzehn unmittelbar vorigen Pins und Hashes bleiben blockiert.
    # EN: Reject all fourteen immediately preceding package bindings independently.
    foreach ($PreviousReadmePatch in @(
        @{ Id = 'a11y-governance'; Version = '0.4.4'; Hash = '0db2a88252d66e1be151e7caa7c52059c281dd1a2c508ab78c08fda37b36dfdb' },
        @{ Id = 'agent-parity-governance'; Version = '0.4.3'; Hash = 'd28d185d43b97e77e9a305c06077c2d0a188d3d2690dcf9142dc75bc4530037d' },
        @{ Id = 'architecture-governance'; Version = '0.6.3'; Hash = '112898032d8a9d355969ff2fa5c06317c62afaffa7840c33668cfd4e89cfbd60' },
        @{ Id = 'autonomous-run-governance'; Version = '0.4.5'; Hash = 'fa7ce019ccef73f1ad6280bfe2c61fb6d6ad013a087fb0191ae8c18cccc46d7b' },
        @{ Id = 'cross-platform-governance'; Version = '0.2.3'; Hash = '99bdc11457d0973f665747fe177e1cd555105a8a293f6a8cf8f2e54582aa0855' },
        @{ Id = 'intake-authoring-governance'; Version = '0.3.8'; Hash = '420ab9b5719dc09e1bd1eb72997ddec3e4928f92ca1ddfff432c3e06d245fd9a' },
        @{ Id = 'intake-review-governance'; Version = '0.2.5'; Hash = 'bdac2fc991c96e39b70be971c88389eb8139775d32de1d7dc78b2a91e23a34e7' },
        @{ Id = 'intake-sequencing-governance'; Version = '0.2.9'; Hash = '72b8c723b81f3d5642f1911f4e26a7b775e56a44f3c0820a4db8362dccee2002' },
        @{ Id = 'isaqb-architecture-governance'; Version = '0.2.3'; Hash = '291629f00c99520b041b695cd18d923f79e143d9ab2794c7a57263cc5163f4cc' },
        @{ Id = 'model-routing-governance'; Version = '0.1.5'; Hash = '30bde60c4822d548a4846f6a273af22b7426b9d37717633b06553a7ef2309d77' },
        @{ Id = 'parallel-autonomous-run-governance'; Version = '0.2.7'; Hash = '6b890a1df6ce330f476d9ec46cf9e7082b9cbb5b1e8875474d8bb039ddc7843b' },
        @{ Id = 'project-statistics-governance'; Version = '0.1.1'; Hash = '0b1e4c295c5d0c8ee50aa6efccc65014833d01b77d1e2ab365c77ac51cb40dee' },
        @{ Id = 'secure-development-assurance-governance'; Version = '0.1.5'; Hash = 'e1da9c3b3d3ed91da31d34129db390564d1a3004095aa374a104b5cdec2ce7c7' },
        @{ Id = 'security-governance'; Version = '0.7.2'; Hash = '911d2779d99a457e3433f712542cd2b0e2f68fcff2529772b9938da6e11425fb' }
    )) {
        $StaleHash = Copy-GsdbProductionAssessment -Name ($PreviousReadmePatch.Id + '-oct24-old-hash') -Mutate {
            param($Document)
            $Source = $Document.sourceInventory | Where-Object sourceId -CEQ ('PRESET-' + $PreviousReadmePatch.Id)
            $Source.normalizedSha256 = $PreviousReadmePatch.Hash
        }
        Assert-GsdbFailure -Assessment $StaleHash -ExpectedCode 'GSDB002'
        $StaleVersion = Copy-GsdbProductionAssessment -Name ($PreviousReadmePatch.Id + '-oct24-old-version') -Mutate {
            param($Document)
            $Preset = $Document.presetAssessments | Where-Object presetId -CEQ $PreviousReadmePatch.Id
            $Preset.version = $PreviousReadmePatch.Version
        }
        Assert-GsdbFailure -Assessment $StaleVersion -ExpectedCode 'GSDB008'
    }

    # DE: Alle vierzehn unmittelbar vorigen Pins und Hashes bleiben blockiert.
    # EN: Reject all fourteen immediately preceding package bindings independently.
    foreach ($PreviousReadmePatch in @(
        @{ Id = 'a11y-governance'; Version = '0.4.3'; Hash = 'abed4e64a34853417674c8403a660daa8b97606b42782be404f0d5faa3347c10' },
        @{ Id = 'agent-parity-governance'; Version = '0.4.2'; Hash = '33ab3c1bd99a5069af5c0006899c26476d0cabd868bd7ac55659bdd4e4794952' },
        @{ Id = 'architecture-governance'; Version = '0.6.2'; Hash = '36d56d00fb827997fec0b1cca6b6989207f458e6a4ad66b1572caa205b8a4d8a' },
        @{ Id = 'autonomous-run-governance'; Version = '0.4.4'; Hash = 'bee76630e08942fd07776e3c7c6fff0f7b370391f95398cb7e5e50a721c7c6a9' },
        @{ Id = 'cross-platform-governance'; Version = '0.2.2'; Hash = '9eff272453e338884da0c695fe79d56ec074e83661d95cccced8800b3337a64e' },
        @{ Id = 'intake-authoring-governance'; Version = '0.3.7'; Hash = '3ece036a3aa5921a70501f3ba846e38dfaa8ff3505e79aabc2f6db679c44bcaa' },
        @{ Id = 'intake-review-governance'; Version = '0.2.4'; Hash = '72c9e3967464db4b1ddd0aba9deedcd7a9772abf55bbc1fa0a7c7adefffde732' },
        @{ Id = 'intake-sequencing-governance'; Version = '0.2.8'; Hash = '7b8beec23acf1b99d0fc0e628ebad50770cece065bff4f8594c527f3cfb9d11b' },
        @{ Id = 'isaqb-architecture-governance'; Version = '0.2.2'; Hash = '9f349a98c20f5200ec2cb50f9b18c2bee2cbfa48e7b7b5e643cd6970ac865eb9' },
        @{ Id = 'model-routing-governance'; Version = '0.1.4'; Hash = 'a06eee81c3988b9ef617e131370c2522f4d4f8847c6dcfed833f465ed479fd0e' },
        @{ Id = 'parallel-autonomous-run-governance'; Version = '0.2.6'; Hash = '70af07aa51506790ed99e2743ec7a51127936de0d9e82239e2b3f03716539b0d' },
        @{ Id = 'project-statistics-governance'; Version = '0.1.0'; Hash = '5359a8ef0d576fd9afb3b34a70ec41adbb665abcc29394750d5d94689037ef4c' },
        @{ Id = 'secure-development-assurance-governance'; Version = '0.1.4'; Hash = '0463ab0e9f7e6dd20a6b170706a72e28bef9aee15f971a2380dddc108c99e1f0' },
        @{ Id = 'security-governance'; Version = '0.7.1'; Hash = '50a60321c5c94bd055c83fafb24b3e81edb2209f47b0f58d18d4cf0a416358cf' }
    )) {
        $StaleHash = Copy-GsdbProductionAssessment -Name ($PreviousReadmePatch.Id + '-readme-patch-old-hash') -Mutate {
            param($Document)
            $Source = $Document.sourceInventory | Where-Object sourceId -CEQ ('PRESET-' + $PreviousReadmePatch.Id)
            $Source.normalizedSha256 = $PreviousReadmePatch.Hash
        }
        Assert-GsdbFailure -Assessment $StaleHash -ExpectedCode 'GSDB002'
        $StaleVersion = Copy-GsdbProductionAssessment -Name ($PreviousReadmePatch.Id + '-readme-patch-old-version') -Mutate {
            param($Document)
            $Preset = $Document.presetAssessments | Where-Object presetId -CEQ $PreviousReadmePatch.Id
            $Preset.version = $PreviousReadmePatch.Version
        }
        Assert-GsdbFailure -Assessment $StaleVersion -ExpectedCode 'GSDB008'
    }

    # DE: Die drei vorigen Patch-Bindungen muessen jeweils geschlossen scheitern.
    # EN: Reject each preceding patch hash and version independently.
    foreach ($OldPatch in @(
        @{ Id = 'architecture-governance'; Version = '0.6.1'; Hash = '860931928acf952882491f933f2498b4be7bf3a31cc07b4c649c23396b6a0988' },
        @{ Id = 'security-governance'; Version = '0.7.0'; Hash = '68214a39f7ebbbd949f1965dfe2ba98f960529662339abd106fa8eb366d97c4b' },
        @{ Id = 'intake-sequencing-governance'; Version = '0.2.7'; Hash = '172de02fac9360821550e719771efa419127b3b14dfae26a32a664a9607e3cbe' }
    )) {
        $StalePatchSource = Copy-GsdbProductionAssessment -Name ($OldPatch.Id + '-previous-patch-hash') -Mutate {
            param($Document)
            $Source = $Document.sourceInventory | Where-Object sourceId -CEQ ('PRESET-' + $OldPatch.Id)
            $Source.normalizedSha256 = $OldPatch.Hash
        }
        Assert-GsdbFailure -Assessment $StalePatchSource -ExpectedCode 'GSDB002'
        $StalePatchVersion = Copy-GsdbProductionAssessment -Name ($OldPatch.Id + '-previous-patch-version') -Mutate {
            param($Document)
            $Preset = $Document.presetAssessments | Where-Object presetId -CEQ $OldPatch.Id
            $Preset.version = $OldPatch.Version
        }
        Assert-GsdbFailure -Assessment $StalePatchVersion -ExpectedCode 'GSDB008'
    }

    # DE: Alle fuenf alten Release-Bindungen bleiben gesondert blockiert.
    # EN: Reject each previous release binding independently.
    foreach ($OldPreset in @(
        @{ Id = 'architecture-governance'; Version = '0.5.2'; Hash = 'e2dc16bd0a566424dadbdb14a32cae5805d23d5f72e57a3bb3b5e47821882293' },
        @{ Id = 'intake-authoring-governance'; Version = '0.3.5'; Hash = '74a5bd0afc28ab4b3a997b2831278dcd215171552cac9877095fd08176a4591f' },
        @{ Id = 'intake-review-governance'; Version = '0.2.3'; Hash = '0fe3aedc8ed9b27a9874eabe28b2f457e2de68610e80e72007871249d62327ce' },
        @{ Id = 'intake-sequencing-governance'; Version = '0.2.12'; Hash = '984f4f9157d8a3601f30853f876a38ca1a2b3a33a70d03962337423a5fd1158b' },
        @{ Id = 'intake-sequencing-governance'; Version = '0.2.6'; Hash = '8b517455df03fcb23f5e05e4a569a751fe72bedaa6932e669bbe368d00353e48' },
        @{ Id = 'security-governance'; Version = '0.6.2'; Hash = '356daaedfb3b0275c093d7e522b3e616091c1249a2622e071ae4ff690b5a239d' }
    )) {
        $StaleSource = Copy-GsdbProductionAssessment -Name ($OldPreset.Id + '-old-hash') -Mutate {
            param($Document)
            $Source = $Document.sourceInventory | Where-Object sourceId -CEQ ('PRESET-' + $OldPreset.Id)
            $Source.normalizedSha256 = $OldPreset.Hash
        }
        Assert-GsdbFailure -Assessment $StaleSource -ExpectedCode 'GSDB002'
        $StaleVersion = Copy-GsdbProductionAssessment -Name ($OldPreset.Id + '-old-version') -Mutate {
            param($Document)
            $Preset = $Document.presetAssessments | Where-Object presetId -CEQ $OldPreset.Id
            $Preset.version = $OldPreset.Version
        }
        Assert-GsdbFailure -Assessment $StaleVersion -ExpectedCode 'GSDB008'
    }
    $OldBaseline = Copy-GsdbProductionAssessment -Name 'old-baseline-version' -Mutate {
        param($Document)
        $Document.baseline.baselineVersion = '3.2.0'
    }
    Assert-GsdbFailure -Assessment $OldBaseline -ExpectedCode 'GSDB001'

    $FindingDrift = Copy-GsdbProductionAssessment -Name 'finding-reciprocity' -Mutate {
        param($Document)
        $Document.findings[0].sourceReferences = @($Document.findings[0].sourceReferences | Select-Object -Skip 1)
    }
    Assert-GsdbFailure -Assessment $FindingDrift -ExpectedCode 'GSDB009'

    $OrphanedFinding = Copy-GsdbProductionAssessment -Name 'orphaned-finding' -Mutate {
        param($Document)
        $Clone = $Document.findings[0].Clone()
        $Clone.id = 'GSDB-FINDING-999'
        $Document.findings += $Clone
    }
    Assert-GsdbFailure -Assessment $OrphanedFinding -ExpectedCode 'GSDB009'

    $DowngradedFinding = Copy-GsdbProductionAssessment -Name 'downgraded-finding' -Mutate {
        param($Document)
        $Document.findings[0].severity = 'Low'
    }
    Assert-GsdbFailure -Assessment $DowngradedFinding -ExpectedCode 'GSDB009'

    foreach ($StatusCase in @('fulfilled-severity', 'open-without-human', 'na-with-severity')) {
        $InvalidStatus = Copy-GsdbProductionAssessment -Name $StatusCase -Mutate {
            param($Document)
            switch ($StatusCase) {
                'fulfilled-severity' {
                    # Bind the negative case to a currently fulfilled row, not a historical index.
                    $FulfilledRow = $Document.checklistRows | Where-Object implementationStatus -CEQ 'Fulfilled' | Select-Object -First 1
                    if (-not $FulfilledRow) { throw 'No fulfilled mutation target.' }
                    $FulfilledRow.severity = 'Medium'
                }
                'open-without-human' {
                    $OpenRow = $Document.checklistRows | Where-Object applicability -CEQ 'Open' | Select-Object -First 1
                    $OpenRow.humanOnly = $false
                }
                'na-with-severity' {
                    $NaRow = $Document.checklistRows | Where-Object applicability -CEQ 'N/A' | Select-Object -First 1
                    $NaRow.severity = 'Medium'
                }
            }
        }
        Assert-GsdbFailure -Assessment $InvalidStatus -ExpectedCode 'GSDB005'
    }

    $SensitiveSentinel = 'sentinel-secret-value'
    $InvalidActionOutput = @(
        & pwsh -NoProfile -File $Validator -Action $SensitiveSentinel `
            -Assessment $ValidFixture -RepositoryRoot $RepositoryRoot 2>&1
    )
    if ($LASTEXITCODE -eq 0 -or
        ($InvalidActionOutput -join "`n") -cne 'GSDB001: unsupported action.' -or
        ($InvalidActionOutput -join "`n").Contains($SensitiveSentinel)) {
        throw 'Invalid action handling is not stable and redacted.'
    }

    & pwsh -NoProfile -File $Validator -Action Validate `
        -Assessment $ValidFixture -RepositoryRoot $RepositoryRoot
    if ($LASTEXITCODE -ne 0) {
        throw 'The smallest valid helper fixture did not pass.'
    }
}
finally {
    Remove-Item -LiteralPath $FixtureRoot -Recurse -Force -ErrorAction SilentlyContinue
}

Write-Output 'PASS: PowerShell fixtures cover GSDB001 through GSDB010.'

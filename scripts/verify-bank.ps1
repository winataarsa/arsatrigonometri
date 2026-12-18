param(
    [int]$Batch = 0
)

$ErrorActionPreference = 'Stop'
$rootDir = Split-Path -Parent $PSScriptRoot
$dataDir = Join-Path $rootDir 'data'

$expectedBatchSpecs = @{
    1 = @{ idStart = 1;   idEnd = 60;  topics = @(1, 2);  L1 = 12; L2 = 30; L3 = 18; diagTotal = 17; diagL1 = 4; diagL2 = 8;  diagL3 = 5 }
    2 = @{ idStart = 61;  idEnd = 120; topics = @(3, 4);  L1 = 12; L2 = 30; L3 = 18; diagTotal = 20; diagL1 = 4; diagL2 = 10; diagL3 = 6 }
    3 = @{ idStart = 121; idEnd = 180; topics = @(5, 6);  L1 = 12; L2 = 30; L3 = 18; diagTotal = 15; diagL1 = 3; diagL2 = 8;  diagL3 = 4 }
    4 = @{ idStart = 181; idEnd = 240; topics = @(7, 8);  L1 = 12; L2 = 30; L3 = 18; diagTotal = 11; diagL1 = 2; diagL2 = 6;  diagL3 = 3 }
    5 = @{ idStart = 241; idEnd = 300; topics = @(9, 10); L1 = 12; L2 = 30; L3 = 18; diagTotal = 12; diagL1 = 2; diagL2 = 6;  diagL3 = 4 }
}

$validElevationScenes = @(
    'tower-single', 'tower-two-same-side', 'tower-two-opposite',
    'flagpole-on-building', 'cliff-ship-depression', 'cliff-two-ships',
    'ladder-wall', 'kite-balloon', 'two-buildings', 'plane-ground'
)
$validDiagramTypes = @('right-triangle', 'general-triangle', 'unit-circle', 'trig-graph', 'elevation', 'bearing', 'geometry')
$validRightAt = @('bottom-left', 'bottom-right', 'top-left', 'top-right')
$validAnswers = @('A', 'B', 'C', 'D', 'E')

$errors = New-Object System.Collections.Generic.List[string]
$warnings = New-Object System.Collections.Generic.List[string]

function Check-ControlChars {
    param([string]$Text, [string]$Context)
    if ($null -eq $Text) { return }
    for ($i = 0; $i -lt $Text.Length; $i++) {
        $code = [int][char]$Text[$i]
        # Allow newline (10) in explanation/question, disallow BS(8), TAB(9), FF(12), CR(13) which signal unescaped \b \t \f \r LaTeX commands!
        if ($code -eq 8 -or $code -eq 9 -or $code -eq 12 -or $code -eq 13) {
            $errors.Add("[$Context] Contains control char 0x$($code.ToString('X2')) (likely unescaped JSON backslash before b/t/f/r in LaTeX like \beta, \tan, \theta, \frac, \right)!")
            break
        }
    }
}

function Check-LatexDollarBalance {
    param([string]$Text, [string]$Context)
    if ([string]::IsNullOrEmpty($Text)) { return }
    # Remove escaped \$
    $clean = $Text -replace '\\\$', ''
    # Remove $$ blocks first
    $doubleCount = ([regex]::Matches($clean, '\$\$')).Count
    if ($doubleCount % 2 -ne 0) {
        $errors.Add("[$Context] Unbalanced display math '$$' delimiters ($doubleCount found).")
        return
    }
    $withoutDouble = $clean -replace '\$\$', ''
    $singleCount = ([regex]::Matches($withoutDouble, '\$')).Count
    if ($singleCount % 2 -ne 0) {
        $errors.Add("[$Context] Unbalanced inline math '$' delimiters ($singleCount found).")
    }
}

function Validate-Diagram {
    param($diag, [string]$qCode)
    if ($null -eq $diag) {
        $errors.Add("[$qCode] hasDiagram is true but diagram is null.")
        return
    }
    if ($validDiagramTypes -notcontains $diag.type) {
        $errors.Add("[$qCode] Invalid diagram type: '$($diag.type)'.")
        return
    }
    if ([string]::IsNullOrWhiteSpace($diag.caption)) {
        $errors.Add("[$qCode] Diagram missing caption.")
    }

    switch ($diag.type) {
        'right-triangle' {
            if ($diag.vertices.Count -ne 3) { $errors.Add("[$qCode] right-triangle needs exactly 3 vertices.") }
            if ($validRightAt -notcontains $diag.rightAt) { $errors.Add("[$qCode] right-triangle invalid rightAt: $($diag.rightAt)") }
            if ([double]$diag.baseLength -le 0 -or [double]$diag.heightLength -le 0) {
                $errors.Add("[$qCode] right-triangle baseLength/heightLength must be > 0.")
            }
        }
        'general-triangle' {
            if ($diag.vertices.Count -ne 3) { $errors.Add("[$qCode] general-triangle needs 3 vertices.") }
            if ($diag.sidesRatio.Count -ne 3) {
                $errors.Add("[$qCode] general-triangle needs sidesRatio [c, a, b].")
            } else {
                $c = [double]$diag.sidesRatio[0]
                $a = [double]$diag.sidesRatio[1]
                $b = [double]$diag.sidesRatio[2]
                if ($a -le 0 -or $b -le 0 -or $c -le 0 -or ($a + $b -le $c) -or ($a + $c -le $b) -or ($b + $c -le $a)) {
                    $errors.Add("[$qCode] general-triangle sidesRatio [$c, $a, $b] violates triangle inequality!")
                }
            }
        }
        'unit-circle' {
            if ($null -eq $diag.angles -or $diag.angles.Count -lt 1) {
                $errors.Add("[$qCode] unit-circle needs at least 1 angle.")
            }
        }
        'trig-graph' {
            if ([double]$diag.xMax -le [double]$diag.xMin) { $errors.Add("[$qCode] trig-graph xMax must be > xMin.") }
            if ([double]$diag.yMax -le [double]$diag.yMin) { $errors.Add("[$qCode] trig-graph yMax must be > yMin.") }
            if ([double]$diag.xStep -le 0) { $errors.Add("[$qCode] trig-graph xStep must be > 0.") }
            if ($null -eq $diag.curves -or $diag.curves.Count -lt 1) { $errors.Add("[$qCode] trig-graph needs at least 1 curve.") }
        }
        'elevation' {
            if ($validElevationScenes -notcontains $diag.scene) {
                $errors.Add("[$qCode] elevation invalid scene: '$($diag.scene)'.")
            }
            if ([string]::IsNullOrWhiteSpace($diag.angle1)) {
                $errors.Add("[$qCode] elevation missing angle1.")
            }
        }
        'bearing' {
            $ptIds = @{}
            foreach ($p in $diag.points) { $ptIds[$p.id] = $true }
            foreach ($s in $diag.segments) {
                if (-not $ptIds.ContainsKey($s.from) -or -not $ptIds.ContainsKey($s.to)) {
                    $errors.Add("[$qCode] bearing segment references missing point: $($s.from) -> $($s.to)")
                }
            }
            if ($diag.bearings) {
                foreach ($b in $diag.bearings) {
                    if (-not $ptIds.ContainsKey($b.at) -or -not $ptIds.ContainsKey($b.to)) {
                        $errors.Add("[$qCode] bearing arc references missing point: $($b.at) -> $($b.to)")
                    }
                }
            }
            if ($diag.angles) {
                foreach ($ang in $diag.angles) {
                    if (-not $ptIds.ContainsKey($ang.vertex) -or -not $ptIds.ContainsKey($ang.from) -or -not $ptIds.ContainsKey($ang.to)) {
                        $errors.Add("[$qCode] bearing angle references missing point.")
                    }
                }
            }
        }
        'geometry' {
            $ptIds = @{}
            foreach ($p in $diag.points) { $ptIds[$p.id] = $true }
            if ($diag.segments) {
                foreach ($s in $diag.segments) {
                    if (-not $ptIds.ContainsKey($s.from) -or -not $ptIds.ContainsKey($s.to)) {
                        $errors.Add("[$qCode] geometry segment references missing point: $($s.from) -> $($s.to)")
                    }
                }
            }
            if ($diag.polygons) {
                foreach ($poly in $diag.polygons) {
                    foreach ($ptId in $poly.points) {
                        if (-not $ptIds.ContainsKey($ptId)) {
                            $errors.Add("[$qCode] geometry polygon references missing point: $ptId")
                        }
                    }
                }
            }
            if ($diag.circles) {
                foreach ($c in $diag.circles) {
                    if (-not $ptIds.ContainsKey($c.center)) {
                        $errors.Add("[$qCode] geometry circle references missing center: $($c.center)")
                    }
                }
            }
            if ($diag.arcs) {
                foreach ($a in $diag.arcs) {
                    if (-not $ptIds.ContainsKey($a.center)) {
                        $errors.Add("[$qCode] geometry arc references missing center: $($a.center)")
                    }
                }
            }
            if ($diag.angles) {
                foreach ($ang in $diag.angles) {
                    if (-not $ptIds.ContainsKey($ang.vertex) -or -not $ptIds.ContainsKey($ang.from) -or -not $ptIds.ContainsKey($ang.to)) {
                        $errors.Add("[$qCode] geometry angle references missing point: $($ang.vertex)/$($ang.from)/$($ang.to)")
                    }
                }
            }
        }
    }
}

$batchesToCheck = if ($Batch -gt 0) { @($Batch) } else { @(1, 2, 3, 4, 5) }
$allQuestions = New-Object System.Collections.Generic.List[object]

foreach ($bNum in $batchesToCheck) {
    $filePath = Join-Path $dataDir "batch$bNum.js"
    if (-not (Test-Path $filePath)) {
        $errors.Add("Missing file: $filePath")
        continue
    }

    $raw = Get-Content -Path $filePath -Raw -Encoding UTF8
    # Extract JSON array between first '[' and last ']'
    $firstBracket = $raw.IndexOf('[')
    $lastBracket = $raw.LastIndexOf(']')
    if ($firstBracket -lt 0 -or $lastBracket -le $firstBracket) {
        $errors.Add("batch$bNum.js does not contain a valid JSON array.")
        continue
    }
    $jsonText = $raw.Substring($firstBracket, $lastBracket - $firstBracket + 1)
    try {
        $items = $jsonText | ConvertFrom-Json
    } catch {
        $errors.Add("batch$bNum.js JSON parse error: $($_.Exception.Message)")
        continue
    }

    $spec = $expectedBatchSpecs[$bNum]
    if ($items.Count -ne 60) {
        $errors.Add("batch$bNum.js has $($items.Count) questions (expected 60).")
    }

    $bL1 = 0; $bL2 = 0; $bL3 = 0
    $bDiagTotal = 0; $bDiagL1 = 0; $bDiagL2 = 0; $bDiagL3 = 0
    $topicCounts = @{}
    $ansCounts = @{ A = 0; B = 0; C = 0; D = 0; E = 0 }

    foreach ($q in $items) {
        $allQuestions.Add($q)
        $code = if ($q.code) { $q.code } else { "ID-$($q.id)" }

        if ($q.id -lt $spec.idStart -or $q.id -gt $spec.idEnd) {
            $errors.Add("[$code] ID $($q.id) outside batch$bNum range $($spec.idStart)-$($spec.idEnd).")
        }
        $expectedCode = "TRG-{0:D3}" -f [int]$q.id
        if ($q.code -ne $expectedCode) {
            $errors.Add("[$code] Expected code '$expectedCode', got '$($q.code)'.")
        }
        if ($spec.topics -notcontains [int]$q.topicId) {
            $errors.Add("[$code] topicId $($q.topicId) invalid for batch$bNum (expected $($spec.topics -join ', ')).")
        }
        $tid = [int]$q.topicId
        if (-not $topicCounts.ContainsKey($tid)) { $topicCounts[$tid] = 0 }
        $topicCounts[$tid]++

        switch ($q.level) {
            'L1' { $bL1++ }
            'L2' { $bL2++ }
            'L3' { $bL3++ }
            default { $errors.Add("[$code] Invalid level '$($q.level)'.") }
        }

        if ([string]::IsNullOrWhiteSpace($q.question)) { $errors.Add("[$code] Empty question.") }
        if ([string]::IsNullOrWhiteSpace($q.explanation)) { $errors.Add("[$code] Empty explanation.") }
        if ([string]::IsNullOrWhiteSpace($q.indicator)) { $errors.Add("[$code] Empty indicator.") }
        if ([string]::IsNullOrWhiteSpace($q.subtopic)) { $errors.Add("[$code] Empty subtopic.") }

        Check-ControlChars $q.question "$code.question"
        Check-ControlChars $q.explanation "$code.explanation"
        Check-LatexDollarBalance $q.question "$code.question"
        Check-LatexDollarBalance $q.explanation "$code.explanation"

        if ($validAnswers -notcontains $q.answer) {
            $errors.Add("[$code] Invalid answer '$($q.answer)'.")
        } else {
            $ansCounts[$q.answer]++
        }

        $optSet = @{}
        foreach ($k in $validAnswers) {
            $val = $q.options.$k
            if ([string]::IsNullOrWhiteSpace($val)) {
                $errors.Add("[$code] Missing/empty option $k.")
            } else {
                Check-ControlChars $val "$code.options.$k"
                Check-LatexDollarBalance $val "$code.options.$k"
                $norm = ($val -replace '\s+', '').Trim()
                if ($optSet.ContainsKey($norm)) {
                    $errors.Add("[$code] Duplicate option value between $($optSet[$norm]) and ${k}: '$val'")
                } else {
                    $optSet[$norm] = $k
                }
            }
        }

        if ($q.hasDiagram -eq $true) {
            $bDiagTotal++
            if ($q.level -eq 'L1') { $bDiagL1++ }
            elseif ($q.level -eq 'L2') { $bDiagL2++ }
            elseif ($q.level -eq 'L3') { $bDiagL3++ }
            Validate-Diagram $q.diagram $code
        } else {
            if ($null -ne $q.diagram) {
                $errors.Add("[$code] hasDiagram is false but diagram object is present.")
            }
        }
    }

    foreach ($t in $spec.topics) {
        $cnt = if ($topicCounts.ContainsKey($t)) { $topicCounts[$t] } else { 0 }
        if ($cnt -ne 30) { $errors.Add("batch$bNum Topic $t has $cnt questions (expected 30).") }
    }
    if ($bL1 -ne $spec.L1) { $errors.Add("batch$bNum L1 count=$bL1 (expected $($spec.L1)).") }
    if ($bL2 -ne $spec.L2) { $errors.Add("batch$bNum L2 count=$bL2 (expected $($spec.L2)).") }
    if ($bL3 -ne $spec.L3) { $errors.Add("batch$bNum L3 count=$bL3 (expected $($spec.L3)).") }
    if ($bDiagTotal -ne $spec.diagTotal) { $errors.Add("batch$bNum diagrams=$bDiagTotal (expected $($spec.diagTotal)).") }
    if ($bDiagL1 -ne $spec.diagL1) { $errors.Add("batch$bNum diagL1=$bDiagL1 (expected $($spec.diagL1)).") }
    if ($bDiagL2 -ne $spec.diagL2) { $errors.Add("batch$bNum diagL2=$bDiagL2 (expected $($spec.diagL2)).") }
    if ($bDiagL3 -ne $spec.diagL3) { $errors.Add("batch$bNum diagL3=$bDiagL3 (expected $($spec.diagL3)).") }

    Write-Host "Batch $bNum summary: Total=$($items.Count) | L1=$bL1 L2=$bL2 L3=$bL3 | Diagrams=$bDiagTotal (L1=$bDiagL1, L2=$bDiagL2, L3=$bDiagL3) | Answers A=$($ansCounts.A) B=$($ansCounts.B) C=$($ansCounts.C) D=$($ansCounts.D) E=$($ansCounts.E)"
}

# Global checks when running all 5 batches
if ($Batch -eq 0 -and $allQuestions.Count -gt 0) {
    $idMap = @{}
    $qTextMap = @{}
    $totL1 = 0; $totL2 = 0; $totL3 = 0; $totDiag = 0
    foreach ($q in $allQuestions) {
        if ($idMap.ContainsKey($q.id)) { $errors.Add("Duplicate ID: $($q.id)") } else { $idMap[$q.id] = $true }
        $normQ = ($q.question -replace '\s+', ' ').Trim().ToLower()
        if ($qTextMap.ContainsKey($normQ)) {
            $errors.Add("Duplicate question text: TRG-$($qTextMap[$normQ]) and $($q.code)")
        } else {
            $qTextMap[$normQ] = $q.id
        }
        if ($q.level -eq 'L1') { $totL1++ } elseif ($q.level -eq 'L2') { $totL2++ } elseif ($q.level -eq 'L3') { $totL3++ }
        if ($q.hasDiagram -eq $true) { $totDiag++ }
    }
    Write-Host "========================================="
    Write-Host "GLOBAL TOTAL: $($allQuestions.Count) questions"
    Write-Host "Levels: L1=$totL1 ($([math]::Round($totL1*100/[math]::Max(1,$allQuestions.Count),1))%), L2=$totL2 ($([math]::Round($totL2*100/[math]::Max(1,$allQuestions.Count),1))%), L3=$totL3 ($([math]::Round($totL3*100/[math]::Max(1,$allQuestions.Count),1))%)"
    Write-Host "Diagrams: $totDiag ($([math]::Round($totDiag*100/[math]::Max(1,$allQuestions.Count),1))%)"
    Write-Host "========================================="
}

if ($errors.Count -gt 0) {
    Write-Host "`nERRORS FOUND ($($errors.Count)):" -ForegroundColor Red
    foreach ($e in $errors) { Write-Host "  - $e" -ForegroundColor Red }
    exit 1
} else {
    Write-Host "`nALL CHECKS PASSED WITH 0 ERRORS!" -ForegroundColor Green
    exit 0
}

param(
    [Parameter(Mandatory = $true)]
    [string] $JiraId
)

$ErrorActionPreference = 'Stop'

if ($JiraId -cnotmatch '^[A-Z][A-Z0-9_]+-[0-9]+(?:-[0-9]+)*$') {
    [Console]::Error.WriteLine("Invalid Jira issue key: $JiraId")
    exit 1
}

$storyPath = Join-Path (Join-Path (Split-Path $PSScriptRoot -Parent) 'docs') $JiraId
$requiredFiles = @(
    '01-requirements.md',
    '02-architecture.md',
    '03-design-review.md',
    '04-impl-plan.md',
    '05-implementation-summary.md',
    '06-code-review.md',
    'pipeline-state.json'
)

$missingFiles = @($requiredFiles | Where-Object {
    -not (Test-Path -LiteralPath (Join-Path $storyPath $_) -PathType Leaf)
})
if ($missingFiles.Count -gt 0) {
    foreach ($file in $missingFiles) {
        [Console]::Error.WriteLine("Missing required file: $(Join-Path $storyPath $file)")
    }
    exit 1
}

try {
    $state = Get-Content -LiteralPath (Join-Path $storyPath 'pipeline-state.json') -Raw | ConvertFrom-Json -ErrorAction Stop
} catch {
    [Console]::Error.WriteLine("Cannot read pipeline state: $($_.Exception.Message)")
    exit 1
}

if ($null -eq $state -or $null -eq $state.stages -or
    $null -eq $state.stages.'code-review' -or
    $state.stages.'code-review'.approval -cne 'approved') {
    [Console]::Error.WriteLine("Code review is not explicitly approved in pipeline-state.json.")
    exit 1
}

Write-Output "Story $JiraId passed structural validation."

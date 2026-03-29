# Publish this portfolio to GitHub (run from repo root: d:\Portfolio\GithubPages)
#
# Prerequisites:
#   1) Install Git + GitHub CLI (winget install Git.Git GitHub.cli)
#   2) Log in once:  gh auth login
#
# This script creates the GitHub repo if it does not exist yet, then pushes main.

$ErrorActionPreference = "Stop"
$gh = Join-Path ${env:ProgramFiles} "GitHub CLI\gh.exe"
$git = Join-Path ${env:ProgramFiles} "Git\cmd\git.exe"

if (-not (Test-Path $gh)) {
  Write-Error "GitHub CLI not found at $gh. Install with: winget install GitHub.cli"
}
if (-not (Test-Path $git)) {
  $git = Join-Path ${env:ProgramFiles} "Git\bin\git.exe"
}

$repoName = "AtharvaMestry17.github.io"

& $gh auth status 2>$null
if ($LASTEXITCODE -ne 0) {
  Write-Host "Run: gh auth login"
  & $gh auth login
}

# Create repo on github.com if missing
$null = & $gh repo view $repoName 2>&1
if ($LASTEXITCODE -ne 0) {
  Write-Host "Creating GitHub repository $repoName ..."
  & $gh repo create $repoName --public --description "Portfolio — GitHub Pages"
}

Write-Host "Pushing branch main ..."
Set-Location (Join-Path $PSScriptRoot "..")
& $git push -u origin main

Write-Host ""
Write-Host "Next: GitHub repo Settings -> Pages -> Build: GitHub Actions"
Write-Host "Site URL (after deploy): https://atharvamestry17.github.io/"

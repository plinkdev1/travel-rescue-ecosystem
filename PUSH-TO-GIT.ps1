# =====================================================================
#  Push this ENTIRE folder, fresh and complete, to your git remote.
#  (A zip can't contain git history, so this sets it up in one shot.)
#
#  USAGE (from inside this folder, in PowerShell):
#    .\PUSH-TO-GIT.ps1 -RemoteUrl "https://github.com/plinkdev1/<your-rebound-repo>.git"
#
#  Optional:
#    -Branch  main         (default: main)
#    -Message "my message" (default: a snapshot message)
# =====================================================================
param(
  [Parameter(Mandatory = $true)][string]$RemoteUrl,
  [string]$Branch = "main",
  [string]$Message = "Travel Rescue ecosystem bundle - full snapshot"
)
$ErrorActionPreference = "Stop"
Set-Location -Path $PSScriptRoot

if (-not (Test-Path ".git")) { git init | Out-Null }

# Make sure a commit identity exists (local to THIS repo only) so commit can't fail.
if (-not (git config user.email)) {
  git config user.email "dev@rebound.local"
  git config user.name  "Travel Rescue Dev"
}

git add -A
git commit -m $Message
git branch -M $Branch

if ((git remote) -contains "origin") { git remote set-url origin $RemoteUrl }
else { git remote add origin $RemoteUrl }

git push -u origin $Branch --force

Write-Host ""
Write-Host "Done. Pushed the full bundle to $RemoteUrl  (branch: $Branch)" -ForegroundColor Green

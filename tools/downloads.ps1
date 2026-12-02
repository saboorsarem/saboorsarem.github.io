$ErrorActionPreference = "Stop"

# The website no longer uses GitHub Releases for downloads, so there are no
# asset download counts to read. Show the current static manifest instead.
$manifest = Get-Content -LiteralPath (Join-Path $PSScriptRoot '..\downloads\latest.json') -Raw | ConvertFrom-Json

"AVA $($manifest.version)"
"MSI: $($manifest.msi)"
"SHA-256: $($manifest.sha256)"

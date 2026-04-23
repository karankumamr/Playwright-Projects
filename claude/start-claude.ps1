param(
  [string]$ApiKey = ""
)

$ErrorActionPreference = "Stop"

function Read-Secret([string]$PromptText) {
  $secure = Read-Host -Prompt $PromptText -AsSecureString
  $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
  try {
    [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr)
  } finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
  }
}

if (-not $ApiKey -or $ApiKey.Trim().Length -eq 0) {
  $ApiKey = Read-Secret "Enter your ANTHROPIC_API_KEY (input hidden)"
}

if (-not $ApiKey -or $ApiKey.Trim().Length -eq 0) {
  throw "ANTHROPIC_API_KEY is required."
}

$env:ANTHROPIC_API_KEY = $ApiKey.Trim()

Write-Host "Starting Claude Code using ANTHROPIC_API_KEY from this session only..."
claude


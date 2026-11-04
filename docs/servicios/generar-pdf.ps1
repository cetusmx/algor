# Regenera servicios-algor.pdf a partir de servicios-algor.md usando Chrome o Edge en modo headless.
# Uso: .\generar-pdf.ps1   (desde esta carpeta o desde cualquier otra)

$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$html = Join-Path $env:TEMP ("servicios-algor-" + [guid]::NewGuid().ToString('N') + ".html")
$pdf  = Join-Path $here 'servicios-algor.pdf'

node (Join-Path $here 'build-html.js') $html | Out-Null
if (-not (Test-Path $html)) { Write-Error 'No se generó el HTML intermedio.'; exit 1 }

$browser = @(
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1

if (-not $browser) { Write-Error 'No se encontró Chrome ni Edge.'; exit 1 }

$tmp = Join-Path $env:TEMP ("servicios-algor-" + [guid]::NewGuid().ToString('N') + ".pdf")
& $browser --headless=new --disable-gpu --no-pdf-header-footer --run-all-compositor-stages-before-draw --virtual-time-budget=15000 `
  --print-to-pdf="$tmp" "file:///$($html -replace '\\','/')" 2>&1 | Out-Null

$deadline = (Get-Date).AddSeconds(30)
while (-not (Test-Path $tmp) -and (Get-Date) -lt $deadline) { Start-Sleep -Milliseconds 500 }
if (-not (Test-Path $tmp)) { Write-Error 'No se generó el PDF.'; exit 1 }

try {
  Copy-Item $tmp $pdf -Force -ErrorAction Stop
} catch {
  Write-Error "El PDF existente está abierto en otro programa. Ciérralo y vuelve a ejecutar. ($($_.Exception.Message))"
  exit 1
} finally {
  Remove-Item $tmp, $html -ErrorAction SilentlyContinue
}
Write-Host "PDF generado: $pdf"

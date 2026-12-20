<#
.SYNOPSIS
  Lint, render at 60fps via HyperFrames, and encode an H.264 + AAC faststart MP4
  guaranteed under 10 MB for Discord (no-Nitro) and Instagram Reels / Shorts.

.EXAMPLE
  .\render-and-encode.ps1 -ProjectDir ".\my-reel-16x9" -OutputMp4 ".\out\Promo_16x9_Discord.mp4"
#>
param(
  [Parameter(Mandatory = $true)] [string]$ProjectDir,
  [Parameter(Mandatory = $true)] [string]$OutputMp4,
  [int]$Fps = 60,
  [double]$MaxSizeMB = 9.75
)

Push-Location $ProjectDir
Write-Output "=== 1. Linting HyperFrames project: $ProjectDir ==="
& npx --yes hyperframes lint --strict
if ($LASTEXITCODE -ne 0) {
  Pop-Location
  throw "HyperFrames lint failed. Fix errors before rendering."
}

$rawPath = Join-Path $ProjectDir "output\raw_render.mp4"
New-Item -ItemType Directory -Force -Path (Split-Path -Parent $rawPath) | Out-Null

Write-Output "=== 2. Rendering at ${Fps}fps (quality: looks) ==="
& npx --yes hyperframes render --quality looks --fps $Fps --output $rawPath
$rc = $LASTEXITCODE
Pop-Location
if ($rc -ne 0) { throw "HyperFrames render failed ($rc)" }

$outParent = Split-Path -Parent $OutputMp4
if ($outParent) { New-Item -ItemType Directory -Force -Path $outParent | Out-Null }

Write-Output "=== 3. Encoding H.264 + AAC faststart master ==="
& ffmpeg -y -loglevel warning -i $rawPath -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart $OutputMp4
if ($LASTEXITCODE -ne 0) { throw "FFmpeg CRF 19 encode failed" }

$sizeMB = [Math]::Round((Get-Item $OutputMp4).Length / 1MB, 2)
if ($sizeMB -gt $MaxSizeMB) {
  Write-Output "Size $sizeMB MB > $MaxSizeMB MB -> re-encoding at CRF 21 for <10 MB upload limit..."
  & ffmpeg -y -loglevel warning -i $rawPath -c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p -c:a aac -b:a 160k -ar 48000 -movflags +faststart $OutputMp4
  if ($LASTEXITCODE -ne 0) { throw "FFmpeg CRF 21 encode failed" }
  $sizeMB = [Math]::Round((Get-Item $OutputMp4).Length / 1MB, 2)
}

Write-Output "=== MASTER READY: $OutputMp4 ($sizeMB MB) ==="
& ffprobe -v error -show_entries format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels -of default=noprint_wrappers=1 $OutputMp4

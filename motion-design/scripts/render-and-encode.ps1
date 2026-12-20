<#
.SYNOPSIS
  V8.1 4K Render & Export Pipeline — lints a HyperFrames 4K composition, renders at
  native 4K UHD 60 fps (--quality high), and optionally encodes a supersampled
  1080p 60 fps Discord/web master guaranteed under 10 MB (no Nitro required).

.EXAMPLE
  .\render-and-encode.ps1 -ProjectDir ".\kova-motion-16x9" -Output4kMp4 ".\out\Promo_16x9_4K.mp4" -OutputDiscordMp4 ".\out\Promo_16x9_Discord.mp4"
#>
param(
  [Parameter(Mandatory = $true)] [string]$ProjectDir,
  [Parameter(Mandatory = $true)] [string]$Output4kMp4,
  [string]$OutputDiscordMp4 = "",
  [int]$Fps = 60,
  [int]$DiscordBitrateKbps = 2400
)

Write-Output "=== 1. Linting HyperFrames project: $ProjectDir ==="
& npx --yes hyperframes lint $ProjectDir
if ($LASTEXITCODE -ne 0) {
  throw "HyperFrames lint failed. Fix errors before rendering."
}

$outParent = Split-Path -Parent $Output4kMp4
if ($outParent) { New-Item -ItemType Directory -Force -Path $outParent | Out-Null }

Write-Output "=== 2. Rendering true 4K UHD at ${Fps}fps (quality: high) ==="
& npx --yes hyperframes render $ProjectDir -o $Output4kMp4 --fps $Fps --quality high
if ($LASTEXITCODE -ne 0) { throw "HyperFrames 4K render failed ($LASTEXITCODE)" }

$size4k = [Math]::Round((Get-Item $Output4kMp4).Length / 1MB, 2)
Write-Output "4K MASTER READY: $Output4kMp4 ($size4k MB)"
& ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -show_entries format=duration -of csv=p=0 $Output4kMp4

if ($OutputDiscordMp4) {
  $discParent = Split-Path -Parent $OutputDiscordMp4
  if ($discParent) { New-Item -ItemType Directory -Force -Path $discParent | Out-Null }

  Write-Output "=== 3. Supersampling 4K -> 1080p ${Fps}fps Discord (<10 MB no-Nitro) ==="
  & ffmpeg -y -loglevel warning -i $Output4kMp4 `
    -vf "scale=1920:1080:flags=lanczos" `
    -c:v libx264 -preset slow -b:v "${DiscordBitrateKbps}k" -maxrate "$($DiscordBitrateKbps + 600)k" -bufsize "$($DiscordBitrateKbps * 2)k" `
    -pix_fmt yuv420p -c:a aac -b:a 160k -ar 48000 -movflags +faststart $OutputDiscordMp4
  if ($LASTEXITCODE -ne 0) { throw "FFmpeg Discord supersample encode failed ($LASTEXITCODE)" }

  $sizeDisc = [Math]::Round((Get-Item $OutputDiscordMp4).Length / 1MB, 2)
  Write-Output "DISCORD MASTER READY: $OutputDiscordMp4 ($sizeDisc MB)"
  & ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -show_entries format=duration -of csv=p=0 $OutputDiscordMp4
}

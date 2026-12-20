<#
.SYNOPSIS
  V8.1 Studio Audio Master — mixes an instrumental track with real Foley SFX from
  skills/media-use, smoothly fades music to pure silence (-91 dB) before the outro
  URL mouse click, isolates the crisp real click, and cuts cleanly as the cursor exits.

.EXAMPLE
  .\mix-audio.ps1 -MusicPath ".\track.mp3" -MusicStartSec 9.65 -OutWav ".\assets\audio\master_v8_mix.wav"
#>
param(
  [Parameter(Mandatory = $true)] [string]$MusicPath,
  [double]$MusicStartSec = 9.65,
  [double]$DurationSec = 28.60,
  [double]$OutroFadeStartSec = 23.10,
  [double]$OutroFadeDurSec = 3.10,
  [int]$BounceMs = 2760,
  [int]$DropMs = 6220,
  [int]$ShutterMs = 14120,
  [int]$ClickMs = 26850,
  [string]$SfxDir = "$PSScriptRoot\..\skills\media-use\audio\assets\sfx",
  [Parameter(Mandatory = $true)] [string]$OutWav
)

$chimeMs = $ClickMs + 20

# Normalize BGM FIRST so the hsin fade-out reaches pure -91 dB silence before the isolated mouse click!
$fc = "[0:a]atrim=start=${MusicStartSec}:duration=${DurationSec},asetpts=PTS-STARTPTS,loudnorm=I=-15:TP=-2.0:LRA=8,afade=t=in:st=0:d=0.10,afade=t=out:st=${OutroFadeStartSec}:d=${OutroFadeDurSec}:curve=hsin,volume=0.92[bgm];" +
      "[1:a]volume=0.22,adelay=80|80[s1];" +
      "[2:a]volume=0.18,adelay=${BounceMs}|${BounceMs}[s2];" +
      "[3:a]volume=0.28,adelay=${DropMs}|${DropMs}[s3];" +
      "[4:a]volume=0.26,adelay=${ShutterMs}|${ShutterMs}[s4];" +
      "[5:a]volume=0.95,adelay=${ClickMs}|${ClickMs}[s5];" +
      "[6:a]atrim=0:1.65,afade=t=out:st=0.85:d=0.80:curve=hsin,volume=0.20,adelay=${chimeMs}|${chimeMs}[s6];" +
      "[bgm][s1][s2][s3][s4][s5][s6]amix=inputs=7:duration=first:normalize=0,alimiter=limit=0.92:attack=5:release=50,atrim=0:${DurationSec},asetpts=PTS-STARTPTS[out]"

$outParent = Split-Path -Parent $OutWav
if ($outParent) { New-Item -ItemType Directory -Force -Path $outParent | Out-Null }

& ffmpeg -y -loglevel warning `
  -i $MusicPath `
  -i "$SfxDir\whoosh-short.mp3" `
  -i "$SfxDir\pop.mp3" `
  -i "$SfxDir\impact-bass-1.mp3" `
  -i "$SfxDir\whoosh-cinematic.mp3" `
  -i "$SfxDir\click.mp3" `
  -i "$SfxDir\chime.mp3" `
  -filter_complex $fc -map "[out]" -ar 48000 -ac 2 -c:a pcm_s16le $OutWav

if ($LASTEXITCODE -ne 0) { throw "FFmpeg V8.1 audio mix failed with exit code $LASTEXITCODE" }

Write-Output "V8.1 Studio audio master ready: $OutWav"
& ffprobe -v error -show_entries format=duration:stream=sample_rate,channels -of default=noprint_wrappers=1 $OutWav

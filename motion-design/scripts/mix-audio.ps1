<#
.SYNOPSIS
  Mix an instrumental music track with subtle real Foley SFX from skills/media-use
  into a 20.00s 48kHz stereo -14 LUFS studio WAV master for HyperFrames.

.EXAMPLE
  .\mix-audio.ps1 -MusicPath ".\track.mp3" -MusicStartSec 12.25 -OutWav ".\assets\audio\master_mix.wav"
#>
param(
  [Parameter(Mandatory = $true)] [string]$MusicPath,
  [double]$MusicStartSec = 0.0,
  [double]$DurationSec = 20.0,
  [int]$DropMs = 3620,
  [int]$DiveMs = 10080,
  [int]$ClickMs = 17650,
  [string]$SfxDir = "$PSScriptRoot\..\skills\media-use\audio\assets\sfx",
  [Parameter(Mandatory = $true)] [string]$OutWav
)

$fadeOutStart = [Math]::Max(0, $DurationSec - 1.15)
$chimeMs = $ClickMs + 20

$fc = "[0:a]atrim=start=${MusicStartSec}:duration=${DurationSec},asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.08,afade=t=out:st=${fadeOutStart}:d=1.15,volume=0.88[bgm];" +
      "[1:a]volume=0.22,adelay=80|80[s1];" +
      "[2:a]volume=0.26,adelay=${DropMs}|${DropMs}[s2];" +
      "[3:a]volume=0.24,adelay=${DiveMs}|${DiveMs}[s3];" +
      "[4:a]volume=0.52,adelay=${ClickMs}|${ClickMs}[s4];" +
      "[5:a]volume=0.28,adelay=${chimeMs}|${chimeMs}[s5];" +
      "[bgm][s1][s2][s3][s4][s5]amix=inputs=6:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,atrim=0:${DurationSec},asetpts=PTS-STARTPTS[out]"

$outParent = Split-Path -Parent $OutWav
if ($outParent) { New-Item -ItemType Directory -Force -Path $outParent | Out-Null }

& ffmpeg -y -loglevel warning `
  -i $MusicPath `
  -i "$SfxDir\whoosh-short.mp3" `
  -i "$SfxDir\impact-bass-1.mp3" `
  -i "$SfxDir\whoosh-cinematic.mp3" `
  -i "$SfxDir\click.mp3" `
  -i "$SfxDir\chime.mp3" `
  -filter_complex $fc -map "[out]" -ar 48000 -ac 2 -c:a pcm_s16le $OutWav

if ($LASTEXITCODE -ne 0) { throw "FFmpeg audio mix failed with exit code $LASTEXITCODE" }

Write-Output "Studio audio master ready: $OutWav"
& ffprobe -v error -show_entries format=duration:stream=sample_rate,channels -of default=noprint_wrappers=1 $OutWav

<#
.SYNOPSIS
  Capture a live Windows desktop application window at 60 fps with ZERO mouse cursor
  using FFmpeg gdigrab (-draw_mouse 0), plus optional 2x Lanczos 4K upscale.

.DESCRIPTION
  Allows programmatic hover/scroll automation (Win32 SetCursorPos) to animate charts,
  tooltips, and crosshairs live inside the app while Windows draws zero cursor pixels
  into the recorded video stream.

.EXAMPLE
  .\capture-live-nocursor.ps1 -ProcessName "MyApp" -DurationSec 4.0 -OutMp4 ".\assets\clips\app_live.mp4" -Upscale2x
#>
param(
  [Parameter(Mandatory = $true)] [string]$ProcessName,
  [double]$DurationSec = 4.0,
  [int]$Fps = 60,
  [int]$InsetPx = 0,
  [switch]$Upscale2x,
  [Parameter(Mandatory = $true)] [string]$OutMp4
)

Add-Type @"
using System;
using System.Runtime.InteropServices;
public struct RECT { public int Left; public int Top; public int Right; public int Bottom; }
public class WinCap {
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr hWnd, out RECT lpRect);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);
}
"@

$proc = Get-Process -Name $ProcessName -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1
if (-not $proc) { throw "No visible window found for process '$ProcessName'." }

[WinCap]::SetForegroundWindow($proc.MainWindowHandle) | Out-Null
Start-Sleep -Milliseconds 250

$rect = New-Object RECT
[WinCap]::GetWindowRect($proc.MainWindowHandle, [ref]$rect) | Out-Null

$x = $rect.Left + $InsetPx
$y = $rect.Top + $InsetPx
$w = ($rect.Right - $rect.Left) - (2 * $InsetPx)
$h = ($rect.Bottom - $rect.Top) - (2 * $InsetPx)
# Ensure even dimensions for yuv420p
$w = $w - ($w % 2)
$h = $h - ($h % 2)

$outParent = Split-Path -Parent $OutMp4
if ($outParent) { New-Item -ItemType Directory -Force -Path $outParent | Out-Null }

$vf = if ($Upscale2x) {
  "scale=iw*2:ih*2:flags=lanczos,unsharp=3:3:0.35:3:3:0.0"
} else {
  "null"
}

Write-Output "Capturing '$ProcessName' (${w}x${h} at ${x},${y}) for ${DurationSec}s @ ${Fps}fps with -draw_mouse 0..."
& ffmpeg -y -loglevel warning `
  -f gdigrab -draw_mouse 0 -framerate $Fps `
  -offset_x $x -offset_y $y -video_size "${w}x${h}" `
  -t $DurationSec -i desktop `
  -an -vf $vf -c:v libx264 -crf 12 -pix_fmt yuv420p -movflags +faststart $OutMp4

if ($LASTEXITCODE -ne 0) { throw "FFmpeg gdigrab capture failed ($LASTEXITCODE)" }

Write-Output "Cursor-free capture ready: $OutMp4"
& ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -show_entries format=duration -of csv=p=0 $OutMp4

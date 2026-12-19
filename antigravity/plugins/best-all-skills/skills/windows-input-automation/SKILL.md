---
name: windows-input-automation
description: Use when a request requires interacting with Windows applications, sending keyboard or mouse input, or testing/using an existing virtual gamepad or input device. Prefer supported APIs, accessibility and observable state; distinguish an installed controller from one that requires a new driver.
---

# Windows input and virtual-device automation

Automate the requested, authorized desktop task; do not stop at generic advice when the task can be performed through an available supported interface.

## Discover capabilities first

1. Identify Windows version, target app/process, current window and the exact requested action. Check the app's own CLI, API, accessibility tree and help before inventing a generic workaround.
2. Discover installed capabilities instead of assuming them: `Get-Command`, `Get-Module -ListAvailable`, `Get-PnpDevice -PresentOnly`, relevant driver/package listings, and the target app's documented APIs. Do not dump unrelated window titles, user content, or full device serials into logs.
3. For UI inspection in Windows PowerShell, try `Add-Type -AssemblyName UIAutomationClient` and `UIAutomationTypes`, then obtain `System.Windows.Automation.AutomationElement.RootElement`. Restrict searches to the target window (ideally resolved from the target process's `MainWindowHandle`) and its descendants; inspect accessible names, control types and supported patterns only as needed. A missing command, assembly or UIA node is a capability to report, not grounds to silently install a replacement.
4. Prefer, in order: target application's supported API/CLI; UI Automation (for example `InvokePattern`, `ValuePattern`, `SelectionItemPattern` or `TogglePattern`, if supported); keyboard/mouse input targeted to the verified foreground window; and screen coordinates only as a last resort after a fresh screenshot confirms the layout.
5. For keyboard/text entry, check whether the task needs the hardware input path or merely text in a field. Use an app/API/value pattern when adequate; otherwise use targeted key input. Check for the Windows on-screen keyboard (`$env:WINDIR\\System32\\osk.exe`) when the user asks for a visible soft keyboard. Do not launch it unasked if it would disrupt the current desktop.
6. Before global input, confirm the target window, its process, current state and focus. Send short, task-specific actions, then read/capture the resulting UI state. Do not fire blind sequences of clicks or keys. Keep focus changes limited to the requested app; do not close unrelated windows.

## Gamepads and virtual controllers

- Distinguish physical controllers, an installed virtual-device bus/driver, an actually instantiated virtual controller, and a controller visible to the target app. A device named `Virtual Bus`/`Synthetic Gamepad Bus` alone does not prove that a usable gamepad exists.
- Check `Get-PnpDevice -PresentOnly`, the controller's actual class/name/status, relevant installed driver services and the app's device list. `XInput` and `Windows.Gaming.Input` are normally ways to enumerate/read controllers, not proof of an API for injecting button presses into a virtual controller.
- If a virtual controller and its supported SDK/API are already present, read that exact driver's documentation, use its documented API, and verify both device enumeration and the resulting button/axis state in the target app. Release all pressed controls in a `finally`/cleanup path.
- If only a physical XInput controller exists, it may be usable through the supported application/game API, but do not describe it as virtual. If only a bus/driver exists, identify what controller-output API/component is still missing.
- If a virtual controller does not exist, report that distinction honestly and identify the exact missing dependency. Keyboard emulation is not a real gamepad.
- Never download or install kernel drivers, unsigned drivers, ViGEm/vJoy replacements, or third-party device services without explicit user approval after checking provenance, compatibility, signing, reboot requirements, and removal/rollback.
- Do not bypass UAC, secure desktop, account authentication, anti-cheat, or application access controls. A real authorization prompt requires the user's decision.

## Browser and local model

- Do not open a graphical browser to operate Ollama or to perform unrelated Windows input tasks. Use the local Ollama API/CLI or the target application's supported interface.
- Keep the configured FreeCC/Ollama local routing intact; do not silently switch to a remote service.

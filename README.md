# MeetMemento for Windows

MeetMemento for Windows is a background meeting recorder for Zoom, Google Meet, Microsoft Teams, Webex, Slack Huddles, and other calling apps. It saves the meeting window, Windows system output, your microphone, and a local timestamped transcript under `Videos\MeetMemento\Recordings`.

Looking for the Mac app? Use the separate [MeetMemento for macOS](https://github.com/rsaiteja13-lab/MeetMemento-macOS) repository.

> MeetMemento is for consensual recording. Users are responsible for notifying participants and following applicable laws and workplace policies.

## Install

Use the installer matching the computer:

- `MeetMemento-Windows-0.10.2-x64.exe` for most Intel and AMD Windows PCs.
- `MeetMemento-Windows-0.10.2-arm64.exe` for Windows on ARM.
- The matching `.zip` is a portable build that does not require installation.

This development build is not code-signed. Windows SmartScreen may show **Windows protected your PC**; choose **More info**, confirm the publisher and file source, then choose **Run anyway**. A production release should be signed with an Authenticode certificate.

The first launch presents one guided setup. It enables automatic recording, optionally checks microphone access, checks installed Windows speech languages, and configures launch at sign-in. After setup, closing the window keeps MeetMemento ready in the system tray.

## How capture works

- Meeting windows are detected in Zoom, Google Meet, Microsoft Teams, Webex, Slack Huddles, Jitsi, Whereby, RingCentral, GoTo, and unfamiliar apps with an unambiguous live-call title. Home screens, ended calls, and ordinary “meeting notes” windows are excluded.
- Opening MeetMemento or playing a saved recording never starts a new recording by itself. The app keeps a fixed native window identity, explicitly excludes its own capture-source ID, waits 15 seconds after launch, requires roughly eight seconds of the same stable meeting window, and applies a two-minute cooldown after an unusually short automatic recording so transient helper windows cannot create repeated 20-second files.
- A stable 10 fps recording surface stays alive for the whole meeting. If the meeting app replaces its window during screen sharing or layout changes, the new source is attached without replacing the file's video track.
- Windows loopback audio is mixed before it reaches the selected output device, so speakers, USB audio, Bluetooth headphones, and output-device changes are covered.
- The current default microphone is echo-reduced, saved as a separate track, included in transcription input, and automatically reopened after an input-device change. It is not mixed over healthy system audio, which prevents duplicate playback and echo.
- Video, audio, and 16 kHz transcription audio are streamed to open files every second. There is no five-second or five-minute recording limit and the full meeting is not held in memory.
- Capture startup and finalization have independent watchdogs. MeetMemento retries a stalled Windows capture, preserves already-streamed media, and prevents endless recovery loops.
- If Windows closes the renderer or the computer restarts unexpectedly, incomplete recordings are restored to the library on the next launch and eligible transcript jobs resume automatically.
- Local transcripts use an installed Windows speech-recognition language. Video and audio still save if no compatible speech language is installed.
- The recording library supports selection mode, Select all, and one confirmed move of multiple recordings to the Windows Recycle Bin.
- Completed recording folders are permanently deleted after they become more than 90 days old. Cleanup runs at launch and every six hours while MeetMemento remains open in the system tray.

## Build from source

Install Node.js 22 or later, then run in PowerShell:

```powershell
git clone https://github.com/rsaiteja13-lab/MeetMemento-Windows.git
cd MeetMemento-Windows
npm ci
npm run verify
npm run dist:win
```

Installers and portable ZIPs are written to `dist`. The packaging allowlist includes only application source and the local transcription helper; recordings, transcripts, logs, settings, and user data are not included.

## Verification

`npm run verify` runs logic tests, JavaScript syntax checks, capture-security checks, and a package allowlist/data-leak check. The Windows GitHub Actions job additionally builds the x64 and ARM64 packages on a real Windows runner and launches the packaged x64 executable in smoke-test mode.

Before distributing a production build, complete one live Windows check in both a desktop meeting app and a browser-based meeting:

1. Speak through the PC microphone while another participant speaks through the meeting app.
2. Switch Windows output from speakers to Bluetooth headphones and back.
3. Share and stop sharing a screen, then leave the meeting after at least 10 minutes.
4. Confirm that the saved video has the full duration and audible computer output, the separate microphone track contains your voice, the transcript opens, and every available file can be downloaded.

## Cross-platform maintenance

MeetMemento's macOS and Windows editions are maintained as a pair. Every fix to shared meeting detection, recording, audio, video, transcription, recovery, export, background operation, permissions, or library behavior must be checked against both repositories. When the same problem applies to both platforms, both implementations, test suites, and releases should be updated together; platform-specific exceptions should be documented in the release notes.

## Current scope

The Windows MVP supports Windows 10 and Windows 11. It intentionally does not create summaries or upload media. No universal Windows event identifies calls in every arbitrary application, so automatic detection requires a recognized provider or a strong live-call window title; **Record meeting now** remains the fallback for ambiguous apps. Calendar-based titles, cloud sync, signing, and automatic updates are future work.

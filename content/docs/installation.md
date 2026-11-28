---
title: Installation
description: How to download, install, and launch YT Video Downloader on Windows 10 and Windows 11.
order: 1
---

YT Video Downloader is distributed as pre-compiled 64-bit Windows releases. You do not need Python, Git, or any developer tools installed.

## Downloading the installer or portable archive

Download the edition that fits your workflow from the [Download page](/yt-video-downloader-website/download/) or directly from [GitHub Releases](https://github.com/harshverma-25/yt-video-downloader/releases/latest):

| Edition | File Name | Best For |
| --- | --- | --- |
| Windows Installer | `YT-Video-Downloader-Setup.exe` | Primary desktop PCs with Start Menu shortcuts |
| Portable Edition | `YT-Video-Downloader-Portable.zip` | USB drives, shared computers, zero registry footprint |

## Running the installer

1. Double-click `YT-Video-Downloader-Setup.exe`.
2. Follow the setup wizard prompts. No administrator privileges (UAC elevation) are required.
3. Configuration and backend tools are stored in `%LOCALAPPDATA%\yt-video-downloader`.
4. To uninstall later, use **Add or remove programs** in Windows Settings.

### Using the portable version

1. Extract `YT-Video-Downloader-Portable.zip` to any folder.
2. Open the extracted folder and launch `YT-Video-Downloader.exe`.
3. All settings and dependencies remain inside the local `data\` folder. Delete the folder to remove the application.

## Windows SmartScreen explanation

Because the executable is built without an enterprise EV code-signing certificate, Windows Defender SmartScreen may display a *"Windows protected your PC"* notice when you run a newly released binary.

- The application is 100% open source under The Unlicense, and every release is built transparently in [GitHub Actions](https://github.com/harshverma-25/yt-video-downloader/actions).
- You can verify the file's SHA-256 hash using PowerShell (`Get-FileHash`) before running it.
- If you trust the verified release, click **More info** and then **Run anyway** in the SmartScreen prompt.

## First launch & dependency setup

On first launch, YT Video Downloader checks for the required backend tools:

1. **yt-dlp**: Core media extraction and download engine.
2. **FFmpeg & FFprobe**: Stream muxing and MP3 audio extraction.
3. **Deno**: JavaScript runtime used by yt-dlp for modern stream challenges.

If any tool is missing, the app automatically downloads it over HTTPS into `%LOCALAPPDATA%\yt-video-downloader\bin` (installer) or `<app_dir>\data\bin` (portable), verifying SHA-256 hashes on fixed archives.


---
title: How to Install yt-dlp on Windows (GUI and Manual Setup)
description: Compare installing yt-dlp manually via winget or pip against using YT Video Downloader's automatic Windows installer and portable ZIP.
publishedAt: "2026-11-28"
updatedAt: "2026-11-28"
author: Harsh Verma
readingTime: 5 min read
category: Installation
relatedDoc: /docs/installation/
order: 2
---

There are two main ways to set up `yt-dlp` on Windows 10 and Windows 11: installing the standalone desktop GUI (**YT Video Downloader**), which manages `yt-dlp`, FFmpeg, and Deno automatically, or installing the CLI binary yourself via `winget`.

## Option 1: Install YT Video Downloader (Zero-CLI setup)

If you want a ready-to-use desktop interface without configuring environment variables:

1. Visit the [Download page](/download/) and choose either **Windows Installer** (`YT-Video-Downloader-Setup.exe`) or **Portable Version** (`YT-Video-Downloader-Portable.zip`).
2. Run the installer (no administrator UAC prompt required) or extract the ZIP archive to any folder.
3. Launch **YT Video Downloader**. On first launch, it automatically downloads:
   - `yt-dlp.exe`
   - `ffmpeg.exe` and `ffprobe.exe`
   - `deno.exe`

Installed mode stores tools in `%LOCALAPPDATA%\yt-video-downloader\bin`, while portable mode keeps everything inside `<folder>\data\bin`. See the [Installation guide](/docs/installation/) for Windows SmartScreen details.

## Option 2: Manual CLI install with winget

If you specifically want `yt-dlp` in Windows Terminal or PowerShell:

```powershell
winget install yt-dlp.yt-dlp
winget install Gyan.FFmpeg
```

After installing both packages, restart your terminal so the updated `PATH` takes effect, then verify:

```powershell
yt-dlp --version
ffmpeg -version
```

## Which method should you choose?

Choose **YT Video Downloader** if you want visual resolution presets, a searchable YouTube playlist table, and a batch queue with live speed and ETA. Choose the `winget` CLI method if you are writing automated PowerShell scripts. You can inspect YT Video Downloader's dependency installer code directly on [GitHub](https://github.com/harshverma-25/yt-video-downloader).


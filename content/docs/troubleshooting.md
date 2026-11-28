---
title: Troubleshooting
description: Resolve missing dependencies, download errors, FFmpeg issues, network problems, and learn how to inspect logs or report bugs.
order: 3
---

Most issues in YT Video Downloader are related to initial dependency downloads, network connectivity, or outdated extractors.

## Missing dependencies or offline startup

If you launch the application on a fresh machine without an internet connection, the status indicator shows:

> `Missing dependencies. Connect to internet to download.`

Connect to the internet and restart YT Video Downloader so it can download `yt-dlp`, `ffmpeg`, `ffprobe`, and `deno`. Once these tools are present, internet access is only required when fetching media.

## Download errors

If a specific URL fails to download:

1. Verify that the URL opens normally in a browser and is publicly accessible (not private or region-blocked).
2. Try selecting `Best` quality if a specific resolution preset is unavailable for that video.
3. Ensure `yt-dlp` is up to date, as video platforms periodically change stream formats.

## FFmpeg issues (MP3 or high-resolution muxing)

High-resolution video streams (such as 1080p, 4K, or 8K) and MP3 audio extraction rely on `ffmpeg.exe` and `ffprobe.exe`.

- In the top menu bar, open **Tools > Open Binaries Folder** and confirm that `ffmpeg.exe` and `ffprobe.exe` are present.
- If they are missing or incomplete, close the application, delete the incomplete file from the binaries folder, and relaunch with an active internet connection.

## Network issues

YT Video Downloader uses multi-fragment downloading (`-N 8`) and 10MB HTTP chunking for throughput. If downloads stall or time out:

- Check your local firewall or VPN configuration to ensure `yt-dlp.exe` is permitted outbound HTTPS access.
- Retry the failed item from the queue once your connection stabilizes.

## Viewing application logs

To inspect detailed diagnostic output:

1. In the top menu bar, select **Help > Open Log Folder**.
2. Open `debug.log` in any text editor.

## Reporting bugs

If an issue persists, open a bug report on [GitHub Issues](https://github.com/harshverma-25/yt-video-downloader/issues) with:

- Your Windows version (Windows 10 or 11, 64-bit).
- Your YT Video Downloader version.
- Steps to reproduce the issue.
- Relevant error lines from `debug.log` (avoid sharing personal paths or sensitive URLs if not needed).


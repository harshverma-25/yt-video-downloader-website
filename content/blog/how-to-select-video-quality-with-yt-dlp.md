---
title: How to Select Video Quality Using yt-dlp (8K, 4K, 1080p)
description: Understand how yt-dlp selects video and audio streams for 4320p (8K), 2160p (4K), 1440p (2K), and 1080p—and how YT Video Downloader handles muxing automatically.
publishedAt: "2026-11-28"
updatedAt: "2026-11-28"
author: Harsh Verma
readingTime: 4 min read
category: Formats & Quality
relatedDoc: /docs/usage/
order: 3
---

High-resolution video streams (1080p, 1440p, 2160p 4K, and 4320p 8K) are almost always served as separate video-only and audio-only streams. Merging them requires both the right `yt-dlp` format filter and FFmpeg.

## Selecting quality in YT Video Downloader

In **YT Video Downloader**, you do not need to write format expression strings:

1. Open the **Single Video(s)** tab and paste your supported URL.
2. Pick a **Format** (`best` or `mp4`).
3. Choose your target **Quality**: `Best`, `4320p`, `2160p`, `1440p`, `1080p`, `720p`, `480p`, `360p`, `240p`, or `144p`.
4. Click **Add to Queue** and **Start Download**.

When a target resolution is higher than what the source video provides, `yt-dlp` falls back cleanly to the highest available stream up to your cap.

## Equivalent yt-dlp CLI format flags

If you are curious what `yt-dlp` runs under the hood when capping resolution (for example, up to 1080p or 2160p 4K):

```powershell
# Cap video height at 1080p with best audio
yt-dlp -f "bestvideo[height<=1080]+bestaudio/best[height<=1080]" <URL>

# Cap video height at 2160p (4K)
yt-dlp -f "bestvideo[height<=2160]+bestaudio/best[height<=2160]" <URL>
```

Without FFmpeg available, `yt-dlp` cannot merge separate high-resolution video and audio tracks. That is why YT Video Downloader automatically downloads and verifies FFmpeg and FFprobe on first launch. For troubleshooting muxing issues, see the [Troubleshooting guide](/docs/troubleshooting/) or browse the source code on [GitHub](https://github.com/harshverma-25/yt-video-downloader).


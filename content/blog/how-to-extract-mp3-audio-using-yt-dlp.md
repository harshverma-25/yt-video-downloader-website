---
title: How to Extract MP3 Audio Using yt-dlp and FFmpeg
description: Convert authorized video or audio links to MP3 (VBR 0) on Windows using YT Video Downloader or yt-dlp with FFmpeg.
publishedAt: "2026-11-28"
updatedAt: "2026-11-28"
author: Harsh Verma
readingTime: 4 min read
category: Audio
relatedDoc: /docs/usage/
order: 5
---

When you only need an audio track—such as a recorded lecture, podcast episode, or your own uploaded content—saving an MP3 file avoids storing unnecessary video streams.

## One-click MP3 extraction in YT Video Downloader

YT Video Downloader handles both stream extraction and FFmpeg transcoding automatically:

1. Paste one or more supported URLs in the **Single Video(s)** tab (or select tracks from the **YouTube Playlist** tab).
2. Set **Format** to `mp3`.
3. Choose your output folder with **Browse...**.
4. Click **Add to Queue**, then **Start Download**.

Under the hood, the app converts the extracted audio stream using FFmpeg at **VBR 0** (~320 kbps peak quality) without requiring manual command flags.

## Equivalent yt-dlp command line

If you use `yt-dlp` directly in PowerShell (with FFmpeg installed on your `PATH`):

```powershell
yt-dlp -x --audio-format mp3 --audio-quality 0 <URL>
```

- `-x` extracts the audio track.
- `--audio-format mp3` invokes FFmpeg to transcode to `.mp3`.
- `--audio-quality 0` selects highest VBR quality.

If MP3 extraction ever fails on a fresh Windows machine, make sure FFmpeg has finished downloading by opening **Tools > Open Binaries Folder** in YT Video Downloader and checking for `ffmpeg.exe` and `ffprobe.exe`. Read more in the [Troubleshooting guide](/docs/troubleshooting/) or download the app on the [Download page](/download/).


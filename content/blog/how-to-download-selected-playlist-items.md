---
title: How to Inspect and Download Selected Playlist Items
description: Fetch YouTube playlists on Windows, filter tracks by title, inspect durations, and queue only the items you want with YT Video Downloader or yt-dlp.
publishedAt: "2026-11-28"
updatedAt: "2026-11-28"
author: Harsh Verma
readingTime: 4 min read
category: Playlists
relatedDoc: /docs/usage/
order: 4
---

Downloading an entire playlist blindly wastes bandwidth and disk space when you only need a few lectures, talks, or tracks. **YT Video Downloader** includes a dedicated **YouTube Playlist** inspector so you can preview every item before anything starts downloading.

## Inspecting and filtering playlists in the desktop app

1. Launch **YT Video Downloader** and switch to the **YouTube Playlist** tab.
2. Paste the playlist URL (for example, `https://www.youtube.com/playlist?list=...`).
3. Click **Fetch Playlist Videos** (or press `Enter`).
4. Review the interactive table showing track numbers, video titles, and formatted durations.
5. Type into the quick filter/search box to narrow down specific titles, and check individual items or use **Select All** / **Deselect All**.
6. Click **Download Selected** (or **Download All**) to enqueue the chosen videos with readable titles, then click **Start Download** in the main window.

## Equivalent yt-dlp CLI flags

When working directly from PowerShell, `yt-dlp` uses `--flat-playlist` to list items without downloading, and `--playlist-items` to pick indices:

```powershell
# List playlist entries with index and title
yt-dlp --flat-playlist --print "%(playlist_index)s - %(title)s" "<PLAYLIST_URL>"

# Download only items 1, 3, and 5 through 8
yt-dlp --playlist-items 1,3,5-8 "<PLAYLIST_URL>"
```

With YT Video Downloader, you do not have to count indices manually—check only the rows you want in the table. Get the latest Windows release on the [Download page](/download/) or review the implementation on [GitHub](https://github.com/harshverma-25/yt-video-downloader).


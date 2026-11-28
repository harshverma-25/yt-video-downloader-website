---
title: Usage
description: Guide to adding URLs, selecting video quality, inspecting playlists, extracting MP3 audio, and managing the batch queue.
order: 2
---

YT Video Downloader organizes single-video downloads and playlist inspection into two tabs above a shared batch queue.

## Adding URLs

1. Open **YT Video Downloader** and stay on the **Single Video(s)** tab.
2. Paste one or more supported media URLs into the text box (one URL per line), or use the **Paste** button.
3. Click **Browse...** next to **Save to:** to choose your output folder.

## Choosing quality and format

Before adding items to the queue, select your target options:

- **Format preset**: Choose `best`, `mp4`, or `mp3`.
- **Quality**: Select from `Best`, `4320p` (8K), `2160p` (4K), `1440p` (2K), `1080p`, `720p`, `480p`, `360p`, `240p`, or `144p` where supported by the source.

Click **Add to Queue** to stage the URLs with your chosen preset and quality.

## Playlist inspection and selection

To download from a YouTube playlist without grabbing every video blindly:

1. Switch to the **YouTube Playlist** tab.
2. Paste the playlist URL (for example, `https://www.youtube.com/playlist?list=...`).
3. Click **Fetch Playlist Videos** (or press `Enter`).
4. Review the interactive table showing track numbers, video titles, and durations.
5. Use the search box to filter tracks, or toggle individual checkboxes alongside **Select All** / **Deselect All**.
6. Click **Download Selected** or **Download All** to enqueue the chosen items with their titles.

## MP3 audio extraction

To save audio only:

1. Set **Format** to `mp3`.
2. Add your single URLs or playlist selections to the queue.
3. Start the queue—YT Video Downloader uses FFmpeg to extract audio directly to MP3 (VBR 0 / ~320 kbps).

## Managing the batch queue

All staged items appear in the **Downloads Queue** table with columns for `TITLE`, `PRESET`, `QUALITY`, `SIZE`, `PROGRESS`, `STATUS`, `SPEED`, and `ETA`.

- Click **Start Download** to begin processing queued items.
- Right-click any row in the queue to copy its link, open the output folder, or remove the item.
- Use **Clear List** to reset the queue table.


import type { FaqItem } from "@/components/ui/Accordion";

export interface FeatureItem {
  id: string;
  title: string;
  summary: string;
  details: string[];
  iconName:
    | "Sliders"
    | "ListVideo"
    | "Music"
    | "Layers"
    | "Monitor"
    | "PackageCheck";
}

export const FEATURES: FeatureItem[] = [
  {
    id: "quality",
    title: "Video quality selection",
    summary:
      "Select the exact resolution you need, from 144p up to 8K where supported by the source.",
    details: [
      "Up to 8K (4320p) where supported by the source",
      "4K (2160p), 2K (1440p), 1080p, 720p, 480p, 360p, 240p, and 144p presets",
      "Best available automatic quality preset",
    ],
    iconName: "Sliders",
  },
  {
    id: "playlists",
    title: "Playlist inspection and selection",
    summary:
      "Inspect playlists before downloading so you only fetch the tracks you want.",
    details: [
      "Fetch and inspect YouTube playlists in a dedicated tab",
      "View track numbers, video titles, and durations",
      "Filter by keyword and select individual or all videos",
    ],
    iconName: "ListVideo",
  },
  {
    id: "audio",
    title: "MP3 audio extraction",
    summary:
      "Extract audio tracks directly to MP3 without running separate conversion commands.",
    details: [
      "One-click MP3 audio extraction (VBR 0 / ~320 kbps)",
      "Powered by FFmpeg and FFprobe under the hood",
      "Works for single links or queued playlist items",
    ],
    iconName: "Music",
  },
  {
    id: "queue",
    title: "Batch download queue with progress and ETA",
    summary:
      "Queue multiple URLs at once and monitor transfer progress, speed, file size, and ETA in a single table.",
    details: [
      "Add multiple URLs line-by-line or from playlists",
      "Live progress percentage, download speed, ETA, and file size",
      "Multi-fragment downloading (-N 8) with 10MB HTTP chunking",
    ],
    iconName: "Layers",
  },
  {
    id: "desktop",
    title: "Native Windows desktop interface",
    summary:
      "A clean dark-themed desktop GUI built with Python and PySide6 (Qt) for Windows 10 and 11.",
    details: [
      "Built for 64-bit Windows 10 and Windows 11",
      "Standard Windows installer (.exe) without UAC prompts",
      "Isolated Portable ZIP edition for USB or shared PCs",
    ],
    iconName: "Monitor",
  },
  {
    id: "dependencies",
    title: "Automatic dependency management",
    summary:
      "Required backend tools are downloaded and verified automatically on first launch.",
    details: [
      "Automatically sets up yt-dlp, FFmpeg, FFprobe, and Deno",
      "SHA-256 verification on fixed binary archives",
      "Self-updating yt-dlp support built in",
    ],
    iconName: "PackageCheck",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Open the application",
    description:
      "Launch YT Video Downloader from your Start Menu or portable folder. On first run, required tools (yt-dlp, FFmpeg, Deno) are set up automatically.",
  },
  {
    step: "02",
    title: "Add a supported media URL and select options",
    description:
      "Paste one or more supported URLs, or open the YouTube Playlist tab to inspect tracks. Choose your output folder, format preset, and quality.",
  },
  {
    step: "03",
    title: "Manage the download from the queue",
    description:
      "Add items to the queue and click Start Download. Track progress, transfer speed, file size, and ETA directly in the queue table.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Is YT Video Downloader free?",
    answer:
      "Yes. YT Video Downloader is completely free to download and use, with no subscriptions, ads, or feature paywalls.",
  },
  {
    question: "Is YT Video Downloader open source?",
    answer:
      "Yes. The entire source code and automated release workflow are publicly available on GitHub under The Unlicense (public domain).",
  },
  {
    question: "How do I install it on Windows?",
    answer:
      "Download YT-Video-Downloader-Setup.exe from the Download page and run the setup wizard (no administrator rights required), or extract YT-Video-Downloader-Portable.zip to any folder and run YT-Video-Downloader.exe.",
  },
  {
    question: "What is the difference between installer and portable versions?",
    answer:
      "The Windows Installer (YT-Video-Downloader-Setup.exe) sets up Start Menu and Desktop shortcuts, registers an uninstaller in Windows Settings, and stores configuration in %LOCALAPPDATA%\\yt-video-downloader. The Portable Version (YT-Video-Downloader-Portable.zip) runs from any folder or USB drive, keeps all settings and dependencies inside its local data\\ directory, and leaves zero registry entries.",
  },
  {
    question: "Which video qualities are supported?",
    answer:
      "You can select Best available or target specific resolutions including 4320p (8K), 2160p (4K), 1440p (2K), 1080p, 720p, 480p, 360p, 240p, and 144p where supported by the source.",
  },
  {
    question: "Does it support playlists?",
    answer:
      "Yes. The YouTube Playlist tab fetches playlist tracks with track numbers, titles, and durations, lets you filter by keyword, and lets you select individual videos or all videos to add to the download queue.",
  },
  {
    question: "Can I extract MP3 audio?",
    answer:
      "Yes. Choose the mp3 format preset before adding a single video or playlist selection to the queue. The application uses FFmpeg to extract audio into MP3 (VBR 0 / ~320 kbps).",
  },
  {
    question: "Why does Windows SmartScreen show a warning?",
    answer:
      "Windows Defender SmartScreen can display a warning for applications that are not signed with an enterprise code-signing certificate or are newly released. You can inspect the open-source code and GitHub Actions build logs on GitHub, and verify file SHA-256 checksums on the Download page before running.",
  },
  {
    question: "Which dependencies are required?",
    answer:
      "The standalone Windows releases bundle Python and PySide6, so you do not need Python installed. On first launch, the app automatically downloads yt-dlp, FFmpeg, FFprobe, and Deno into its binary directory.",
  },
  {
    question: "How do I update the application?",
    answer:
      "Download the latest Windows Installer or Portable ZIP from GitHub Releases and install or extract over your existing copy. The underlying yt-dlp engine can also self-update directly.",
  },
  {
    question: "Where can I report bugs?",
    answer:
      "Open an issue on the GitHub repository's Issues page. Include your Windows version (Windows 10 or 11, 64-bit), the app version, steps to reproduce, and relevant lines from debug.log (accessible via Help > Open Log Folder inside the app).",
  },
];

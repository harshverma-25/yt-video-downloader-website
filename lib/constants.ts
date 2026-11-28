export const BASE_PATH = "/yt-video-downloader-website";
export const SITE_URL = "https://harshverma-25.github.io/yt-video-downloader-website";
export const PRODUCT_NAME = "YT Video Downloader";

export const REPO_OWNER = "harshverma-25";
export const REPO_NAME = "yt-video-downloader";
export const GITHUB_REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;
export const GITHUB_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;
export const GITHUB_LATEST_RELEASE_URL = `${GITHUB_REPO_URL}/releases/latest`;
export const GITHUB_ISSUES_URL = `${GITHUB_REPO_URL}/issues`;
export const GITHUB_API_LATEST_RELEASE = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases/latest`;

export const FALLBACK_VERSION = "v1.0.1";

export const DOWNLOAD_ASSETS = {
  installer: {
    name: "Windows Installer",
    fileName: "YT-Video-Downloader-Setup.exe",
    url: `${GITHUB_REPO_URL}/releases/latest/download/YT-Video-Downloader-Setup.exe`,
    description:
      "Standard Windows wizard installer. Creates Start Menu and Desktop shortcuts, registers in Windows Settings, and requires no administrator privileges.",
    storageNote: "%LOCALAPPDATA%\\yt-video-downloader",
  },
  portable: {
    name: "Portable Version",
    fileName: "YT-Video-Downloader-Portable.zip",
    url: `${GITHUB_REPO_URL}/releases/latest/download/YT-Video-Downloader-Portable.zip`,
    description:
      "Zero-installation archive. Extract anywhere (including USB drives). All settings and binaries stay inside the local data/ folder with zero registry footprint.",
    storageNote: "<app_folder>\\data\\",
  },
} as const;

export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}


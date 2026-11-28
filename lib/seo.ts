import {
  DOWNLOAD_ASSETS,
  FALLBACK_VERSION,
  GITHUB_REPO_URL,
  PRODUCT_NAME,
  SITE_URL,
} from "./constants";
import { FAQ_ITEMS } from "./data";

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: PRODUCT_NAME,
    url: `${SITE_URL}/`,
    description:
      "Official website and documentation for YT Video Downloader, an open-source Windows desktop interface for yt-dlp.",
  };
}

export function getProjectSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: PRODUCT_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icons/yt-video-downloader.ico`,
    sameAs: [GITHUB_REPO_URL],
  };
}

export function getSoftwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: PRODUCT_NAME,
    description:
      "A free, open-source Windows desktop application for managing supported media downloads with quality selection up to 8K, playlist inspection, MP3 audio extraction, and a batch download queue.",
    url: `${SITE_URL}/`,
    downloadUrl: DOWNLOAD_ASSETS.installer.url,
    softwareVersion: FALLBACK_VERSION.replace(/^v/, ""),
    operatingSystem: "Windows 10, Windows 11 (64-bit)",
    applicationCategory: "DesktopApplication",
    license: "https://unlicense.org/",
    isAccessibleForFree: true,
    screenshot: `${SITE_URL}/images/preview.png`,
    sameAs: [GITHUB_REPO_URL],
  };
}

export function getFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

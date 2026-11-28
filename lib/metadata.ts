import type { Metadata } from "next";
import { PRODUCT_NAME, SITE_URL, withBasePath } from "./constants";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
}

export function buildMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const normalizedPath = path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const fullTitle =
    path === "/" ? `${PRODUCT_NAME} — Windows Desktop Media Downloader` : `${title} — ${PRODUCT_NAME}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: PRODUCT_NAME,
      type: "website",
      images: [
        {
          url: `${SITE_URL}/images/preview.png`,
          width: 1280,
          height: 720,
          alt: `${PRODUCT_NAME} desktop application interface`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE_URL}/images/preview.png`],
    },
    icons: {
      icon: withBasePath("/icons/yt-video-downloader.ico"),
    },
  };
}


import type { Metadata } from "next";
import { PRODUCT_NAME, SITE_URL, withBasePath } from "./constants";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  publishedTime,
  modifiedTime,
}: PageMetadataInput): Metadata {
  const normalizedPath = path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const fullTitle = absoluteTitle ? title : `${title} — ${PRODUCT_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: PRODUCT_NAME,
      type,
      locale: "en_US",
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: `${SITE_URL}/images/og-image.png`,
          width: 1200,
          height: 630,
          alt: `${PRODUCT_NAME} — Open-Source Windows Desktop App`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE_URL}/images/og-image.png`],
    },
    icons: {
      icon: withBasePath("/icons/yt-video-downloader.ico"),
    },
  };
}

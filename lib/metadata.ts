import type { Metadata } from "next";
import { PRODUCT_NAME, SITE_URL, withBasePath } from "./constants";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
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
      type: "website",
      locale: "en_US",
      images: [
        {
          url: `${SITE_URL}/images/preview.png`,
          width: 1366,
          height: 768,
          alt: `${PRODUCT_NAME} Windows desktop application interface`,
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

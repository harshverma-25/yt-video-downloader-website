import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PRODUCT_NAME, SITE_URL, withBasePath } from "@/lib/constants";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PRODUCT_NAME} — Free Windows Desktop Video & Audio Downloader`,
    template: `%s — ${PRODUCT_NAME}`,
  },
  description:
    "Download YouTube videos, playlists, and MP3 audio on Windows 10 and 11 with YT Video Downloader—a free, open-source desktop app built with Python and PySide6.",
  keywords: [
    "YT Video Downloader",
    "YouTube video downloader Windows",
    "YouTube playlist downloader",
    "YouTube to MP3 Windows desktop app",
    "open source video downloader",
    "yt-dlp GUI Windows",
  ],
  icons: {
    icon: withBasePath("/icons/yt-video-downloader.ico"),
  },
  verification: {
    google: "PY29a5L_JB1hkhUnVjLqnisFAi3_x2B7bIo6twwJyJ8",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#0B0D12] text-[#F5F5F5]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}

import { HeroSection } from "@/components/sections/HeroSection";
import { AppPreviewSection } from "@/components/sections/AppPreviewSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { DownloadSection } from "@/components/sections/DownloadSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { getFaqSchema, getSoftwareApplicationSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "YT Video Downloader — Free Windows Desktop Video & Audio Downloader",
  description:
    "Download YouTube videos up to 8K, inspect and download playlists, or extract MP3 audio on Windows 10 and 11 with YT Video Downloader—a free, open-source desktop app.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={getSoftwareApplicationSchema()} />
      <JsonLd data={getFaqSchema()} />
      <HeroSection />
      <AppPreviewSection />
      <FeaturesSection />
      <HowItWorksSection />
      <DownloadSection />
      <FaqSection />
    </>
  );
}

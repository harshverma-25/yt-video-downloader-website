import { HeroSection } from "@/components/sections/HeroSection";
import { AppPreviewSection } from "@/components/sections/AppPreviewSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { DownloadSection } from "@/components/sections/DownloadSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "YT Video Downloader",
  description:
    "A straightforward Windows desktop application for managing supported media downloads, with quality selection, playlist support, MP3 extraction, and a batch queue.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AppPreviewSection />
      <FeaturesSection />
      <HowItWorksSection />
      <DownloadSection />
      <FaqSection />
    </>
  );
}

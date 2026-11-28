import { HeroSection } from "@/components/sections/HeroSection";
import { AppPreviewSection } from "@/components/sections/AppPreviewSection";
import { OverviewSection } from "@/components/sections/OverviewSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { DownloadSection } from "@/components/sections/DownloadSection";
import { SystemResourcesSection } from "@/components/sections/SystemResourcesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import {
  getFaqSchema,
  getProjectSchema,
  getSoftwareApplicationSchema,
  getWebSiteSchema,
} from "@/lib/seo";

export const metadata = buildMetadata({
  title: "YT Video Downloader for Windows | Free Desktop App",
  description:
    "Download the open-source YT Video Downloader for Windows. A simple yt-dlp desktop interface with quality selection, playlist support, MP3 extraction and batch downloads.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={getWebSiteSchema()} />
      <JsonLd data={getProjectSchema()} />
      <JsonLd data={getSoftwareApplicationSchema()} />
      <JsonLd data={getFaqSchema()} />
      <HeroSection />
      <AppPreviewSection />
      <OverviewSection />
      <FeaturesSection />
      <HowItWorksSection />
      <DownloadSection />
      <SystemResourcesSection />
      <FaqSection />
    </>
  );
}

import Link from "next/link";
import { Download } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Features — 8K/4K Video, Playlist Inspector & MP3 Extraction",
  description:
    "Explore YT Video Downloader features: quality selection up to 8K, YouTube playlist inspector, MP3 audio extraction, batch download queue, and automatic dependency setup.",
  path: "/features/",
});

export default function FeaturesPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Features", path: "/features/" },
        ])}
      />
      <section className="relative overflow-hidden pt-14 pb-4 sm:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[260px] bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(100,139,255,0.09),transparent_72%)]"
        />
        <Container className="relative">
          <h1 className="animate-enter text-3xl font-medium tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl">
            Features
          </h1>
          <p className="animate-enter-delay-1 mt-3 max-w-2xl text-base leading-relaxed text-[#9298A5]">
            Everything included in YT Video Downloader—from resolution presets and playlist inspection to automatic dependency management.
          </p>
        </Container>
      </section>

      <FeaturesSection showDetails showMoreLink={false} />

      <section className="py-12 sm:py-16">
        <Container>
          <div className="glass-surface flex flex-col items-start justify-between gap-6 rounded-[14px] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-lg font-medium text-[#F5F5F5]">
                Ready to try it on Windows?
              </h2>
              <p className="mt-1 text-sm text-[#9298A5]">
                Download the installer or portable archive from GitHub Releases.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/download/"
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#648BFF] px-4 py-2.5 text-sm font-medium text-[#0B0D12] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28)] transition-[background-color,transform] duration-150 hover:bg-[#7A9CFF] active:scale-[0.98]"
              >
                <Download strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                <span>Download</span>
              </Link>
              <Link
                href="/docs/usage/"
                className="glass-surface glass-surface-hover inline-flex items-center rounded-[10px] px-4 py-2.5 text-sm font-medium text-[#F5F5F5] active:scale-[0.98]"
              >
                Read usage docs
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

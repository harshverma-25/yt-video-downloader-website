import Link from "next/link";
import { Download } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Features",
  description:
    "Explore YT Video Downloader features: quality selection up to 8K, YouTube playlist inspector, MP3 audio extraction, batch download queue, and automatic dependency management.",
  path: "/features/",
});

export default function FeaturesPage() {
  return (
    <>
      <section className="border-b border-white/[0.08] py-12 sm:py-16">
        <Container>
          <h1 className="text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
            Features
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#9298A5]">
            Everything included in YT Video Downloader—from resolution presets and playlist inspection to automatic dependency management.
          </p>
        </Container>
      </section>

      <FeaturesSection showDetails showMoreLink={false} />

      <section className="py-14 sm:py-16">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[12px] border border-white/[0.08] bg-[#141720] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-lg font-semibold text-[#F5F5F5]">
                Ready to try it on Windows?
              </h2>
              <p className="mt-1 text-sm text-[#9298A5]">
                Download the installer or portable archive from GitHub Releases.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/download/"
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#648BFF] px-4 py-2.5 text-sm font-medium text-[#0B0D12] transition-colors hover:bg-[#7A9CFF]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download</span>
              </Link>
              <Link
                href="/docs/usage/"
                className="inline-flex items-center rounded-[10px] border border-white/[0.12] bg-[#191D27] px-4 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-white/[0.22]"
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


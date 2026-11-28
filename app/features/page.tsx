import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { PRODUCT_NAME, withBasePath } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "YT Video Downloader Features | Windows Desktop App",
  description:
    "Explore YT Video Downloader features: quality selection up to 8K, YouTube playlist inspector, MP3 extraction, batch queue with progress and ETA, and auto dependency setup.",
  path: "/features/",
  absoluteTitle: true,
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
      <section className="relative overflow-hidden pt-10 pb-4 sm:pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[260px] bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(100,139,255,0.09),transparent_72%)]"
        />
        <Container className="relative">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Features" }]} />
          <h1 className="animate-enter text-3xl font-medium tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl">
            YT Video Downloader features
          </h1>
          <p className="animate-enter-delay-1 mt-3 max-w-2xl text-base leading-relaxed text-[#9298A5]">
            Built with Python and PySide6 over yt-dlp, FFmpeg, and Deno—covering resolution presets up to 8K, playlist inspection, MP3 audio extraction, and live queue monitoring.
          </p>
        </Container>
      </section>

      <FeaturesSection showDetails showMoreLink={false} />

      <section className="py-8 sm:py-12">
        <Container>
          <div className="glass-surface overflow-hidden rounded-[16px] p-2 sm:p-3">
            <Image
              src={withBasePath("/images/preview.png")}
              alt={`${PRODUCT_NAME} interface highlighting Single Video and YouTube Playlist tabs, quality selector, and queue columns for progress, speed, and ETA`}
              width={1920}
              height={1020}
              className="h-auto w-full rounded-[10px] border border-white/[0.06] object-cover"
            />
          </div>
          <p className="mt-3 text-center text-xs text-[#687080]">
            Main desktop window showing format presets, quality selection, and queue columns (title, preset, quality, size, progress, status, speed, ETA).
          </p>
        </Container>
      </section>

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

import Link from "next/link";
import { Download, Archive, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ReleaseVersionText } from "@/components/ui/ReleaseBadge";
import { DOWNLOAD_ASSETS, GITHUB_RELEASES_URL } from "@/lib/constants";

interface DownloadSectionProps {
  showAllReleasesPageLink?: boolean;
  headingAs?: "h1" | "h2";
}

export function DownloadSection({
  showAllReleasesPageLink = true,
  headingAs = "h2",
}: DownloadSectionProps) {
  const HeadingTag = headingAs;
  return (
    <section id="download" className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs text-[#687080] tabular-nums">
                Current release:{" "}
                <span className="font-medium text-[#F5F5F5]">
                  <ReleaseVersionText />
                </span>
              </p>
              <HeadingTag className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#F5F5F5] sm:text-3xl">
                Download for Windows
              </HeadingTag>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9298A5] sm:text-base">
                Choose between the standard Windows installer or the self-contained portable archive. Both target 64-bit Windows 10 and Windows 11.
              </p>
            </div>
            {showAllReleasesPageLink && (
              <Link
                href="/download/"
                className="text-sm font-medium text-[#648BFF] transition-opacity hover:opacity-80"
              >
                System requirements &amp; checksums &rarr;
              </Link>
            )}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {/* Installer */}
          <Reveal delayMs={60}>
            <div className="glass-surface glass-surface-hover flex h-full flex-col justify-between rounded-[14px] border-[#648BFF]/30 p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2.5 text-base font-medium text-[#F5F5F5]">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] border border-[#648BFF]/30 bg-[#648BFF]/10 text-[#648BFF]">
                      <Download strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {DOWNLOAD_ASSETS.installer.name}
                  </span>
                  <span className="rounded-[8px] border border-white/[0.08] bg-[#191D27] px-2.5 py-0.5 font-mono text-xs text-[#9298A5]">
                    .exe
                  </span>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-[#9298A5]">
                  {DOWNLOAD_ASSETS.installer.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-[#687080]">
                  <span>File: {DOWNLOAD_ASSETS.installer.fileName}</span>
                  <span>No admin UAC</span>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={DOWNLOAD_ASSETS.installer.url}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#648BFF] px-4 py-2.5 text-sm font-medium text-[#0B0D12] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28)] transition-[background-color,transform] duration-150 hover:bg-[#7A9CFF] active:scale-[0.99]"
                >
                  <Download strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                  <span>Download Installer</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Portable */}
          <Reveal delayMs={120}>
            <div className="glass-surface glass-surface-hover flex h-full flex-col justify-between rounded-[14px] p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2.5 text-base font-medium text-[#F5F5F5]">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] border border-white/[0.08] bg-[#191D27] text-[#9298A5]">
                      <Archive strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {DOWNLOAD_ASSETS.portable.name}
                  </span>
                  <span className="rounded-[8px] border border-white/[0.08] bg-[#191D27] px-2.5 py-0.5 font-mono text-xs text-[#9298A5]">
                    .zip
                  </span>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-[#9298A5]">
                  {DOWNLOAD_ASSETS.portable.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-[#687080]">
                  <span>File: {DOWNLOAD_ASSETS.portable.fileName}</span>
                  <span>0 registry entries</span>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={DOWNLOAD_ASSETS.portable.url}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] border border-white/[0.12] bg-[#191D27] px-4 py-2.5 text-sm font-medium text-[#F5F5F5] transition-[background-color,border-color,transform] duration-150 hover:border-white/[0.22] hover:bg-white/[0.06] active:scale-[0.99]"
                >
                  <Archive strokeWidth={1.5} className="h-4 w-4 text-[#9298A5]" aria-hidden="true" />
                  <span>Download Portable ZIP</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#687080]">
          <span>Direct downloads are served from GitHub Releases.</span>
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#9298A5] transition-colors hover:text-[#F5F5F5]"
          >
            <span>View all releases on GitHub</span>
            <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}

import Link from "next/link";
import { Download, Archive, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ReleaseVersionText } from "@/components/ui/ReleaseBadge";
import { DOWNLOAD_ASSETS, GITHUB_RELEASES_URL } from "@/lib/constants";

interface DownloadSectionProps {
  showAllReleasesPageLink?: boolean;
}

export function DownloadSection({
  showAllReleasesPageLink = true,
}: DownloadSectionProps) {
  return (
    <section id="download" className="border-b border-white/[0.08] py-16 sm:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-[10px] border border-white/[0.08] bg-[#141720] px-3 py-1 font-mono text-xs text-[#9298A5]">
              <span>Current release:</span>
              <span className="font-semibold text-[#F5F5F5]">
                <ReleaseVersionText />
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#F5F5F5] sm:text-3xl">
              Download for Windows
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9298A5] sm:text-base">
              Choose between the standard Windows installer or the self-contained portable archive. Both target 64-bit Windows 10 and Windows 11.
            </p>
          </div>
          {showAllReleasesPageLink && (
            <Link
              href="/download/"
              className="text-sm font-medium text-[#648BFF] transition-opacity hover:opacity-85"
            >
              System requirements &amp; checksums &rarr;
            </Link>
          )}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {/* Installer */}
          <div className="flex flex-col justify-between rounded-[12px] border border-white/[0.08] bg-[#141720] p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-base font-semibold text-[#F5F5F5]">
                  <Download className="h-4 w-4 text-[#648BFF]" aria-hidden="true" />
                  {DOWNLOAD_ASSETS.installer.name}
                </span>
                <span className="rounded-[8px] border border-white/[0.08] bg-[#191D27] px-2.5 py-0.5 font-mono text-xs text-[#9298A5]">
                  .exe
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#9298A5]">
                {DOWNLOAD_ASSETS.installer.description}
              </p>
              <p className="mt-3 font-mono text-xs text-[#9298A5]">
                File: {DOWNLOAD_ASSETS.installer.fileName}
              </p>
            </div>

            <div className="mt-6">
              <a
                href={DOWNLOAD_ASSETS.installer.url}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#648BFF] px-4 py-2.5 text-sm font-medium text-[#0B0D12] transition-colors hover:bg-[#7A9CFF]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Installer</span>
              </a>
            </div>
          </div>

          {/* Portable */}
          <div className="flex flex-col justify-between rounded-[12px] border border-white/[0.08] bg-[#141720] p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-base font-semibold text-[#F5F5F5]">
                  <Archive className="h-4 w-4 text-[#648BFF]" aria-hidden="true" />
                  {DOWNLOAD_ASSETS.portable.name}
                </span>
                <span className="rounded-[8px] border border-white/[0.08] bg-[#191D27] px-2.5 py-0.5 font-mono text-xs text-[#9298A5]">
                  .zip
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#9298A5]">
                {DOWNLOAD_ASSETS.portable.description}
              </p>
              <p className="mt-3 font-mono text-xs text-[#9298A5]">
                File: {DOWNLOAD_ASSETS.portable.fileName}
              </p>
            </div>

            <div className="mt-6">
              <a
                href={DOWNLOAD_ASSETS.portable.url}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] border border-white/[0.14] bg-[#191D27] px-4 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-white/[0.24] hover:bg-white/[0.06]"
              >
                <Archive className="h-4 w-4" aria-hidden="true" />
                <span>Download Portable ZIP</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#9298A5]">
          <span>
            Direct downloads are served directly from GitHub Releases.
          </span>
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#F5F5F5] transition-colors hover:text-[#648BFF]"
          >
            <span>View all releases on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}


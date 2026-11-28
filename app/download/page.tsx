import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldCheck, RefreshCw, Terminal } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { CopyButton } from "@/components/ui/CopyButton";
import { DownloadSection } from "@/components/sections/DownloadSection";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  GITHUB_LATEST_RELEASE_URL,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
} from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema, getSoftwareApplicationSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Download YT Video Downloader for Windows",
  description:
    "Get the latest YT Video Downloader for Windows. Choose the installer or portable ZIP, review system requirements and follow the installation guide.",
  path: "/download/",
  absoluteTitle: true,
});

const SHA256_COMMAND = `Get-FileHash .\\YT-Video-Downloader-Setup.exe -Algorithm SHA256\nGet-FileHash .\\YT-Video-Downloader-Portable.zip -Algorithm SHA256`;

export default function DownloadPage() {
  return (
    <>
      <JsonLd data={getSoftwareApplicationSchema()} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Download", path: "/download/" },
        ])}
      />

      <div className="pt-8">
        <Container>
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Download" }]} />
        </Container>
      </div>

      <DownloadSection showAllReleasesPageLink={false} headingAs="h1" />

      <section className="py-10 sm:py-12">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            {/* System requirements */}
            <div className="glass-surface rounded-[14px] p-6">
              <div className="flex items-center gap-2 text-base font-medium text-[#F5F5F5]">
                <CheckCircle2 strokeWidth={1.5} className="h-4 w-4 text-[#9298A5]" aria-hidden="true" />
                <h2>System requirements</h2>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex flex-col gap-0.5 border-b border-white/[0.06] pb-2.5 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="text-[#9298A5]">Operating system</dt>
                  <dd className="font-medium text-[#F5F5F5]">Windows 10 or Windows 11 (64-bit)</dd>
                </div>
                <div className="flex flex-col gap-0.5 border-b border-white/[0.06] pb-2.5 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="text-[#9298A5]">Architecture</dt>
                  <dd className="font-medium text-[#F5F5F5]">x64 (Intel / AMD)</dd>
                </div>
                <div className="flex flex-col gap-0.5 border-b border-white/[0.06] pb-2.5 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="text-[#9298A5]">Privileges</dt>
                  <dd className="font-medium text-[#F5F5F5]">Standard user (no Admin UAC)</dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="text-[#9298A5]">Network</dt>
                  <dd className="font-medium text-[#F5F5F5]">Internet for media &amp; initial tools</dd>
                </div>
              </dl>
            </div>

            {/* Release notes & updates */}
            <div className="glass-surface rounded-[14px] p-6">
              <div className="flex items-center gap-2 text-base font-medium text-[#F5F5F5]">
                <RefreshCw strokeWidth={1.5} className="h-4 w-4 text-[#9298A5]" aria-hidden="true" />
                <h2>Updating, release notes &amp; source</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#9298A5]">
                To update YT Video Downloader, download the newest Installer or Portable ZIP and install or extract over your existing copy. Your settings and downloaded tools are preserved.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#9298A5]">
                The underlying <code className="rounded-[6px] border border-white/[0.08] bg-[#191D27] px-1.5 py-0.5 font-mono text-xs text-[#F5F5F5]">yt-dlp</code> binary also supports self-updating directly.
              </p>
              <div className="mt-5 flex flex-wrap gap-4 text-sm">
                <a
                  href={GITHUB_LATEST_RELEASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#648BFF] hover:opacity-85"
                >
                  <span>Latest release notes</span>
                  <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={GITHUB_RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#F5F5F5] hover:text-[#648BFF]"
                >
                  <span>All releases</span>
                  <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#F5F5F5] hover:text-[#648BFF]"
                >
                  <span>GitHub source code</span>
                  <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-16">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            {/* Installation instructions */}
            <div className="glass-surface rounded-[14px] p-6">
              <div className="flex items-center gap-2 text-base font-medium text-[#F5F5F5]">
                <ShieldCheck strokeWidth={1.5} className="h-4 w-4 text-[#9298A5]" aria-hidden="true" />
                <h2>Installation instructions</h2>
              </div>
              <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-[#9298A5]">
                <li>
                  <strong className="font-medium text-[#F5F5F5]">Installer:</strong> Run{" "}
                  <code className="rounded-[6px] border border-white/[0.08] bg-[#191D27] px-1.5 py-0.5 font-mono text-xs text-[#F5F5F5]">
                    YT-Video-Downloader-Setup.exe
                  </code>{" "}
                  and follow the setup wizard.
                </li>
                <li>
                  <strong className="font-medium text-[#F5F5F5]">Portable:</strong> Extract{" "}
                  <code className="rounded-[6px] border border-white/[0.08] bg-[#191D27] px-1.5 py-0.5 font-mono text-xs text-[#F5F5F5]">
                    YT-Video-Downloader-Portable.zip
                  </code>{" "}
                  to any folder and launch{" "}
                  <code className="rounded-[6px] border border-white/[0.08] bg-[#191D27] px-1.5 py-0.5 font-mono text-xs text-[#F5F5F5]">
                    YT-Video-Downloader.exe
                  </code>.
                </li>
                <li>
                  <strong className="font-medium text-[#F5F5F5]">SmartScreen:</strong> Because the binary is not signed with an enterprise EV certificate, Windows SmartScreen may show a prompt. See the{" "}
                  <Link href="/docs/installation/" className="text-[#648BFF] underline underline-offset-2">
                    Installation guide
                  </Link>{" "}
                  for details.
                </li>
                <li>
                  <strong className="font-medium text-[#F5F5F5]">First launch:</strong> Allow the app a moment to download{" "}
                  <code className="rounded-[6px] border border-white/[0.08] bg-[#191D27] px-1.5 py-0.5 font-mono text-xs text-[#F5F5F5]">yt-dlp</code>,{" "}
                  <code className="rounded-[6px] border border-white/[0.08] bg-[#191D27] px-1.5 py-0.5 font-mono text-xs text-[#F5F5F5]">ffmpeg</code>, and{" "}
                  <code className="rounded-[6px] border border-white/[0.08] bg-[#191D27] px-1.5 py-0.5 font-mono text-xs text-[#F5F5F5]">deno</code>.
                </li>
              </ol>
            </div>

            {/* SHA-256 verification */}
            <div className="glass-surface rounded-[14px] p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-base font-medium text-[#F5F5F5]">
                  <Terminal strokeWidth={1.5} className="h-4 w-4 text-[#9298A5]" aria-hidden="true" />
                  <h2>SHA-256 verification</h2>
                </div>
                <CopyButton text={SHA256_COMMAND} label="Copy" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#9298A5]">
                After downloading a release file, compute its SHA-256 hash in PowerShell and compare it against the digest on the GitHub Release page:
              </p>
              <pre className="mt-4 overflow-x-auto rounded-[10px] border border-white/[0.08] bg-[#0B0D12]/90 p-3.5 font-mono text-xs leading-relaxed text-[#F5F5F5]">
                <code>{SHA256_COMMAND}</code>
              </pre>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

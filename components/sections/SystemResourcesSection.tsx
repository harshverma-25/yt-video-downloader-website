import Link from "next/link";
import { BookOpen, CheckCircle2, FileText, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function SystemResourcesSection() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="glass-surface h-full rounded-[14px] p-6">
              <div className="flex items-center gap-2 text-base font-medium text-[#F5F5F5]">
                <CheckCircle2 strokeWidth={1.5} className="h-4 w-4 text-[#9298A5]" aria-hidden="true" />
                <h2>System requirements</h2>
              </div>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex flex-col gap-0.5 border-b border-white/[0.06] pb-2 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="text-[#9298A5]">Operating system</dt>
                  <dd className="font-medium text-[#F5F5F5]">Windows 10 or Windows 11 (64-bit)</dd>
                </div>
                <div className="flex flex-col gap-0.5 border-b border-white/[0.06] pb-2 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="text-[#9298A5]">Architecture</dt>
                  <dd className="font-medium text-[#F5F5F5]">x64 (Intel / AMD)</dd>
                </div>
                <div className="flex flex-col gap-0.5 border-b border-white/[0.06] pb-2 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="text-[#9298A5]">Admin rights</dt>
                  <dd className="font-medium text-[#F5F5F5]">Not required (user-level install)</dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="text-[#9298A5]">Runtime dependencies</dt>
                  <dd className="font-medium text-[#F5F5F5]">Auto-managed (yt-dlp, FFmpeg, Deno)</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="glass-surface flex h-full flex-col justify-between rounded-[14px] p-6">
              <div>
                <div className="flex items-center gap-2 text-base font-medium text-[#F5F5F5]">
                  <BookOpen strokeWidth={1.5} className="h-4 w-4 text-[#9298A5]" aria-hidden="true" />
                  <h2>Documentation &amp; Windows guides</h2>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9298A5]">
                  Step-by-step guides for installing YT Video Downloader, choosing formats, inspecting playlists, and troubleshooting yt-dlp or FFmpeg errors on Windows.
                </p>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  <Link
                    href="/docs/installation/"
                    className="flex items-center justify-between rounded-[10px] border border-white/[0.07] bg-[#191D27]/75 px-3.5 py-2.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-white/[0.16]"
                  >
                    <span>Installation &amp; SmartScreen</span>
                    <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5 text-[#687080]" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/docs/usage/"
                    className="flex items-center justify-between rounded-[10px] border border-white/[0.07] bg-[#191D27]/75 px-3.5 py-2.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-white/[0.16]"
                  >
                    <span>Usage &amp; playlists</span>
                    <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5 text-[#687080]" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/docs/troubleshooting/"
                    className="flex items-center justify-between rounded-[10px] border border-white/[0.07] bg-[#191D27]/75 px-3.5 py-2.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-white/[0.16]"
                  >
                    <span>Troubleshooting &amp; logs</span>
                    <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5 text-[#687080]" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/blog/"
                    className="flex items-center justify-between rounded-[10px] border border-white/[0.07] bg-[#191D27]/75 px-3.5 py-2.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-white/[0.16]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <FileText strokeWidth={1.5} className="h-3.5 w-3.5 text-[#648BFF]" aria-hidden="true" />
                      <span>yt-dlp tutorials</span>
                    </span>
                    <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5 text-[#687080]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}


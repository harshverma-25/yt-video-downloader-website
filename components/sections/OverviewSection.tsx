import Link from "next/link";
import { Terminal, AppWindow } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function OverviewSection() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="glass-surface flex h-full flex-col justify-between rounded-[14px] p-6 sm:p-7">
              <div>
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] border border-white/[0.08] bg-[#191D27] text-[#9298A5]">
                  <AppWindow strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-lg font-medium tracking-[-0.01em] text-[#F5F5F5]">
                  What is YT Video Downloader?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9298A5]">
                  YT Video Downloader is an independent, open-source Windows desktop application built with Python and PySide6 (Qt). It provides a structured graphical interface over <code className="rounded-[6px] border border-white/[0.08] bg-[#191D27] px-1.5 py-0.5 font-mono text-xs text-[#F5F5F5]">yt-dlp</code>, FFmpeg, and Deno so you can download supported single videos, audio tracks, and playlists without memorizing terminal flags.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-4 border-t border-white/[0.06] pt-4 text-xs">
                <Link
                  href="/docs/installation/"
                  className="font-medium text-[#648BFF] hover:opacity-80"
                >
                  Installation guide &rarr;
                </Link>
                <Link
                  href="/about/"
                  className="font-medium text-[#9298A5] transition-colors hover:text-[#F5F5F5]"
                >
                  About the project &rarr;
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="glass-surface flex h-full flex-col justify-between rounded-[14px] p-6 sm:p-7">
              <div>
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] border border-white/[0.08] bg-[#191D27] text-[#9298A5]">
                  <Terminal strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-lg font-medium tracking-[-0.01em] text-[#F5F5F5]">
                  Why use a graphical interface instead of the command line?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9298A5]">
                  Command-line tools are powerful, but manually typing format selectors, managing FFmpeg paths, or filtering 50-video playlists in PowerShell slows down everyday tasks. YT Video Downloader sets up dependencies automatically, exposes resolution presets up to 8K, shows a searchable playlist table, and tracks batch progress, speed, and ETA visually.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-4 border-t border-white/[0.06] pt-4 text-xs">
                <Link
                  href="/docs/usage/"
                  className="font-medium text-[#648BFF] hover:opacity-80"
                >
                  Read usage guide &rarr;
                </Link>
                <Link
                  href="/blog/"
                  className="font-medium text-[#9298A5] transition-colors hover:text-[#F5F5F5]"
                >
                  Browse tutorials &rarr;
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}


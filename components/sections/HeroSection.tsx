import Link from "next/link";
import { Download } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ReleaseVersionText } from "@/components/ui/ReleaseBadge";
import { GITHUB_REPO_URL } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-14 pb-10 sm:pt-20 sm:pb-12">
      {/* Subtle top studio atmosphere behind the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(100,139,255,0.11),transparent_72%)]"
      />

      <Container className="relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="animate-enter glass-surface inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full px-3.5 py-1.5 font-mono text-xs text-[#9298A5] tabular-nums">
            <span className="h-1.5 w-1.5 rounded-full bg-[#648BFF]" aria-hidden="true" />
            <span className="text-[#F5F5F5]">Windows 10 / 11</span>
            <span className="text-[#687080]" aria-hidden="true">&middot;</span>
            <span>Open Source</span>
            <span className="text-[#687080]" aria-hidden="true">&middot;</span>
            <span>
              <ReleaseVersionText />
            </span>
          </div>

          <h1 className="animate-enter-delay-1 mt-6 text-4xl font-medium tracking-[-0.035em] text-[#F5F5F5] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
            YT Video Downloader for Windows
          </h1>

          <p className="animate-enter-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-[#9298A5] sm:text-[17px]">
            A simple Windows desktop interface for yt-dlp. Manage supported media downloads with quality selection, playlist support, audio extraction and a convenient download queue.
          </p>

          <div className="animate-enter-delay-3 mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/download/"
              className="inline-flex items-center gap-2 rounded-[10px] bg-[#648BFF] px-5 py-2.5 text-sm font-medium text-[#0B0D12] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28)] transition-[background-color,transform] duration-150 hover:bg-[#7A9CFF] active:scale-[0.98]"
            >
              <Download strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
              <span>Download for Windows</span>
            </Link>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-surface glass-surface-hover inline-flex items-center gap-2 rounded-[10px] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] active:scale-[0.98]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4 text-[#9298A5]"
                aria-hidden="true"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>View on GitHub</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

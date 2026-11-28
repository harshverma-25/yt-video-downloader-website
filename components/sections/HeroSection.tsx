import Link from "next/link";
import { Download, Github, Monitor, Code2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ReleaseVersionText } from "@/components/ui/ReleaseBadge";
import { GITHUB_REPO_URL } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="border-b border-white/[0.08] py-16 sm:py-24">
      <Container>
        <div className="max-w-3xl">
          <div className="mb-6 flex flex-wrap items-center gap-2.5 text-xs text-[#9298A5]">
            <span className="inline-flex items-center gap-1.5 rounded-[10px] border border-white/[0.08] bg-[#141720] px-3 py-1">
              <Monitor className="h-3.5 w-3.5 text-[#648BFF]" aria-hidden="true" />
              <span>Windows 10 / 11 (64-bit)</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[10px] border border-white/[0.08] bg-[#141720] px-3 py-1">
              <Code2 className="h-3.5 w-3.5 text-[#648BFF]" aria-hidden="true" />
              <span>Open Source &middot; The Unlicense</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[10px] border border-white/[0.08] bg-[#141720] px-3 py-1 font-mono">
              Latest: <ReleaseVersionText />
            </span>
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl">
            Download media. Keep it simple.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9298A5] sm:text-lg">
            A straightforward Windows desktop application for managing supported media downloads, with quality selection, playlist support and a clean interface.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/download/"
              className="inline-flex items-center gap-2 rounded-[10px] bg-[#648BFF] px-5 py-3 text-sm font-medium text-[#0B0D12] transition-colors hover:bg-[#7A9CFF]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download for Windows</span>
            </Link>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[10px] border border-white/[0.12] bg-[#141720] px-5 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-white/[0.22] hover:bg-[#191D27]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View on GitHub</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

import { Container } from "@/components/ui/Container";
import { GITHUB_ISSUES_URL, GITHUB_RELEASES_URL, GITHUB_REPO_URL } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "About",
  description:
    "About YT Video Downloader: architecture, open-source licensing under The Unlicense, and attribution for yt-dlp, FFmpeg, Deno, and PySide6.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-14 pb-4 sm:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[260px] bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(100,139,255,0.09),transparent_72%)]"
        />
        <Container className="relative">
          <h1 className="animate-enter text-3xl font-medium tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl">
            About YT Video Downloader
          </h1>
          <p className="animate-enter-delay-1 mt-3 max-w-2xl text-base leading-relaxed text-[#9298A5]">
            An open-source Windows desktop application built to provide a clean graphical interface over modern media extraction tools.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="glass-surface rounded-[14px] p-6">
              <h2 className="text-lg font-medium text-[#F5F5F5]">Technology &amp; attribution</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9298A5]">
                YT Video Downloader is written in Python using PySide6 (Qt) for its native Windows interface, packaged with PyInstaller and Inno Setup, and powered by established open-source tools:
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#9298A5]">
                <li>
                  <strong className="font-medium text-[#F5F5F5]">yt-dlp:</strong> Core media extraction and multi-fragment download engine.
                </li>
                <li>
                  <strong className="font-medium text-[#F5F5F5]">FFmpeg &amp; FFprobe:</strong> Stream muxing and MP3 audio extraction.
                </li>
                <li>
                  <strong className="font-medium text-[#F5F5F5]">Deno:</strong> JavaScript runtime used by yt-dlp for modern stream challenges.
                </li>
              </ul>
            </div>

            <div className="glass-surface rounded-[14px] p-6">
              <h2 className="text-lg font-medium text-[#F5F5F5]">License &amp; responsible use</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9298A5]">
                This project is released into the public domain under{" "}
                <strong className="font-medium text-[#F5F5F5]">The Unlicense</strong>. Originally forked and customized from open-source work by{" "}
                <code className="rounded-[6px] border border-white/[0.08] bg-[#191D27] px-1.5 py-0.5 font-mono text-xs text-[#F5F5F5]">
                  dsymbol
                </code>
                , it is maintained as an independent project.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#9298A5]">
                Users must only download content they own, have explicit permission to download, or are otherwise legally authorized to download under applicable copyright law and platform terms of service.
              </p>
              <div className="mt-5 flex flex-wrap gap-4 text-sm">
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#648BFF] underline underline-offset-2"
                >
                  Source repository
                </a>
                <a
                  href={GITHUB_RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#648BFF] underline underline-offset-2"
                >
                  Releases
                </a>
                <a
                  href={GITHUB_ISSUES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#648BFF] underline underline-offset-2"
                >
                  Issue tracker
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

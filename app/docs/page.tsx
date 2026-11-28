import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { DocsShell } from "@/components/layout/DocsShell";
import { getAllDocs } from "@/lib/docs";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Documentation",
  description:
    "Documentation for YT Video Downloader: Windows installation, SmartScreen, URL and playlist usage, MP3 extraction, and troubleshooting.",
  path: "/docs/",
});

export default function DocsOverviewPage() {
  const docs = getAllDocs();

  return (
    <DocsShell docs={docs}>
      <div className="border-b border-white/[0.08] pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#648BFF]">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Guides</span>
        </div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
          Documentation
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#9298A5]">
          Practical guides for installing YT Video Downloader on Windows, downloading videos or playlists, and resolving common issues.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {docs.map((doc) => (
          <Link
            key={doc.slug}
            href={`/docs/${doc.slug}/`}
            className="group flex flex-col justify-between rounded-[12px] border border-white/[0.08] bg-[#141720] p-5 transition-colors hover:border-white/[0.18] hover:bg-[#191D27]"
          >
            <div>
              <h2 className="text-base font-semibold text-[#F5F5F5]">
                {doc.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#9298A5]">
                {doc.description}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#648BFF]">
              <span>Read guide</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </div>
    </DocsShell>
  );
}


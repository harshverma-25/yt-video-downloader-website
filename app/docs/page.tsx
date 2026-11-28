import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { DocsShell } from "@/components/layout/DocsShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getAllDocs } from "@/lib/docs";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Documentation — Windows Installation, Usage & Troubleshooting",
  description:
    "Official documentation for YT Video Downloader: Windows installation, SmartScreen explanation, playlist usage, MP3 extraction, and troubleshooting yt-dlp errors.",
  path: "/docs/",
});

export default function DocsOverviewPage() {
  const docs = getAllDocs();

  return (
    <DocsShell docs={docs}>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Documentation", path: "/docs/" },
        ])}
      />
      <div className="border-b border-white/[0.08] pb-6">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Documentation" }]} />
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#648BFF]">
          <BookOpen strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Guides</span>
        </div>
        <h1 className="mt-2 text-3xl font-medium tracking-[-0.025em] text-[#F5F5F5] sm:text-4xl">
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
            className="glass-surface glass-surface-hover group flex flex-col justify-between rounded-[14px] p-5"
          >
            <div>
              <h2 className="text-base font-medium text-[#F5F5F5]">
                {doc.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#9298A5]">
                {doc.description}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#648BFF]">
              <span>Read guide</span>
              <ArrowRight
                strokeWidth={1.5}
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </div>

      <div className="glass-surface mt-8 flex flex-col justify-between gap-4 rounded-[14px] p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-sm font-medium text-[#F5F5F5]">
            Looking for yt-dlp tutorials?
          </h2>
          <p className="mt-1 text-xs text-[#9298A5]">
            Read step-by-step guides on Windows installation, quality selection, MP3 audio extraction, and fixing common errors.
          </p>
        </div>
        <Link
          href="/blog/"
          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#648BFF] hover:opacity-80"
        >
          <span>Browse all tutorials</span>
          <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </DocsShell>
  );
}

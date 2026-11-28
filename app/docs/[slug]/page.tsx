import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DocsShell } from "@/components/layout/DocsShell";
import { getAllDocs, getDocBySlug } from "@/lib/docs";
import { buildMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllDocs().map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = await getDocBySlug(slug);
  if (!doc) {
    return buildMetadata({
      title: "Documentation",
      description: "YT Video Downloader documentation.",
      path: "/docs/",
    });
  }

  return buildMetadata({
    title: `${doc.title} — Documentation`,
    description: doc.description,
    path: `/docs/${doc.slug}/`,
  });
}

export default async function DocDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const docs = getAllDocs();
  const doc = await getDocBySlug(slug);

  if (!doc) {
    notFound();
  }

  const currentIndex = docs.findIndex((item) => item.slug === slug);
  const prevDoc = currentIndex > 0 ? docs[currentIndex - 1] : null;
  const nextDoc =
    currentIndex >= 0 && currentIndex < docs.length - 1
      ? docs[currentIndex + 1]
      : null;

  return (
    <DocsShell docs={docs} activeSlug={doc.slug}>
      <article>
        <header className="border-b border-white/[0.08] pb-6">
          <div className="flex items-center gap-2 text-xs text-[#9298A5]">
            <Link href="/docs/" className="hover:text-[#F5F5F5]">
              Documentation
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#F5F5F5]">{doc.title}</span>
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
            {doc.title}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-[#9298A5]">
            {doc.description}
          </p>
        </header>

        <div
          className="doc-prose mt-8"
          dangerouslySetInnerHTML={{ __html: doc.html }}
        />

        <nav
          aria-label="Documentation pagination"
          className="mt-12 grid gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-2"
        >
          {prevDoc ? (
            <Link
              href={`/docs/${prevDoc.slug}/`}
              className="flex flex-col rounded-[10px] border border-white/[0.08] bg-[#141720] p-4 transition-colors hover:border-white/[0.16]"
            >
              <span className="inline-flex items-center gap-1 text-xs text-[#9298A5]">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous
              </span>
              <span className="mt-1 text-sm font-medium text-[#F5F5F5]">
                {prevDoc.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextDoc && (
            <Link
              href={`/docs/${nextDoc.slug}/`}
              className="flex flex-col items-end rounded-[10px] border border-white/[0.08] bg-[#141720] p-4 text-right transition-colors hover:border-white/[0.16]"
            >
              <span className="inline-flex items-center gap-1 text-xs text-[#9298A5]">
                Next
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-1 text-sm font-medium text-[#F5F5F5]">
                {nextDoc.title}
              </span>
            </Link>
          )}
        </nav>
      </article>
    </DocsShell>
  );
}


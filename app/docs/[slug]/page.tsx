import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DocsShell } from "@/components/layout/DocsShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { PRODUCT_NAME, SITE_URL } from "@/lib/constants";
import { getAllDocs, getDocBySlug } from "@/lib/docs";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema } from "@/lib/seo";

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
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: doc.title,
          description: doc.description,
          url: `${SITE_URL}/docs/${doc.slug}/`,
          about: {
            "@type": "SoftwareApplication",
            name: PRODUCT_NAME,
          },
        }}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Documentation", path: "/docs/" },
          { name: doc.title, path: `/docs/${doc.slug}/` },
        ])}
      />
      <article>
        <header className="border-b border-white/[0.08] pb-6">
          <div className="flex items-center gap-2 text-xs text-[#9298A5]">
            <Link href="/docs/" className="hover:text-[#F5F5F5]">
              Documentation
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#F5F5F5]">{doc.title}</span>
          </div>
          <h1 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-[#F5F5F5] sm:text-4xl">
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
              className="glass-surface glass-surface-hover flex flex-col rounded-[12px] p-4"
            >
              <span className="inline-flex items-center gap-1 text-xs text-[#687080]">
                <ArrowLeft strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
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
              className="glass-surface glass-surface-hover flex flex-col items-end rounded-[12px] p-4 text-right"
            >
              <span className="inline-flex items-center gap-1 text-xs text-[#687080]">
                Next
                <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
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


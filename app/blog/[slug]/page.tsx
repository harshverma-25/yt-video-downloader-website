import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import { GITHUB_REPO_URL, PRODUCT_NAME, SITE_URL } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return buildMetadata({
      title: "Guides",
      description: "Windows yt-dlp guides for YT Video Downloader.",
      path: "/blog/",
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}/`,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = getAllBlogPosts();
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const idx = posts.findIndex((p) => p.slug === slug);
  const prevPost = idx > 0 ? posts[idx - 1] : null;
  const nextPost = idx >= 0 && idx < posts.length - 1 ? posts[idx + 1] : null;

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <div className="mx-auto max-w-3xl">
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "Article",
              headline: post.title,
              description: post.description,
              datePublished: post.publishedAt,
              dateModified: post.updatedAt,
              author: {
                "@type": "Person",
                name: post.author,
                url: GITHUB_REPO_URL,
              },
              publisher: {
                "@type": "Organization",
                name: PRODUCT_NAME,
                url: `${SITE_URL}/`,
              },
              image: `${SITE_URL}/images/og-image.png`,
              mainEntityOfPage: `${SITE_URL}/blog/${post.slug}/`,
            }}
          />
          <JsonLd
            data={getBreadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Guides", path: "/blog/" },
              { name: post.title, path: `/blog/${post.slug}/` },
            ])}
          />

          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Guides", href: "/blog/" },
              { name: post.title },
            ]}
          />

          <article>
            <header className="border-b border-white/[0.08] pb-6">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#687080]">
                <span className="text-[#648BFF]">{post.category}</span>
                <span aria-hidden="true">&middot;</span>
                <span>By {post.author}</span>
                <span aria-hidden="true">&middot;</span>
                <span>
                  Published <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                </span>
                <span aria-hidden="true">&middot;</span>
                <span>
                  Updated <time dateTime={post.updatedAt}>{post.updatedAt}</time>
                </span>
                <span aria-hidden="true">&middot;</span>
                <span>{post.readingTime}</span>
              </div>
              <h1 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-[#F5F5F5] sm:text-4xl">
                {post.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#9298A5]">
                {post.description}
              </p>
            </header>

            <div
              className="doc-prose mt-8"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />
          </article>

          {/* Product CTA & related docs */}
          <div className="glass-surface mt-10 flex flex-col justify-between gap-4 rounded-[14px] p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-medium text-[#F5F5F5]">
                Try YT Video Downloader on Windows
              </h2>
              <p className="mt-1 text-xs text-[#9298A5]">
                Free, open-source desktop interface for yt-dlp, FFmpeg, and Deno. Only download content you own or are authorized to save.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                href="/download/"
                className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#648BFF] px-4 py-2 text-xs font-medium text-[#0B0D12] transition-colors hover:bg-[#7A9CFF]"
              >
                <Download strokeWidth={1.75} className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download</span>
              </Link>
              <Link
                href={post.relatedDoc}
                className="rounded-[10px] border border-white/[0.12] bg-[#191D27] px-3.5 py-2 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-white/[0.2]"
              >
                Related docs
              </Link>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[10px] border border-white/[0.12] bg-[#191D27] px-3.5 py-2 text-xs font-medium text-[#9298A5] transition-colors hover:text-[#F5F5F5]"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* Prev / Next */}
          <nav
            aria-label="Tutorial navigation"
            className="mt-8 grid gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-2"
          >
            {prevPost ? (
              <Link
                href={`/blog/${prevPost.slug}/`}
                className="glass-surface glass-surface-hover flex flex-col rounded-[12px] p-4"
              >
                <span className="inline-flex items-center gap-1 text-xs text-[#687080]">
                  <ArrowLeft strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous guide
                </span>
                <span className="mt-1 text-sm font-medium text-[#F5F5F5]">
                  {prevPost.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextPost && (
              <Link
                href={`/blog/${nextPost.slug}/`}
                className="glass-surface glass-surface-hover flex flex-col items-end rounded-[12px] p-4 text-right"
              >
                <span className="inline-flex items-center gap-1 text-xs text-[#687080]">
                  Next guide
                  <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1 text-sm font-medium text-[#F5F5F5]">
                  {nextPost.title}
                </span>
              </Link>
            )}
          </nav>
        </div>
      </Container>
    </section>
  );
}


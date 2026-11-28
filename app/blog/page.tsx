import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAllBlogPosts } from "@/lib/blog";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Windows yt-dlp Guides & Tutorials",
  description:
    "Practical Windows guides for using yt-dlp with a graphical interface or command line: installation, video quality selection, playlist downloads, MP3 extraction, and error fixes.",
  path: "/blog/",
});

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/blog/" },
        ])}
      />
      <section className="relative overflow-hidden pt-10 pb-6 sm:pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[260px] bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(100,139,255,0.09),transparent_72%)]"
        />
        <Container className="relative">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Guides" }]} />
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#648BFF]">
            <BookOpen strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tutorials &amp; Guides</span>
          </div>
          <h1 className="animate-enter mt-2 text-3xl font-medium tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl">
            Windows yt-dlp Guides
          </h1>
          <p className="animate-enter-delay-1 mt-3 max-w-2xl text-base leading-relaxed text-[#9298A5]">
            Original, practical walkthroughs for downloading supported media on Windows using YT Video Downloader or the underlying yt-dlp and FFmpeg tools.
          </p>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}/`}
                className="glass-surface glass-surface-hover group flex flex-col justify-between rounded-[14px] p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#687080]">
                    <span className="text-[#648BFF]">{post.category}</span>
                    <span aria-hidden="true">&middot;</span>
                    <time dateTime={post.updatedAt}>{post.updatedAt}</time>
                    <span aria-hidden="true">&middot;</span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h2 className="mt-3 text-lg font-medium tracking-[-0.01em] text-[#F5F5F5]">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#9298A5]">
                    {post.description}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#648BFF]">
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
        </Container>
      </section>
    </>
  );
}


import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  readingTime: string;
  category: string;
  relatedDoc: string;
  order: number;
}

export interface BlogPostData extends BlogPostMeta {
  html: string;
}

export function getAllBlogPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
    const { data } = matter(raw);

    return {
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ""),
      publishedAt: String(data.publishedAt ?? "2026-11-28"),
      updatedAt: String(data.updatedAt ?? data.publishedAt ?? "2026-11-28"),
      author: String(data.author ?? "Harsh Verma"),
      readingTime: String(data.readingTime ?? "4 min read"),
      category: String(data.category ?? "Guide"),
      relatedDoc: String(data.relatedDoc ?? "/docs/"),
      order: Number(data.order ?? 99),
    };
  });

  return posts.sort((a, b) => a.order - b.order);
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPostData | null> {
  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const processed = await remark().use(remarkGfm).use(remarkHtml).process(content);

  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    publishedAt: String(data.publishedAt ?? "2026-11-28"),
    updatedAt: String(data.updatedAt ?? data.publishedAt ?? "2026-11-28"),
    author: String(data.author ?? "Harsh Verma"),
    readingTime: String(data.readingTime ?? "4 min read"),
    category: String(data.category ?? "Guide"),
    relatedDoc: String(data.relatedDoc ?? "/docs/"),
    order: Number(data.order ?? 99),
    html: processed.toString(),
  };
}


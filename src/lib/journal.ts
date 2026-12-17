import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { JournalCategory } from "@/data/journal";

const JOURNAL_CONTENT_DIR = path.join(process.cwd(), "src", "content", "journal");

export interface JournalArticleMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  updatedAt?: string;
  category: JournalCategory;
  tags: string[];
  readingTime: string;
  status: "published" | "draft";
}

export interface JournalArticle extends JournalArticleMeta {
  content: string;
}

function estimateReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 210));
  return `${minutes} min read`;
}

export function getPublishedArticles(): JournalArticleMeta[] {
  if (!fs.existsSync(JOURNAL_CONTENT_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(JOURNAL_CONTENT_DIR)
    .filter(
      (file) =>
        (file.endsWith(".mdx") || file.endsWith(".md")) &&
        !file.startsWith("_")
    );

  const articles: JournalArticleMeta[] = [];

  for (const file of files) {
    const slug = file.replace(/\.mdx?$/, "");
    const fullPath = path.join(JOURNAL_CONTENT_DIR, file);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);

    if (data.status !== "published") {
      continue;
    }

    articles.push({
      slug,
      title: String(data.title || slug),
      excerpt: String(data.excerpt || ""),
      date: String(data.date || ""),
      updatedAt: data.updatedAt ? String(data.updatedAt) : undefined,
      category: (data.category as JournalCategory) || "Software Architecture",
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      readingTime: data.readingTime
        ? String(data.readingTime)
        : estimateReadingTime(content),
      status: "published",
    });
  }

  return articles.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPublishedArticleBySlug(slug: string): JournalArticle | null {
  if (!fs.existsSync(JOURNAL_CONTENT_DIR) || slug.startsWith("_")) {
    return null;
  }

  const sanitizedSlug = slug.replace(/[^a-zA-Z0-9-_]/g, "");
  const mdxPath = path.join(JOURNAL_CONTENT_DIR, `${sanitizedSlug}.mdx`);
  const mdPath = path.join(JOURNAL_CONTENT_DIR, `${sanitizedSlug}.md`);

  const targetPath = fs.existsSync(mdxPath)
    ? mdxPath
    : fs.existsSync(mdPath)
    ? mdPath
    : null;

  if (!targetPath) {
    return null;
  }

  const raw = fs.readFileSync(targetPath, "utf8");
  const { data, content } = matter(raw);

  if (data.status !== "published") {
    return null;
  }

  return {
    slug: sanitizedSlug,
    title: String(data.title || sanitizedSlug),
    excerpt: String(data.excerpt || ""),
    date: String(data.date || ""),
    updatedAt: data.updatedAt ? String(data.updatedAt) : undefined,
    category: (data.category as JournalCategory) || "Software Architecture",
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingTime: data.readingTime
      ? String(data.readingTime)
      : estimateReadingTime(content),
    status: "published",
    content,
  };
}

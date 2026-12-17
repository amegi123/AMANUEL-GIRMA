import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import {
  getPublishedArticleBySlug,
  getPublishedArticles,
} from "@/lib/journal";
import { constructMetadata, SITE_URL } from "@/lib/seo";
import { profile } from "@/data/profile";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/ui/code-block";

interface JournalArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: JournalArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);

  if (!article) {
    return constructMetadata({
      title: "Article Not Found",
      path: "/journal",
    });
  }

  return constructMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/journal/${article.slug}`,
    keywords: [article.category, ...article.tags],
    type: "article",
    publishedTime: article.date,
  });
}

const mdxComponents = {
  pre: ({ children }: { children?: React.ReactNode }) => {
    if (
      children &&
      typeof children === "object" &&
      "props" in children &&
      children.props &&
      typeof children.props === "object"
    ) {
      const childProps = children.props as {
        children?: string;
        className?: string;
      };
      const code =
        typeof childProps.children === "string" ? childProps.children : "";
      const lang = (childProps.className || "language-typescript").replace(
        "language-",
        ""
      );
      return <CodeBlock code={code} language={lang} />;
    }
    return <pre>{children}</pre>;
  },
};

export default async function JournalArticlePage({
  params,
}: JournalArticlePageProps) {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    dateModified: article.updatedAt || article.date,
    author: {
      "@type": "Person",
      name: profile.name,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/journal/${article.slug}`,
    },
  };

  return (
    <article className="py-14 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="container max-w-3xl">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Engineering Journal</span>
        </Link>

        <header className="mt-8 space-y-4 border-b border-border pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
            <Badge variant="accent">{article.category}</Badge>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {article.readingTime}
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {article.title}
          </h1>

          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {article.excerpt}
          </p>

          {article.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        <div className="prose prose-zinc mt-10 max-w-none dark:prose-invert prose-headings:tracking-tight prose-a:text-accent">
          <MDXRemote source={article.content} components={mdxComponents} />
        </div>
      </div>
    </article>
  );
}

import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://halink.et/portfolio"
).replace(/\/$/, "");

export const PRIMARY_KEYWORDS = [
  "Amanuel Girma Bekele",
  "Full-Stack Software Engineer Ethiopia",
  "Software Engineer Addis Ababa",
  "Next.js Developer",
  "SaaS Developer",
  "AI Solutions Engineer",
  "Technical Lead Ethiopia",
  "NestJS Developer",
  "Laravel Engineer",
  "Enterprise Software Architect",
];

interface ConstructMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
}

export function constructMetadata({
  title,
  description = profile.positioning,
  path = "",
  keywords = [],
  type = "website",
  publishedTime,
}: ConstructMetadataOptions = {}): Metadata {
  const fullTitle = title
    ? `${title} — ${profile.name}`
    : `${profile.name} | Full-Stack Software Engineer, Technical Lead & AI Solutions Builder`;

  const canonicalUrl = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`.replace(
    /\/$/,
    ""
  ) || SITE_URL;

  return {
    metadataBase: new URL(SITE_URL),
    title: fullTitle,
    description,
    keywords: Array.from(new Set([...PRIMARY_KEYWORDS, ...keywords])),
    authors: [{ name: profile.name, url: SITE_URL }],
    creator: profile.name,
    publisher: profile.name,
    icons: {
      icon: "/images/amanuel-girma.jpg",
      apple: "/images/amanuel-girma.jpg",
    },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: `${profile.name} — Engineering Portfolio`,
      locale: "en_US",
      type,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "Full-Stack Software Engineer, Technical Lead & AI Solutions Builder",
    description: profile.positioning,
    url: SITE_URL,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Addis Ababa",
      addressCountry: "Ethiopia",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Hope Enterprise University College",
    },
    worksFor: {
      "@type": "Organization",
      name: "HALINK Technology PLC",
      url: "https://halink.et",
    },
    sameAs: [
      profile.socials.github,
      profile.socials.linkedin,
      profile.halinkPortfolioUrl,
    ],
    knowsAbout: [
      "Full-Stack Software Engineering",
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "Laravel",
      "PostgreSQL",
      "SaaS Architecture",
      "Retrieval-Augmented Generation (RAG)",
      "AI Agent Evaluation",
      "ERPNext",
      "Technical Leadership",
    ],
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${profile.name} — Software Engineering Portfolio`,
    url: SITE_URL,
    description: profile.positioning,
    author: {
      "@type": "Person",
      name: profile.name,
    },
  };
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { academicLeadership, education } from "@/data/education";
import { certifications } from "@/data/certifications";
import { constructMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { MaryJoyAward } from "@/components/about/mary-joy-award";

export const metadata: Metadata = constructMetadata({
  title: "About — Beyond Writing Code",
  description:
    "Learn about Amanuel Girma Bekele — Full-Stack Software Engineer, Co-Founder & CTO, Technical Lead, and AI Solutions Builder based in Addis Ababa, Ethiopia.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="divide-y divide-border/70">
      {/* Intro */}
      <section className="py-16 md:py-24">
        <div className="container grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              About · {profile.name}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {profile.about.title}
            </h1>

            <div className="space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.about.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild>
                <Link href="/projects">
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/resume">View Resume</Link>
              </Button>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <div className="golden-glow relative w-full max-w-[300px] overflow-hidden rounded-2xl border border-accent/40 bg-card p-2">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border">
                <Image
                  src="/images/amanuel-about.jpg"
                  alt="Amanuel Girma Bekele"
                  fill
                  sizes="300px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mary Joy Ethiopia Recognition & Award */}
      <MaryJoyAward />

      {/* Philosophy & Focus */}
      <section className="py-16 md:py-20">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div className="space-y-5">
            <h2 className="text-2xl font-semibold text-foreground">
              Engineering Philosophy
            </h2>
            <div className="space-y-3">
              {profile.about.philosophy.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <h3 className="text-sm font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <h2 className="text-2xl font-semibold text-foreground">
              What I Build
            </h2>
            <div className="space-y-3">
              {profile.about.whatIBuild.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <h3 className="text-sm font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="bg-background-secondary/30 py-16 md:py-20">
        <div className="container space-y-10">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                Education
              </p>
              <h2 className="mt-2 text-lg font-semibold text-foreground">
                {education.degree} ({education.field})
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {education.institution} · {education.graduation}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                Leadership
              </p>
              <h2 className="mt-2 text-lg font-semibold text-foreground">
                {academicLeadership.role}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Mentored 80+ students, organized hackathons &amp; technical workshops at {academicLeadership.institution}.
              </p>
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Certifications
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-lg border border-border bg-card p-4"
                >
                  <p className="font-mono text-[10px] text-accent">
                    {cert.issuer}
                  </p>
                  <h3 className="mt-1 text-sm font-medium text-foreground">
                    {cert.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

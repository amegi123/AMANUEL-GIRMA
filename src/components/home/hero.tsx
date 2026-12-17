import Link from "next/link";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { EngineeringVisual } from "@/components/home/engineering-visual";
import { HeroStats } from "@/components/home/stats";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="engineering-grid pointer-events-none absolute inset-0"
      />

      <div className="container relative py-14 md:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-7">
            {/* Availability Indicator */}
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-border bg-card/90 px-3.5 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-wider text-foreground">
                {profile.availability}
              </span>
              <span className="hidden text-border sm:inline">|</span>
              <span className="hidden items-center gap-1 font-mono text-[11px] text-muted-foreground sm:inline-flex">
                <MapPin className="h-3 w-3 text-accent-cyan" />
                {profile.location}
              </span>
            </div>

            {/* Main Editorial Heading */}
            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Building{" "}
              <span className="text-accent">software</span> that solves{" "}
              <span className="underline decoration-accent-cyan/60 decoration-2 underline-offset-8">
                real-world problems.
              </span>
            </h1>

            {/* Primary & Supporting Descriptions */}
            <div className="max-w-2xl space-y-3.5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>{profile.hero.description}</p>
              <p className="text-sm text-muted-foreground/90 sm:text-base">
                {profile.hero.supporting}
              </p>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild size="lg" variant="default">
                <Link href="/projects">
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Let&apos;s Work Together</Link>
              </Button>

              <Button asChild size="lg" variant="secondary">
                <Link href="/resume?download=1">
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </Link>
              </Button>
            </div>

            {/* Social Links & Quick Email Copy */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center gap-2">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-card px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-card px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send email"
                  className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-card px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email</span>
                </a>
              </div>
              <CopyEmailButton email={profile.email} showLabel={false} />
            </div>
          </div>

          {/* Right Column: Interactive Engineering Identity Visual */}
          <div className="lg:col-span-5">
            <EngineeringVisual />
          </div>
        </div>

        {/* Bottom Verified Resume Metrics */}
        <HeroStats />
      </div>
    </section>
  );
}

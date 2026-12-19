import Link from "next/link";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { Hero3DBackground } from "@/components/home/hero-3d-background";
import { HeroStats } from "@/components/home/stats";
import {
  HeroAnimatedHeadline,
  HeroAnimatedRoles,
} from "@/components/home/hero-animated-text";
import { Reveal } from "@/components/ui/reveal";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/70">
      <Hero3DBackground />

      <div className="container relative z-10 py-24 md:py-32 lg:py-36">
        <div className="mx-auto flex max-w-3xl flex-col items-center space-y-6 text-center">
          <Reveal mode="open" delay={0.04} yOffset={16}>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="font-mono text-[11px] tracking-wider text-muted-foreground">
                {profile.name}
              </span>
            </div>
          </Reveal>

          <HeroAnimatedHeadline />

          <HeroAnimatedRoles />

          <Reveal mode="open" delay={0.56} yOffset={16}>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Button asChild size="lg">
                <Link href="/projects">
                  <span>Explore Work</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Contact</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal mode="open" delay={0.64} yOffset={14}>
            <div className="flex items-center justify-center gap-4 pt-2 text-muted-foreground">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-md border border-border/70 bg-card/70 p-2 transition-colors hover:border-accent/60 hover:text-accent"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-md border border-border/70 bg-card/70 p-2 transition-colors hover:border-accent/60 hover:text-accent"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="rounded-md border border-border/70 bg-card/70 p-2 transition-colors hover:border-accent/60 hover:text-accent"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>

        <HeroStats />
      </div>
    </section>
  );
}

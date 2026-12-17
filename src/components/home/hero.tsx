import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { Hero3DBackground } from "@/components/home/hero-3d-background";
import { HeroStats } from "@/components/home/stats";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/70">
      <Hero3DBackground />

      <div className="container relative z-10 py-16 md:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="font-mono text-[11px] tracking-wider text-muted-foreground">
                {profile.name}
              </span>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              Building <span className="text-accent">software</span> that solves{" "}
              real-world problems.
            </h1>

            <p className="font-mono text-xs tracking-wide text-muted-foreground sm:text-sm">
              {profile.title}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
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

            <div className="flex items-center gap-4 pt-2 text-muted-foreground">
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
          </div>

          {/* Right Column: Portrait framed over 3D architecture */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="golden-glow relative w-full max-w-[320px] overflow-hidden rounded-2xl border border-accent/40 bg-card/60 p-2 backdrop-blur-sm sm:max-w-[350px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border/80">
                <Image
                  src="/images/amanuel-girma.jpg"
                  alt="Amanuel Girma Bekele — Full-Stack Software Engineer and Technical Lead"
                  fill
                  priority
                  sizes="(max-width: 768px) 320px, 350px"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg border border-border/70 bg-background/80 px-3 py-2 backdrop-blur-md">
                  <span className="font-mono text-[10px] tracking-wider text-foreground">
                    {profile.location}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-accent" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <HeroStats />
      </div>
    </section>
  );
}

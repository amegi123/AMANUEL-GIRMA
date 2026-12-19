import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function AboutPreview() {
  return (
    <section className="border-b border-border/70 py-20 md:py-24">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Portrait Image */}
          <Reveal className="flex justify-center lg:col-span-5 lg:justify-start">
            <div className="golden-glow relative w-full max-w-[320px] overflow-hidden rounded-2xl border border-accent/40 bg-card p-2 sm:max-w-[350px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border/80">
                <Image
                  src="/images/amanuel-about.jpg"
                  alt="Amanuel Girma Bekele — Full-Stack Software Engineer and Technical Lead"
                  fill
                  sizes="(max-width: 768px) 320px, 350px"
                  className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/65 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg border border-border/70 bg-background/80 px-3 py-2 backdrop-blur-md">
                  <span className="font-mono text-[10px] tracking-wider text-foreground">
                    {profile.location}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-accent" />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Concise About Narrative */}
          <Reveal delay={0.1} className="space-y-5 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              About Me
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {profile.about.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.about.intro[0]} {profile.about.intro[1]}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {profile.about.intro[3]}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild variant="outline">
                <Link href="/about">
                  <span>More About Me</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href="/resume">Resume</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

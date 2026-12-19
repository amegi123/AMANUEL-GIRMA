"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Calendar, Expand, X } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

interface AwardPhoto {
  src: string;
  alt: string;
  caption: string;
}

const AWARD_PHOTOS: AwardPhoto[] = [
  {
    src: "/images/awards/mary-joy-certificate-presentation.jpg",
    alt: "Amanuel Girma Bekele receiving the Certificate of Appreciation and Recognition from Sister Zebider Zewdie, Founder and General Manager of Mary Joy Ethiopia",
    caption:
      "Certificate of Appreciation & Recognition presented by Sister Zebider Zewdie",
  },
  {
    src: "/images/awards/mary-joy-trophy-ceremony.jpg",
    alt: "Mary Joy Ethiopia leadership presenting the recognition crystal trophy to Amanuel Girma Bekele",
    caption: "Official crystal trophy presentation at Mary Joy Ethiopia",
  },
  {
    src: "/images/awards/mary-joy-award-display.jpg",
    alt: "Certificates of Appreciation and Recognition for Amanuel Girma and HALINK Technology PLC alongside the engraved crystal trophy",
    caption:
      "Certificates for Amanuel Girma & HALINK Technology PLC with the engraved crystal award",
  },
];

export function MaryJoyAward() {
  const [selectedPhoto, setSelectedPhoto] = React.useState<AwardPhoto | null>(
    null
  );

  React.useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPhoto]);

  return (
    <section className="py-16 md:py-24">
      <div className="container space-y-10">
        {/* Header & Recognition Summary */}
        <Reveal>
          <div className="golden-glow rounded-2xl border border-accent/35 bg-card p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent">
                  <Award className="h-3.5 w-3.5" />
                  <span>Honors &amp; Institutional Recognition</span>
                </div>

                <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Mary Joy Ethiopia — Certificate of Appreciation &amp;
                  Recognition
                </h2>

                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Honored with an engraved crystal trophy and official{" "}
                  <strong className="font-medium text-foreground">
                    Certificates of Appreciation and Recognition
                  </strong>{" "}
                  awarded to{" "}
                  <strong className="font-medium text-foreground">
                    Amanuel Girma Bekele
                  </strong>{" "}
                  and{" "}
                  <strong className="font-medium text-foreground">
                    HALINK Technology PLC
                  </strong>{" "}
                  for engineering the{" "}
                  <strong className="font-medium text-foreground">
                    Resource Administration and Donor Database Management System
                  </strong>
                  .
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 border-t border-border/70 pt-5 lg:col-span-4 lg:items-end lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5 text-accent" />
                  <span>November 19, 2026</span>
                </div>
                <p className="font-mono text-xs text-muted-foreground lg:text-right">
                  Addis Ababa, Ethiopia
                </p>
                <Button asChild variant="outline" size="sm" className="mt-1">
                  <Link href="/projects/mary-joy-ethiopia">
                    <span>View Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* 3-Photo Bento Showcase */}
            <div className="mt-8 grid gap-4 md:grid-cols-12">
              {/* Primary Feature Photo */}
              <button
                type="button"
                onClick={() => setSelectedPhoto(AWARD_PHOTOS[0])}
                className="group relative overflow-hidden rounded-xl border border-border bg-background text-left md:col-span-7"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden">
                  <Image
                    src={AWARD_PHOTOS[0].src}
                    alt={AWARD_PHOTOS[0].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 58vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent" />
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                  <p className="absolute bottom-3 left-4 right-4 text-xs font-medium text-foreground sm:text-sm">
                    {AWARD_PHOTOS[0].caption}
                  </p>
                </div>
              </button>

              {/* Two Stacked Secondary Photos */}
              <div className="grid gap-4 sm:grid-cols-2 md:col-span-5 md:grid-cols-1">
                {AWARD_PHOTOS.slice(1).map((photo) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setSelectedPhoto(photo)}
                    className="group relative overflow-hidden rounded-xl border border-border bg-background text-left"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 35vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent" />
                      <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                      <p className="absolute bottom-2.5 left-3.5 right-3.5 text-xs font-medium text-foreground">
                        {photo.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.caption}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-accent/40 bg-card shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative aspect-[4/3] w-full bg-background">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="border-t border-border px-5 py-3.5 text-sm text-foreground">
              {selectedPhoto.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { CopyEmailButton } from "@/components/ui/copy-email-button";

export function ContactCta() {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="engineering-grid pointer-events-none absolute inset-0 opacity-60"
          />

          <div className="relative max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background-secondary px-3 py-1 font-mono text-[11px] text-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{profile.availability}</span>
            </div>

            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Have a challenging idea? Let&apos;s engineer it.
            </h2>

            <p className="text-base leading-relaxed text-muted-foreground">
              Whether you&apos;re building a scalable SaaS product, modernizing
              enterprise operations, integrating AI &amp; RAG workflows, or
              hiring a Senior Engineer / Technical Lead, let&apos;s discuss how
              we can work together.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild size="lg" variant="default">
                <Link href="/contact">
                  <span>Start a Conversation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <Button asChild size="lg" variant="outline">
                <Link href="/resume">
                  <FileText className="h-4 w-4" />
                  <span>View Full Resume</span>
                </Link>
              </Button>

              <CopyEmailButton
                email={profile.email}
                className="h-11 px-4 text-xs"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function ContactCta() {
  return (
    <section className="py-20">
      <div className="container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-card p-8 sm:flex-row sm:items-center sm:p-10">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Have a challenging idea? Let&apos;s engineer it.
            </h2>

            <Button asChild size="lg" className="shrink-0">
              <Link href="/contact">
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

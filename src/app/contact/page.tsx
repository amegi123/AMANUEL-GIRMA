import type { Metadata } from "next";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { constructMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = constructMetadata({
  title: "Contact — Let's Engineer Together",
  description:
    "Contact Amanuel Girma Bekele for SaaS development, enterprise software architecture, AI & RAG systems, technical leadership, and engineering opportunities.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div>
      <section className="border-b border-border/70 py-16 md:py-20">
        <div className="container max-w-3xl ml-0 space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {profile.availability}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Have a challenging idea? Let&apos;s engineer it.
          </h1>
          <p className="text-base text-muted-foreground">
            Reach out for SaaS development, enterprise software, AI &amp;
            automation, or engineering leadership opportunities.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-accent/50"
            >
              <Mail className="h-4 w-4 text-accent" />
              <span className="text-sm text-foreground">{profile.email}</span>
            </a>

            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-accent/50"
            >
              <Phone className="h-4 w-4 text-accent" />
              <span className="text-sm text-foreground">{profile.phone}</span>
            </a>

            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-accent/50"
            >
              <Linkedin className="h-4 w-4 text-accent" />
              <span className="text-sm text-foreground">LinkedIn</span>
            </a>

            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-accent/50"
            >
              <Github className="h-4 w-4 text-accent" />
              <span className="text-sm text-foreground">GitHub</span>
            </a>
          </div>

          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}

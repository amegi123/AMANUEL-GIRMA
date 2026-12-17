import type { Metadata } from "next";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { profile } from "@/data/profile";
import { constructMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/contact/contact-form";
import { CopyEmailButton } from "@/components/ui/copy-email-button";

export const metadata: Metadata = constructMetadata({
  title: "Contact — Let's Engineer Together",
  description:
    "Contact Amanuel Girma Bekele for SaaS development, enterprise software architecture, AI & RAG systems, technical leadership, and engineering opportunities.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border py-16 md:py-20">
        <div
          aria-hidden="true"
          className="engineering-grid pointer-events-none absolute inset-0 opacity-70"
        />
        <div className="container relative max-w-3xl ml-0 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-foreground">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{profile.availability}</span>
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Have a challenging idea? Let&apos;s engineer it.
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            I&apos;m always interested in meaningful software engineering
            opportunities, product development collaborations, technical
            leadership, and innovative technology projects.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container grid gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Contact Channels */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Direct Channels
              </p>
              <h2 className="text-2xl font-semibold text-foreground">
                Connect Directly
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Based in {profile.location} and experienced collaborating across
                US, European, and African time zones with remote engineering
                teams.
              </p>
            </div>

            <div className="space-y-3">
              {/* Email */}
              <div className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background-secondary">
                      <Mail className="h-4 w-4 text-accent" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        Email
                      </p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-sm font-medium text-foreground hover:text-accent"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <CopyEmailButton email={profile.email} showLabel={false} />
                </div>
              </div>

              {/* Phone */}
              <div className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background-secondary">
                    <Phone className="h-4 w-4 text-accent-cyan" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      Phone
                    </p>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                      className="text-sm font-medium text-foreground hover:text-accent"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* LinkedIn */}
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:border-foreground/30"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background-secondary">
                    <Linkedin className="h-4 w-4 text-accent" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-foreground group-hover:text-accent">
                      Professional Profile
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
              </a>

              {/* GitHub */}
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:border-foreground/30"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background-secondary">
                    <Github className="h-4 w-4 text-accent-cyan" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-foreground group-hover:text-accent">
                      Engineering Repositories
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
              </a>
            </div>

            <div className="rounded-xl border border-border/80 bg-background-secondary/50 p-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 font-mono text-foreground">
                <MapPin className="h-3.5 w-3.5 text-accent-cyan" />
                <span>{profile.location} (EAT / UTC+3)</span>
              </div>
              <p className="mt-1.5 leading-relaxed">
                Available for remote engineering roles, technical leadership
                contracts, SaaS product builds, and AI architecture consulting.
              </p>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}

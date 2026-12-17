import Link from "next/link";
import { Github, Linkedin, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

const footerNavigation = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "Journal", href: "/journal" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background-secondary/50">
      <div className="container py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Tagline */}
          <div className="space-y-4 md:col-span-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded border border-border bg-card font-mono text-[11px] font-semibold text-foreground">
                AG
              </span>
              <span className="text-base font-semibold tracking-tight text-foreground">
                {profile.name}
              </span>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {profile.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <MapPin className="h-3.5 w-3.5 text-accent-cyan" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Available for Selected Opportunities
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-3 md:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-2 text-sm">
              {footerNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & HALINK */}
          <div className="space-y-3 md:col-span-3">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Connect
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email</span>
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={profile.halinkPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-colors hover:underline"
                >
                  <span>HALINK Portfolio</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            Full-Stack Software Engineer · Technical Lead · AI Solutions Builder
          </p>
        </div>
      </div>
    </footer>
  );
}

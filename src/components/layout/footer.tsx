import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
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
    <footer className="border-t border-border/70 bg-background-secondary/30">
      <div className="container py-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">
              {profile.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {profile.tagline} · {profile.location}
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground"
          >
            {footerNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 text-muted-foreground">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-md border border-border bg-card p-2 transition-colors hover:border-accent/60 hover:text-accent"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-md border border-border bg-card p-2 transition-colors hover:border-accent/60 hover:text-accent"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="rounded-md border border-border bg-card p-2 transition-colors hover:border-accent/60 hover:text-accent"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-border/60 pt-5 text-xs text-muted-foreground">
          © 2026 {profile.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

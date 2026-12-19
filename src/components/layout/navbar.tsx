"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export interface NavItem {
  label: string;
  href: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "Journal", href: "/journal" },
];

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  React.useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      className="fixed inset-0 z-50 lg:hidden"
    >
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between border-l border-border bg-card/95 p-6 shadow-2xl backdrop-blur-xl">
        <div>
          <div className="flex items-center justify-between border-b border-border/80 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="relative h-8 w-8 overflow-hidden rounded-full border border-accent/50 bg-accent/10">
                <Image
                  src="/images/amanuel-girma.jpg"
                  alt={profile.name}
                  fill
                  sizes="32px"
                  className="object-cover object-top"
                />
              </span>
              <span className="font-mono text-xs font-semibold tracking-widest text-foreground">
                {profile.shortName}
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              aria-label="Close navigation menu"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <nav aria-label="Mobile primary" className="mt-6 flex flex-col space-y-1.5">
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "border border-accent/30 bg-accent/10 text-accent"
                      : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 border-t border-border/80 pt-5">
          <div className="grid grid-cols-2 gap-2.5">
            <Button asChild variant="outline" size="sm" onClick={onClose}>
              <Link href="/resume">
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
              </Link>
            </Button>
            <Button asChild variant="default" size="sm" onClick={onClose}>
              <Link href="/contact">
                <span>Contact</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6">
        <div
          className={cn(
            "mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-4 rounded-2xl border px-4 transition-all duration-300 sm:px-5",
            scrolled
              ? "border-accent/25 bg-card/90 shadow-lg shadow-black/15 backdrop-blur-xl dark:shadow-black/40"
              : "border-border/70 bg-card/75 backdrop-blur-md"
          )}
        >
          {/* Left: Brand Identity */}
          <Link
            href="/"
            className="group relative z-10 inline-flex items-center gap-2.5 focus-visible:rounded-md"
            aria-label={`${profile.name} — Home`}
          >
            <span className="relative h-8 w-8 overflow-hidden rounded-full border border-accent/50 bg-accent/10 transition-all duration-200 group-hover:border-accent group-hover:ring-2 group-hover:ring-accent/30">
              <Image
                src="/images/amanuel-girma.jpg"
                alt={profile.name}
                fill
                sizes="32px"
                className="object-cover object-top"
              />
            </span>
            <span className="hidden font-mono text-xs font-semibold tracking-[0.16em] text-foreground sm:inline">
              {profile.shortName}
            </span>
          </Link>

          {/* Center: Floating Navigation Pill */}
          <nav
            aria-label="Primary"
            className="relative z-10 hidden items-center gap-1 rounded-full border border-border/70 bg-background/70 p-1 lg:flex"
          >
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200",
                    isActive
                      ? "bg-accent text-accent-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Theme Switcher / Resume / Contact */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            <Link
              href="/resume"
              className={cn(
                "hidden rounded-lg px-3 py-1.5 font-mono text-xs transition-colors sm:inline-flex",
                pathname === "/resume"
                  ? "bg-secondary text-accent"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Resume
            </Link>

            <Button
              asChild
              size="sm"
              className="hidden rounded-full px-4 text-xs sm:inline-flex"
            >
              <Link href="/contact">
                <span>Contact</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon"
              className="h-9 w-9 rounded-lg lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}

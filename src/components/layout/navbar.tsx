"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Menu, X, ArrowUpRight } from "lucide-react";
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
        className="fixed inset-0 bg-background/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between border-l border-border bg-card p-6 shadow-xl">
        <div>
          <div className="flex items-center justify-between border-b border-border pb-4">
            <span className="font-mono text-xs font-semibold tracking-widest text-foreground">
              {profile.shortName}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              aria-label="Close navigation menu"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <nav aria-label="Mobile primary" className="mt-6 flex flex-col space-y-1">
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
                    "flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-secondary text-foreground border border-border"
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

        <div className="space-y-3 border-t border-border pt-5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="font-mono text-[11px] tracking-wider text-muted-foreground">
              {profile.availability}
            </span>
          </div>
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
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b transition-colors duration-200",
          scrolled
            ? "border-border bg-background/85 backdrop-blur-md"
            : "border-border/50 bg-background/70 backdrop-blur-sm"
        )}
      >
        <div className="container flex h-16 items-center justify-between gap-4">
          {/* Left: Brand Identity */}
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 focus-visible:rounded-sm"
            aria-label={`${profile.name} — Home`}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded border border-border bg-card font-mono text-xs font-semibold text-foreground transition-colors group-hover:border-accent/60 group-hover:text-accent">
              AG
            </span>
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-foreground">
              {profile.shortName}
            </span>
          </Link>

          {/* Center: Primary Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-md border border-border/70 bg-background-secondary/70 p-1 lg:flex"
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
                    "rounded px-3 py-1.5 text-xs font-medium transition-colors",
                    isActive
                      ? "bg-card text-foreground shadow-sm border border-border/80"
                      : "text-muted-foreground hover:text-foreground"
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

            <Button
              asChild
              variant="ghost"
              size="sm"
              className={cn(
                "hidden sm:inline-flex font-mono text-xs",
                pathname === "/resume" && "bg-secondary text-foreground"
              )}
            >
              <Link href="/resume">Resume</Link>
            </Button>

            <Button
              asChild
              variant="default"
              size="sm"
              className="hidden sm:inline-flex text-xs"
            >
              <Link href="/contact">Contact</Link>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon"
              className="h-9 w-9 lg:hidden"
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

"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const HEADLINE_WORDS = [
  { text: "Building", accent: false },
  { text: "software", accent: true },
  { text: "that", accent: false },
  { text: "solves", accent: false },
  { text: "real-world", accent: false },
  { text: "problems.", accent: false },
];

const ROLES = [
  "Full-Stack Software Engineer",
  "Technical Lead",
  "AI Solutions Builder",
];

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export function HeroAnimatedHeadline() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
        Building <span className="text-accent">software</span> that solves{" "}
        real-world problems.
      </h1>
    );
  }

  return (
    <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
      {HEADLINE_WORDS.map((word, index) => (
        <React.Fragment key={word.text}>
          <motion.span
            initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.55,
              delay: 0.08 + index * 0.065,
              ease: EASE_OUT_EXPO,
            }}
            className={cn(
              "inline-block",
              word.accent &&
                "bg-gradient-to-r from-accent via-amber-200 to-accent bg-[length:200%_auto] bg-clip-text text-transparent animate-[shimmer_4s_linear_infinite]"
            )}
          >
            {word.text}
          </motion.span>
          {index < HEADLINE_WORDS.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </h1>
  );
}

export function HeroAnimatedRoles() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ROLES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  return (
    <motion.p
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.48, ease: EASE_OUT_EXPO }}
      className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-xs tracking-wide sm:text-sm"
    >
      {ROLES.map((role, index) => {
        const isActive = !prefersReduced && index === activeIndex;
        return (
          <React.Fragment key={role}>
            <span
              className={cn(
                "transition-colors duration-500",
                isActive
                  ? "text-accent font-medium"
                  : "text-muted-foreground"
              )}
            >
              {role}
            </span>
            {index < ROLES.length - 1 && (
              <span aria-hidden="true" className="text-border">
                |
              </span>
            )}
          </React.Fragment>
        );
      })}
    </motion.p>
  );
}

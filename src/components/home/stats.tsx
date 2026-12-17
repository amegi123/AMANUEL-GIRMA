"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { profile } from "@/data/profile";

function AnimatedCounter({
  target,
  suffix = "",
  displayStatic,
}: {
  target: number;
  suffix?: string;
  displayStatic?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!isInView || displayStatic) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setCount(target);
      return;
    }

    const duration = 1100;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [isInView, target, displayStatic]);

  if (displayStatic) {
    return <span ref={ref}>{displayStatic}</span>;
  }

  return (
    <span ref={ref}>
      {isInView ? count : target}
      {suffix}
    </span>
  );
}

export function HeroStats() {
  return (
    <div className="mt-14 border-t border-border pt-8 lg:mt-20">
      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {profile.stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            className="rounded-lg border border-border/80 bg-card/60 p-5 transition-colors hover:border-border"
          >
            <dt className="text-xs font-medium text-foreground">
              {stat.label}
            </dt>
            <dd className="mt-2 font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              <AnimatedCounter
                target={stat.numericTarget}
                suffix={"suffix" in stat ? stat.suffix : ""}
                displayStatic={
                  "displayStatic" in stat ? stat.displayStatic : undefined
                }
              />
            </dd>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {stat.detail}
            </p>
          </motion.div>
        ))}
      </dl>
    </div>
  );
}

"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { profile } from "@/data/profile";

const SHORT_LABELS: Record<string, string> = {
  "Software Development Experience": "Years Experience",
  "Delivered ERP and Software Modules": "Modules Shipped",
  "Users Supported Across Client Systems": "Users Supported",
  "Engineers Led": "Engineers Led",
};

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

    const duration = 1000;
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
    <div className="mt-14 border-t border-border/70 pt-8 lg:mt-16">
      <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {profile.stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="space-y-1 text-center"
          >
            <dd className="font-mono text-2xl font-semibold tracking-tight text-accent sm:text-3xl">
              <AnimatedCounter
                target={stat.numericTarget}
                suffix={"suffix" in stat ? stat.suffix : ""}
                displayStatic={
                  "displayStatic" in stat ? stat.displayStatic : undefined
                }
              />
            </dd>
            <dt className="text-xs text-muted-foreground sm:text-sm">
              {SHORT_LABELS[stat.label] || stat.label}
            </dt>
          </motion.div>
        ))}
      </dl>
    </div>
  );
}

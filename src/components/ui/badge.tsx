import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-border bg-secondary text-foreground",
        muted:
          "border-border/80 bg-background-secondary text-muted-foreground",
        accent:
          "border-accent/30 bg-accent/10 text-accent",
        cyan:
          "border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan",
        outline:
          "border-border text-muted-foreground bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

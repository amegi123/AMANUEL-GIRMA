"use client";

import * as React from "react";
import { Check, Copy, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CopyEmailButtonProps {
  email: string;
  className?: string;
  variant?: "outline" | "secondary" | "ghost";
  showLabel?: boolean;
}

export function CopyEmailButton({
  email,
  className,
  variant = "outline",
  showLabel = true,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <Button
      type="button"
      variant={variant}
      size="sm"
      onClick={handleCopy}
      aria-label={copied ? "Email copied to clipboard" : `Copy email ${email}`}
      className={cn("font-mono text-xs", className)}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-accent-cyan" />
          <span>Copied</span>
        </>
      ) : (
        <>
          {showLabel ? <Copy className="h-3.5 w-3.5" /> : <Mail className="h-3.5 w-3.5" />}
          <span>{showLabel ? email : "Copy Email"}</span>
        </>
      )}
    </Button>
  );
}

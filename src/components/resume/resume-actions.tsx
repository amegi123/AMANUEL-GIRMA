"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Download, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ResumeActions() {
  const searchParams = useSearchParams();

  React.useEffect(() => {
    if (searchParams.get("download") === "1") {
      const timer = setTimeout(() => {
        window.print();
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  return (
    <div className="no-print flex flex-wrap items-center gap-2.5">
      <Button asChild variant="default" size="sm">
        <a
          href="/Amanuel-Girma-Bekele-Resume.pdf"
          download="Amanuel-Girma-Bekele-Resume.pdf"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Download PDF</span>
        </a>
      </Button>
      <Button
        type="button"
        onClick={() => window.print()}
        variant="outline"
        size="sm"
      >
        <Printer className="h-3.5 w-3.5" />
        <span>Print CV</span>
      </Button>
    </div>
  );
}

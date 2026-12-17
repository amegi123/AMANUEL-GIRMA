"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Download, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ResumeActionsProps {
  markdownResume: string;
}

export function ResumeActions({ markdownResume }: ResumeActionsProps) {
  const searchParams = useSearchParams();

  React.useEffect(() => {
    if (searchParams.get("download") === "1") {
      const timer = setTimeout(() => {
        window.print();
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([markdownResume], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Amanuel-Girma-Bekele-Resume.md";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="no-print flex flex-wrap items-center gap-2.5">
      <Button type="button" onClick={handlePrintPdf} variant="default" size="sm">
        <Printer className="h-3.5 w-3.5" />
        <span>Print / Save as PDF</span>
      </Button>
      <Button
        type="button"
        onClick={handleDownloadMarkdown}
        variant="outline"
        size="sm"
      >
        <Download className="h-3.5 w-3.5" />
        <span>Download Markdown CV</span>
      </Button>
    </div>
  );
}

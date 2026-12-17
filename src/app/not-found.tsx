import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        HTTP 404 · Route Not Found
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        This page or case study does not exist.
      </h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        The link you followed may have changed, or the resource is not yet
        published.
      </p>
      <div className="mt-6 flex gap-3">
        <Button asChild>
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            <span>Return Home</span>
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/projects">Explore Projects</Link>
        </Button>
      </div>
    </div>
  );
}

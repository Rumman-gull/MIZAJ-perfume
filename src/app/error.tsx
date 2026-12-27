"use client";

import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="page-shell empty-state">
      <Alert className="mx-auto max-w-xl border-border bg-card text-card-foreground">
        <AlertCircle />
        <AlertTitle>We could not load this page.</AlertTitle>
        <AlertDescription>
          Your shopping selections are safe. Please try again.
        </AlertDescription>
      </Alert>
      <Button type="button" className="mt-6 rounded-full" onClick={reset}>
        Try again
      </Button>
    </main>
  );
}

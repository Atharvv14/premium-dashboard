"use client";

import { Button } from "@/components/ui/button";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section className="glass max-w-md rounded-lg p-6 text-center">
        <h1 className="text-xl font-semibold">Something needs attention</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message || "The dashboard could not load."}</p>
        <Button className="mt-5" onClick={reset}>Try again</Button>
      </section>
    </main>
  );
}

"use client";

import { Button } from "@/components/ui/button";

export default function DashboardError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center p-6">
      <section className="glass max-w-md rounded-lg p-6 text-center">
        <h2 className="text-xl font-semibold">Dashboard failed to load</h2>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <Button className="mt-5" onClick={reset}>Retry</Button>
      </section>
    </main>
  );
}

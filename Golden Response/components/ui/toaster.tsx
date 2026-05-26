"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

export function Toaster() {
  const { toasts, dismiss } = useToast();

  return (
    <AnimatePresence>
      <div className="fixed right-4 top-4 z-[100] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2">
        {toasts.map((item) => (
          <motion.div key={item.id} initial={{ opacity: 0, x: 24, scale: 0.98 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 24 }} className={`rounded-lg border bg-card p-4 shadow-lg ${item.variant === "destructive" ? "border-destructive/50" : ""}`}>
            <div className="flex gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{item.title}</p>
                {item.description ? <p className="mt-1 text-sm text-muted-foreground">{item.description}</p> : null}
              </div>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => dismiss(item.id)} aria-label="Dismiss notification"><X className="h-4 w-4" /></Button>
            </div>
          </motion.div>
        ))}
      </div>
    </AnimatePresence>
  );
}

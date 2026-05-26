"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AiInsights({ insights }: { insights: string[] }) {
  return (
    <Card className="glass">
      <CardHeader><CardTitle className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-accent" />AI insights</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        {insights.map((insight, index) => (
          <motion.p key={insight} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }} className="rounded-lg border bg-background/70 p-3 text-sm text-muted-foreground">
            {insight}
          </motion.p>
        ))}
      </CardContent>
    </Card>
  );
}

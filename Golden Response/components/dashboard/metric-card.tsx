"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function MetricCard({ label, value, delta, index }: { label: string; value: string; delta: string; index: number }) {
  const positive = !delta.startsWith("-");
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}>
      <Card className="glass overflow-hidden">
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <p className="text-sm text-muted-foreground">{label}</p>
            <span className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs ${positive ? "bg-emerald-500/12 text-emerald-600 dark:text-emerald-300" : "bg-amber-500/12 text-amber-700 dark:text-amber-300"}`}>
              {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}{delta}
            </span>
          </div>
          <p className="mt-4 text-3xl font-semibold tracking-normal">{value}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

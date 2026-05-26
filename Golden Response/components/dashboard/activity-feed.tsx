"use client";

import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Rocket, ScrollText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatRelativeTime } from "@/lib/utils";

const icons = { TASK_COMPLETED: CheckCircle2, COMMENT: MessageCircle, DEPLOYMENT: Rocket, REPORT_SUBMITTED: ScrollText, LOGIN: CheckCircle2 };

export function ActivityFeed({ items }: { items: { id: string; actor: string; action: string; type: keyof typeof icons; createdAt: string | Date }[] }) {
  return (
    <Card id="team" className="glass">
      <CardHeader><CardTitle>Team activity</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        {items.map((item, index) => {
          const Icon = icons[item.type] ?? CheckCircle2;
          return (
            <motion.div key={item.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.04 }} className="flex gap-3">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/12 text-primary"><Icon className="h-4 w-4" /></span>
              <div className="min-w-0">
                <p className="text-sm"><span className="font-semibold">{item.actor}</span> {item.action}</p>
                <p className="text-xs text-muted-foreground">{formatRelativeTime(item.createdAt)}</p>
              </div>
            </motion.div>
          );
        })}
      </CardContent>
    </Card>
  );
}

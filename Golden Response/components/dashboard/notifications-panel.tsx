"use client";

import { motion } from "framer-motion";
import { BellRing } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatRelativeTime } from "@/lib/utils";

export function NotificationsPanel({ items }: { items: { id: string; title: string; message: string; type: string; read: boolean; createdAt: string | Date }[] }) {
  return (
    <Card className="glass">
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>Notifications</CardTitle>
        <Button variant="ghost" size="sm">View all</Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item, index) => (
          <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="rounded-lg border bg-background/70 p-3">
            <div className="flex gap-3">
              <BellRing className={`mt-0.5 h-4 w-4 ${item.read ? "text-muted-foreground" : "text-accent"}`} />
              <div>
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.message}</p>
                <p className="mt-2 text-xs text-muted-foreground">{formatRelativeTime(item.createdAt)}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
}

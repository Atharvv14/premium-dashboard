"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Save } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { settingsSchema } from "@/lib/validators";
import { useToast } from "@/hooks/use-toast";

type SettingsValues = z.infer<typeof settingsSchema>;

export default function SettingsPage() {
  const { toast } = useToast();
  const form = useForm<SettingsValues>({ resolver: zodResolver(settingsSchema), defaultValues: { name: "Avery Stone", email: "admin@acme.com", phone: "+15551234567", weeklyDigest: true, riskAlerts: true } });
  function save(values: SettingsValues) {
    toast({ title: "Settings saved", description: `${values.name}'s preferences were updated.` });
  }
  return (
    <main className="space-y-6 p-4 md:p-6">
      <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-3xl font-semibold tracking-normal">Settings</h2>
        <p className="mt-2 text-muted-foreground">Manage profile, security, notifications, and dashboard preferences.</p>
      </motion.section>
      <form onSubmit={form.handleSubmit(save)} className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
        <Card className="glass">
          <CardHeader><CardTitle>Profile</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2"><Label htmlFor="name">Name</Label><Input id="name" {...form.register("name")} /></div>
            <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" {...form.register("email")} /></div>
            <div className="space-y-2"><Label htmlFor="phone">Phone</Label><Input id="phone" {...form.register("phone")} /></div>
            <Button><Save className="h-4 w-4" />Save changes</Button>
          </CardContent>
        </Card>
        <Card className="glass">
          <CardHeader><CardTitle>Notifications</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <label className="flex items-center justify-between rounded-lg border p-4 text-sm"><span>Weekly performance digest</span><input type="checkbox" className="h-4 w-4 accent-primary" {...form.register("weeklyDigest")} /></label>
            <label className="flex items-center justify-between rounded-lg border p-4 text-sm"><span>Risk and anomaly alerts</span><input type="checkbox" className="h-4 w-4 accent-primary" {...form.register("riskAlerts")} /></label>
          </CardContent>
        </Card>
      </form>
    </main>
  );
}

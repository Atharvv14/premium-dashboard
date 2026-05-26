"use client";

import { useState } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Topbar } from "@/components/dashboard/topbar";
import { Chatbot } from "@/components/dashboard/chatbot";
import type { SessionUser } from "@/types";

export function DashboardShell({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background dashboard-grid">
      <div className="lg:grid lg:grid-cols-[18rem_1fr]">
        <Sidebar open={open} onClose={() => setOpen(false)} />
        <div className="min-w-0">
          <Topbar user={user} onMenu={() => setOpen(true)} />
          {children}
        </div>
      </div>
      <Chatbot />
    </div>
  );
}

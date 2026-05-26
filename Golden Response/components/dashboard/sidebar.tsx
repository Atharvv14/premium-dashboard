"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { BarChart3, Bot, LayoutDashboard, Settings, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/#analytics", label: "Analytics", icon: BarChart3 },
  { href: "/#team", label: "Employees", icon: Users },
  { href: "/#assistant", label: "AI Assistant", icon: Bot },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  return (
    <>
      <motion.aside
        initial={false}
        animate={{ x: open ? 0 : -320 }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        className="fixed inset-y-0 left-0 z-50 w-72 border-r bg-card p-4 shadow-xl lg:sticky lg:top-0 lg:z-0 lg:h-screen lg:translate-x-0 lg:shadow-none"
      >
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">A</span>
            <span className="font-semibold">Acme Admin</span>
          </Link>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={onClose} aria-label="Close sidebar"><X className="h-4 w-4" /></Button>
        </div>
        <nav className="mt-8 space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link key={link.href} href={link.href} onClick={onClose} className={cn("group relative flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground", active && "bg-muted text-foreground")}>
                {active ? <motion.span layoutId="active-nav" className="absolute inset-y-1 left-1 w-1 rounded-full bg-primary" /> : null}
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-8 rounded-lg border bg-secondary/60 p-4">
          <p className="text-sm font-semibold">AI summary</p>
          <p className="mt-2 text-sm text-muted-foreground">Team efficiency is trending up with healthy attendance across 12 employees.</p>
        </div>
      </motion.aside>
      {open ? <button aria-label="Close menu overlay" onClick={onClose} className="fixed inset-0 z-40 bg-background/70 backdrop-blur-sm lg:hidden" /> : null}
    </>
  );
}

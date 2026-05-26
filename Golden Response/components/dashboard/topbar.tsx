"use client";

import { useRouter } from "next/navigation";
import { Bell, LogOut, Menu, Settings, User } from "lucide-react";
import { api } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { useToast } from "@/hooks/use-toast";
import type { SessionUser } from "@/types";

export function Topbar({ user, onMenu }: { user: SessionUser; onMenu: () => void }) {
  const router = useRouter();
  const { toast } = useToast();
  async function logout() {
    await api.post("/auth/logout");
    toast({ title: "Signed out", description: "Your admin session has ended." });
    router.push("/login");
    router.refresh();
  }
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/82 px-4 backdrop-blur-xl md:px-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenu} aria-label="Open sidebar"><Menu className="h-5 w-5" /></Button>
        <div>
          <p className="text-sm text-muted-foreground">Welcome back</p>
          <h1 className="text-lg font-semibold">{user.name}</h1>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" aria-label="Notifications"><Bell className="h-4 w-4" /></Button>
        <ThemeToggle />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-10 gap-2 px-2">
              <Avatar className="h-8 w-8"><AvatarImage src={user.avatarUrl ?? undefined} alt={user.name} /><AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback></Avatar>
              <span className="hidden text-sm md:block">{user.name}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{user.email}</DropdownMenuLabel>
            <DropdownMenuSeparator className="my-1 h-px bg-border" />
            <DropdownMenuItem onClick={() => router.push("/settings")}><Settings className="h-4 w-4" />Settings</DropdownMenuItem>
            <DropdownMenuItem><User className="h-4 w-4" />Profile</DropdownMenuItem>
            <DropdownMenuItem onClick={logout}><LogOut className="h-4 w-4" />Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

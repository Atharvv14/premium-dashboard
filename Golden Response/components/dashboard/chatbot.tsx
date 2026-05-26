"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, X } from "lucide-react";
import { api } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import type { ChatMessage } from "@/types";

export function Chatbot() {
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<ChatMessage[]>([{ id: "welcome", role: "assistant", content: "Hi, I can explain analytics, activity, notifications, and settings." }]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const bottomRef = React.useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  React.useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading, open]);

  async function sendMessage(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    setInput("");
    const userMessage: ChatMessage = { id: crypto.randomUUID(), role: "user", content: trimmed };
    setMessages((items) => [...items, userMessage]);
    setLoading(true);
    try {
      const { data } = await api.post("/chat", { message: trimmed });
      setMessages((items) => [...items, { id: crypto.randomUUID(), role: "assistant", content: data.message }]);
    } catch (error) {
      toast({ title: "Assistant unavailable", description: error instanceof Error ? error.message : "Try again shortly.", variant: "destructive" });
      setMessages((items) => [...items, { id: crypto.randomUUID(), role: "assistant", content: "I could not reach the assistant service. Please try again in a moment." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div id="assistant" className="fixed bottom-4 right-4 z-50">
      <AnimatePresence>
        {open ? (
          <motion.section initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.96 }} className="mb-3 flex h-[520px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-lg border bg-card shadow-2xl">
            <header className="flex items-center justify-between border-b p-4">
              <div className="flex items-center gap-2"><Bot className="h-5 w-5 text-primary" /><div><p className="text-sm font-semibold">Admin Assistant</p><p className="text-xs text-muted-foreground">Groq llama-3.3-70b-versatile</p></div></div>
              <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close assistant"><X className="h-4 w-4" /></Button>
            </header>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  <p className={`max-w-[82%] rounded-lg px-3 py-2 text-sm ${message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>{message.content}</p>
                </div>
              ))}
              {loading ? <p className="w-fit rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">Thinking...</p> : null}
              <div ref={bottomRef} />
            </div>
            <form onSubmit={sendMessage} className="flex gap-2 border-t p-3">
              <Input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about the dashboard..." aria-label="Message" />
              <Button size="icon" disabled={loading || !input.trim()} aria-label="Send message"><Send className="h-4 w-4" /></Button>
            </form>
          </motion.section>
        ) : null}
      </AnimatePresence>
      <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
        <Button size="icon" className="h-14 w-14 rounded-full shadow-xl" onClick={() => setOpen((value) => !value)} aria-label="Open assistant"><Bot className="h-6 w-6" /></Button>
      </motion.div>
    </div>
  );
}

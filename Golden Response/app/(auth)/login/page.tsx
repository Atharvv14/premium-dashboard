"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { api } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { emailLoginSchema, sendOtpSchema, verifyOtpSchema } from "@/lib/validators";
import { useToast } from "@/hooks/use-toast";

type EmailValues = z.infer<typeof emailLoginSchema>;
type PhoneValues = z.infer<typeof sendOtpSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [otpSent, setOtpSent] = React.useState(false);
  const [cooldown, setCooldown] = React.useState(0);
  const [attempts, setAttempts] = React.useState(0);
  const [otpCode, setOtpCode] = React.useState("");

  const emailForm = useForm<EmailValues>({ resolver: zodResolver(emailLoginSchema), defaultValues: { email: "admin@acme.com", password: "Admin123!", remember: true } });
  const phoneForm = useForm<PhoneValues>({ resolver: zodResolver(sendOtpSchema), defaultValues: { countryCode: "+1", phone: "5551234567" } });

  React.useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => setCooldown((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  async function login(values: EmailValues) {
    try {
      await api.post("/auth/login", values);
      toast({ title: "Welcome back", description: "Your dashboard is ready." });
      router.push("/");
      router.refresh();
    } catch (error) {
      toast({ title: "Login failed", description: error instanceof Error ? error.message : "Check your credentials.", variant: "destructive" });
    }
  }

  async function sendOtp(values: PhoneValues) {
    try {
      await api.post("/auth/send-otp", values);
      setOtpSent(true);
      setCooldown(45);
      setAttempts(0);
      toast({ title: "OTP sent", description: "The code expires in 5 minutes." });
    } catch (error) {
      toast({ title: "Could not send OTP", description: error instanceof Error ? error.message : "Try another phone number.", variant: "destructive" });
    }
  }

  async function verifyOtp() {
    const values = phoneForm.getValues();
    const parsed = verifyOtpSchema.safeParse({ ...values, code: otpCode });
    if (!parsed.success) {
      toast({ title: "Invalid code", description: parsed.error.issues[0]?.message, variant: "destructive" });
      return;
    }
    try {
      await api.post("/auth/verify-otp", parsed.data);
      toast({ title: "Phone verified", description: "You are signed in securely." });
      router.push("/");
      router.refresh();
    } catch (error) {
      setAttempts((value) => value + 1);
      toast({ title: "OTP verification failed", description: error instanceof Error ? error.message : "Try again.", variant: "destructive" });
    }
  }

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-[1.05fr_0.95fr]">
      <section className="hidden overflow-hidden bg-[linear-gradient(135deg,#0f766e,#f97316)] p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-lg bg-white/16 font-bold">A</span><span className="font-semibold">Acme Admin</span></div>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="max-w-xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/14 px-3 py-1 text-sm"><ShieldCheck className="h-4 w-4" /> Enterprise-grade admin access</p>
          <h1 className="text-5xl font-semibold tracking-normal">Run the team with clarity, security, and AI support.</h1>
          <p className="mt-5 text-lg text-white/82">Monitor 12 employees, revenue, productivity, activity, notifications, and operational risk from a polished SaaS control center.</p>
        </motion.div>
        <div className="grid grid-cols-3 gap-3 text-sm text-white/84">
          {["JWT cookies", "Twilio Verify", "Groq AI"].map((item) => <div key={item} className="rounded-lg border border-white/20 bg-white/10 p-3">{item}</div>)}
        </div>
      </section>
      <section className="flex items-center justify-center p-5">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md rounded-lg border bg-card p-6 shadow-soft">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">Sign in</h2>
            <p className="mt-1 text-sm text-muted-foreground">Use email credentials or verify your phone with OTP.</p>
          </div>
          <Tabs defaultValue="email">
            <TabsList className="grid w-full grid-cols-2"><TabsTrigger value="email">Email</TabsTrigger><TabsTrigger value="phone">Phone</TabsTrigger></TabsList>
            <TabsContent value="email">
              <form className="space-y-4" onSubmit={emailForm.handleSubmit(login)}>
                <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" {...emailForm.register("email")} />{emailForm.formState.errors.email ? <p className="text-xs text-destructive">{emailForm.formState.errors.email.message}</p> : null}</div>
                <div className="space-y-2"><Label htmlFor="password">Password</Label><Input id="password" type="password" {...emailForm.register("password")} />{emailForm.formState.errors.password ? <p className="text-xs text-destructive">{emailForm.formState.errors.password.message}</p> : null}</div>
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 accent-primary" {...emailForm.register("remember")} />Remember me</label>
                  <button type="button" className="text-primary hover:underline">Forgot password?</button>
                </div>
                <Button className="w-full" disabled={emailForm.formState.isSubmitting}>{emailForm.formState.isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}Sign in <ArrowRight className="h-4 w-4" /></Button>
              </form>
            </TabsContent>
            <TabsContent value="phone">
              <form className="space-y-4" onSubmit={phoneForm.handleSubmit(sendOtp)}>
                <div className="grid grid-cols-[7rem_1fr] gap-3">
                  <div className="space-y-2"><Label>Code</Label><Select value={phoneForm.watch("countryCode")} onValueChange={(value) => phoneForm.setValue("countryCode", value)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="+1">+1 US</SelectItem><SelectItem value="+44">+44 UK</SelectItem><SelectItem value="+91">+91 IN</SelectItem></SelectContent></Select></div>
                  <div className="space-y-2"><Label htmlFor="phone">Phone</Label><Input id="phone" inputMode="tel" {...phoneForm.register("phone")} /></div>
                </div>
                <Button type="submit" variant="secondary" className="w-full" disabled={phoneForm.formState.isSubmitting || cooldown > 0}>{cooldown > 0 ? `Resend in ${cooldown}s` : otpSent ? "Resend OTP" : "Send OTP"}</Button>
              </form>
              {otpSent ? (
                <div className="mt-4 space-y-3">
                  <Label htmlFor="otp">Verification code</Label>
                  <Input id="otp" inputMode="numeric" maxLength={8} value={otpCode} onChange={(event) => setOtpCode(event.target.value)} />
                  <p className="text-xs text-muted-foreground">Attempts: {attempts}/3. Local development accepts any 6 digit code when Twilio env vars are empty.</p>
                  <Button className="w-full" onClick={verifyOtp} disabled={attempts >= 3}>Verify and sign in</Button>
                </div>
              ) : null}
            </TabsContent>
          </Tabs>
        </motion.div>
      </section>
    </main>
  );
}

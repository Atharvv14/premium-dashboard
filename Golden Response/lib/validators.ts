import { z } from "zod";

export const emailLoginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  remember: z.boolean().default(false)
});

export const sendOtpSchema = z.object({
  countryCode: z.string().regex(/^\+\d{1,4}$/),
  phone: z.string().regex(/^\d{7,14}$/, "Enter a valid phone number")
});

export const verifyOtpSchema = sendOtpSchema.extend({
  code: z.string().regex(/^\d{4,8}$/, "Enter the verification code")
});

export const chatSchema = z.object({
  message: z.string().min(1).max(1000)
});

export const settingsSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  weeklyDigest: z.boolean().default(true),
  riskAlerts: z.boolean().default(true)
});

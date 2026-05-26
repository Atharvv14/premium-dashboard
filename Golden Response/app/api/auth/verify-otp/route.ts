import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSessionToken, setAuthCookie } from "@/lib/auth";
import { getTwilioClient } from "@/lib/twilio";
import { verifyOtpSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = verifyOtpSchema.parse(await request.json());
    const phone = `${body.countryCode}${body.phone}`;
    const session = await prisma.otpSession.findFirst({ where: { phone, status: "PENDING" }, orderBy: { createdAt: "desc" } });
    if (!session) return NextResponse.json({ error: "No active OTP session found." }, { status: 404 });
    if (session.attempts >= session.maxAttempts) return NextResponse.json({ error: "Maximum attempts reached." }, { status: 429 });
    if (session.expiresAt < new Date()) {
      await prisma.otpSession.update({ where: { id: session.id }, data: { status: "EXPIRED" } });
      return NextResponse.json({ error: "OTP expired. Request a new code." }, { status: 410 });
    }

    const twilio = getTwilioClient();
    let approved = false;
    if (twilio) {
      const check = await twilio.client.verify.v2.services(twilio.serviceSid).verificationChecks.create({ to: phone, code: body.code });
      approved = check.status === "approved";
    } else {
      approved = /^\d{6}$/.test(body.code);
    }

    if (!approved) {
      await prisma.otpSession.update({ where: { id: session.id }, data: { attempts: { increment: 1 }, status: session.attempts + 1 >= session.maxAttempts ? "FAILED" : "PENDING" } });
      return NextResponse.json({ error: "Invalid verification code." }, { status: 401 });
    }

    await prisma.otpSession.update({ where: { id: session.id }, data: { status: "VERIFIED", verifiedAt: new Date() } });
    const user = await prisma.user.upsert({
      where: { phone },
      update: {},
      create: {
        name: "Phone Admin",
        email: `${phone.replace(/\D/g, "")}@phone.local`,
        phone,
        passwordHash: await bcrypt.hash(crypto.randomUUID(), 12),
        role: "ADMIN"
      }
    });
    const token = await createSessionToken(user.id, true);
    await setAuthCookie(token, true);
    return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role, avatarUrl: user.avatarUrl } });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "OTP verification failed." }, { status: 400 });
  }
}

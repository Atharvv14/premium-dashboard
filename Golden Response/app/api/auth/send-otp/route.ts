import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getTwilioClient } from "@/lib/twilio";
import { sendOtpSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = sendOtpSchema.parse(await request.json());
    const phone = `${body.countryCode}${body.phone}`;
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    const twilio = getTwilioClient();
    const verification = twilio
      ? await twilio.client.verify.v2.services(twilio.serviceSid).verifications.create({ to: phone, channel: "sms" })
      : null;

    await prisma.otpSession.create({
      data: { phone, countryCode: body.countryCode, twilioSid: verification?.sid, expiresAt }
    });

    return NextResponse.json({
      ok: true,
      expiresAt,
      message: twilio ? "Verification code sent." : "Twilio is not configured. Use any 6 digit code in local development."
    });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Could not send OTP." }, { status: 400 });
  }
}

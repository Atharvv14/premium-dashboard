import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { notifications as fallback } from "@/lib/mock-data";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const notifications = await prisma.notification.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 12 });
  return NextResponse.json({ notifications: notifications.length ? notifications : fallback });
}

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await request.json();
  if (typeof id !== "string") return NextResponse.json({ error: "Notification id is required." }, { status: 400 });
  await prisma.notification.updateMany({ where: { id, userId: user.id }, data: { read: true } });
  return NextResponse.json({ ok: true });
}

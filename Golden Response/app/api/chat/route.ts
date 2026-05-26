import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { chatSchema } from "@/lib/validators";

const systemPrompt = "You are Acme Admin Assistant, a concise SaaS dashboard copilot. Help admins understand analytics, notifications, productivity, team activity, settings, and navigation. Be practical and brief.";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { message } = chatSchema.parse(await request.json());
    await prisma.chatHistory.create({ data: { userId: user.id, role: "user", content: message } });

    let reply = "I can help with productivity, attendance, notifications, settings, and team activity. The Groq API is not configured yet, so this is a local support response.";
    if (process.env.GROQ_API_KEY) {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: message }
          ],
          temperature: 0.35,
          max_tokens: 500
        })
      });
      if (!response.ok) throw new Error("Groq request failed.");
      const data = await response.json();
      reply = data.choices?.[0]?.message?.content ?? reply;
    }

    await prisma.chatHistory.create({ data: { userId: user.id, role: "assistant", content: reply } });
    return NextResponse.json({ message: reply });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Assistant unavailable." }, { status: 500 });
  }
}

import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Admin123!", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@acme.com" },
    update: {},
    create: {
      name: "Avery Stone",
      email: "admin@acme.com",
      phone: "+15551234567",
      passwordHash,
      role: "ADMIN",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&h=160&fit=crop&crop=face"
    }
  });

  await prisma.notification.createMany({
    data: [
      { userId: admin.id, title: "Sprint velocity is up", message: "The product team closed 18% more tasks this week.", type: "SUCCESS" },
      { userId: admin.id, title: "Payroll approval due", message: "Review the May payroll batch before 5 PM.", type: "WARNING" },
      { userId: admin.id, title: "New security report", message: "A quarterly access review is ready.", type: "INFO" }
    ],
    skipDuplicates: true
  });

  await prisma.teamActivity.createMany({
    data: [
      { userId: admin.id, actor: "Mira Patel", action: "submitted the Q2 retention report", type: "REPORT_SUBMITTED" },
      { userId: admin.id, actor: "Jon Bell", action: "completed onboarding tasks for two hires", type: "TASK_COMPLETED" },
      { userId: admin.id, actor: "Nora Singh", action: "commented on the enterprise pipeline review", type: "COMMENT" }
    ]
  });
}

main().finally(async () => prisma.$disconnect());

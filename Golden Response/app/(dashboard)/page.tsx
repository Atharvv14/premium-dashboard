import { AiInsights } from "@/components/dashboard/ai-insights";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { EmployeeTable } from "@/components/dashboard/employee-table";
import { MetricCard } from "@/components/dashboard/metric-card";
import { NotificationsPanel } from "@/components/dashboard/notifications-panel";
import { ProductivityChart, RevenueChart } from "@/components/dashboard/charts";
import { analytics, productivity, revenueTrend, activities, notifications } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <main className="space-y-6 p-4 md:p-6">
      <section className="glass overflow-hidden rounded-lg p-6">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-primary">Operations command center</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-normal md:text-4xl">Your 12-person team is moving 9% faster this week.</h2>
          <p className="mt-3 text-muted-foreground">Review productivity, attendance, revenue momentum, activity, alerts, and AI guidance from one responsive workspace.</p>
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {analytics.cards.map((card, index) => <MetricCard key={card.label} {...card} index={index} />)}
      </section>
      <section className="grid gap-4 xl:grid-cols-[1.35fr_0.95fr]">
        <RevenueChart data={revenueTrend} />
        <ProductivityChart data={productivity} />
      </section>
      <section className="grid gap-4 xl:grid-cols-[1fr_0.8fr_0.8fr]">
        <ActivityFeed items={activities as never} />
        <NotificationsPanel items={notifications} />
        <AiInsights insights={analytics.insights} />
      </section>
      <EmployeeTable data={productivity} />
    </main>
  );
}

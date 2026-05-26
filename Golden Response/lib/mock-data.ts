export const employees = [
  "Mira Patel", "Jon Bell", "Nora Singh", "Eli Brooks", "Sofia Chen", "Leo Martin",
  "Amara Okafor", "Theo Young", "Ivy Clark", "Owen Rivera", "Lena Moore", "Kai Foster"
];

export const productivity = employees.map((name, index) => ({
  name,
  tasksCompleted: [42, 39, 36, 35, 34, 32, 31, 29, 28, 27, 25, 24][index],
  focusHours: [31, 29, 28, 27, 27, 25, 24, 24, 22, 21, 20, 19][index],
  attendanceRate: [99, 97, 96, 95, 95, 94, 93, 92, 92, 91, 90, 89][index],
  satisfaction: [96, 94, 91, 90, 89, 88, 87, 85, 84, 83, 82, 80][index]
}));

export const revenueTrend = [
  { month: "Jan", revenue: 72000, productivity: 78 },
  { month: "Feb", revenue: 76500, productivity: 81 },
  { month: "Mar", revenue: 81800, productivity: 83 },
  { month: "Apr", revenue: 87500, productivity: 86 },
  { month: "May", revenue: 93400, productivity: 89 },
  { month: "Jun", revenue: 98200, productivity: 91 }
];

export const analytics = {
  cards: [
    { label: "Team productivity", value: "91%", delta: "+7.4%", tone: "teal" },
    { label: "Monthly revenue", value: "$98.2k", delta: "+12.1%", tone: "coral" },
    { label: "Attendance", value: "94.6%", delta: "+2.8%", tone: "green" },
    { label: "Open alerts", value: "6", delta: "-3 today", tone: "amber" }
  ],
  insights: [
    "Engineering throughput is pacing 11% above the quarter target.",
    "Three employees have rising meeting load and may need focus-time protection.",
    "Support response time improved after the new escalation workflow."
  ]
};

export const notifications = [
  { id: "n1", title: "Deploy completed", message: "Billing workspace v2.9 reached production.", type: "SUCCESS", read: false, createdAt: new Date(Date.now() - 1000 * 60 * 8).toISOString() },
  { id: "n2", title: "Attendance exception", message: "Two check-ins need manager review.", type: "WARNING", read: false, createdAt: new Date(Date.now() - 1000 * 60 * 42).toISOString() },
  { id: "n3", title: "AI insight ready", message: "A churn-risk summary is available.", type: "INFO", read: true, createdAt: new Date(Date.now() - 1000 * 60 * 95).toISOString() }
];

export const activities = [
  { id: "a1", actor: "Mira Patel", action: "closed 7 enterprise onboarding tasks", type: "TASK_COMPLETED", createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString() },
  { id: "a2", actor: "Jon Bell", action: "submitted the weekly revenue pulse", type: "REPORT_SUBMITTED", createdAt: new Date(Date.now() - 1000 * 60 * 23).toISOString() },
  { id: "a3", actor: "Sofia Chen", action: "flagged a customer renewal risk", type: "COMMENT", createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString() },
  { id: "a4", actor: "Nora Singh", action: "published dashboard API updates", type: "DEPLOYMENT", createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString() }
];

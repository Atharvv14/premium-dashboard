import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function EmployeeTable({ data }: { data: { name: string; tasksCompleted: number; focusHours: number; attendanceRate: number; satisfaction: number }[] }) {
  return (
    <Card className="glass overflow-hidden">
      <CardHeader><CardTitle>Employee productivity metrics</CardTitle></CardHeader>
      <CardContent className="overflow-x-auto p-0">
        <table className="w-full min-w-[680px] text-sm">
          <thead className="border-y bg-muted/60 text-left text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-medium">Employee</th>
              <th className="px-5 py-3 font-medium">Tasks</th>
              <th className="px-5 py-3 font-medium">Focus hours</th>
              <th className="px-5 py-3 font-medium">Attendance</th>
              <th className="px-5 py-3 font-medium">Satisfaction</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.name} className="border-b last:border-0">
                <td className="px-5 py-3 font-medium">{item.name}</td>
                <td className="px-5 py-3">{item.tasksCompleted}</td>
                <td className="px-5 py-3">{item.focusHours}h</td>
                <td className="px-5 py-3">{item.attendanceRate}%</td>
                <td className="px-5 py-3">{item.satisfaction}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}

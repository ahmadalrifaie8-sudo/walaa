import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { getAnalyticsReport } from "@/lib/api/analytics.functions";

export const Route = createFileRoute("/app/analytics")({
  component: AnalyticsPage,
});

function AnalyticsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["analytics"],
    queryFn: () => getAnalyticsReport({ data: { days: 30 } }),
  });

  const chartData =
    data?.byDay.map((d) => ({
      day: String(d.day).slice(0, 10),
      total: Number(d.total),
    })) ?? [];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">التقارير</h1>
      {isLoading && <p className="text-white/60">جاري التحميل...</p>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {data?.byType.map((row) => (
          <div key={row.eventType} className="rounded-2xl glass p-4">
            <div className="text-sm text-white/50">{row.eventType}</div>
            <div className="text-2xl font-bold">{Number(row.total)}</div>
          </div>
        ))}
      </div>
      <div className="h-72 rounded-2xl glass p-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff22" />
            <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
            <YAxis stroke="#94a3b8" fontSize={11} />
            <Tooltip />
            <Bar dataKey="total" fill="#2563eb" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

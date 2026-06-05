import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import { getDashboardStats } from "@/lib/api/campaigns.functions";

export const Route = createFileRoute("/app/")({
  component: AppHome,
});

function AppHome() {
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: () => getDashboardStats(),
  });

  const stats = [
    { label: "الحملات", value: data?.campaigns ?? 0 },
    { label: "العملاء", value: data?.customers ?? 0 },
    { label: "الأحداث", value: data?.events ?? 0 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">مرحباً بك في لوحة التحكم</h1>
        <p className="mt-2 text-white/60 text-sm">تابع حملاتك وعملاءك من مكان واحد.</p>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl glass p-5">
            <div className="text-sm text-white/60">{s.label}</div>
            <div className="text-3xl font-black mt-1">{isLoading ? "—" : s.value}</div>
          </div>
        ))}
      </div>
      <Link
        to="/app/campaigns/new"
        className="inline-flex rounded-xl bg-[color:var(--primary)] px-5 py-3 text-sm font-semibold"
      >
        إنشاء حملة جديدة
      </Link>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import { exportCustomersCsv, listCustomers } from "@/lib/api/analytics.functions";

export const Route = createFileRoute("/app/customers")({
  component: CustomersPage,
});

function CustomersPage() {
  const { data: customers = [], isLoading } = useQuery({
    queryKey: ["customers"],
    queryFn: () => listCustomers(),
  });

  async function handleExport() {
    const { csv } = await exportCustomersCsv();
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "walaapass-customers.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">العملاء</h1>
        <button type="button" onClick={handleExport} className="rounded-xl glass px-4 py-2 text-sm">
          تصدير CSV
        </button>
      </div>
      {isLoading && <p className="text-white/60">جاري التحميل...</p>}
      <div className="overflow-x-auto rounded-2xl glass">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-white/50 border-b border-white/10">
              <th className="p-3 text-start">الاسم</th>
              <th className="p-3 text-start">الهاتف</th>
              <th className="p-3 text-start">البريد</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id} className="border-b border-white/5">
                <td className="p-3">{c.displayName ?? "—"}</td>
                <td className="p-3">{c.phone ?? "—"}</td>
                <td className="p-3">{c.email ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

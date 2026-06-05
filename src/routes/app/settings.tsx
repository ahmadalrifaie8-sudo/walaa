import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery } from "@tanstack/react-query";

import { getBillingStatus, openBillingPortal, startCheckout } from "@/lib/api/billing.functions";
import { listBranches, createBranch } from "@/lib/api/redemption.functions";
import { useState } from "react";

export const Route = createFileRoute("/app/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { data: billing } = useQuery({
    queryKey: ["billing-status"],
    queryFn: () => getBillingStatus(),
  });
  const { data: branches = [], refetch } = useQuery({
    queryKey: ["branches"],
    queryFn: () => listBranches(),
  });
  const [branchName, setBranchName] = useState("");

  const checkout = useMutation({
    mutationFn: (plan: "starter" | "growth" | "enterprise") => startCheckout({ data: { plan } }),
    onSuccess: ({ url }) => {
      window.location.href = url;
    },
  });

  const portal = useMutation({
    mutationFn: () => openBillingPortal(),
    onSuccess: ({ url }) => {
      window.location.href = url;
    },
  });

  return (
    <div className="space-y-8 max-w-xl">
      <h1 className="text-2xl font-bold">الإعدادات</h1>

      <section className="rounded-2xl glass p-5 space-y-3">
        <h2 className="font-semibold">الاشتراك</h2>
        {billing?.stripe ? (
          <div className="flex flex-wrap gap-2">
            {(["starter", "growth", "enterprise"] as const).map((plan) => (
              <button
                key={plan}
                type="button"
                onClick={() => checkout.mutate(plan)}
                className="rounded-lg bg-[color:var(--primary)] px-3 py-1.5 text-sm"
              >
                ترقية — {plan}
              </button>
            ))}
            <button
              type="button"
              onClick={() => portal.mutate()}
              className="rounded-lg glass px-3 py-1.5 text-sm"
            >
              بوابة الفوترة
            </button>
          </div>
        ) : (
          <p className="text-sm text-white/60">
            أضف مفاتيح Stripe في متغيرات البيئة لتفعيل المدفوعات.
          </p>
        )}
      </section>

      <section className="rounded-2xl glass p-5 space-y-3">
        <h2 className="font-semibold">الفروع</h2>
        <ul className="text-sm space-y-1">
          {branches.map((b) => (
            <li key={b.id}>
              {b.name} {b.city ? `· ${b.city}` : ""}
            </li>
          ))}
        </ul>
        <div className="flex gap-2">
          <input
            value={branchName}
            onChange={(e) => setBranchName(e.target.value)}
            placeholder="اسم فرع جديد"
            className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={async () => {
              if (!branchName.trim()) return;
              await createBranch({ data: { name: branchName } });
              setBranchName("");
              refetch();
            }}
            className="rounded-xl bg-[color:var(--primary)] px-4 py-2 text-sm"
          >
            إضافة
          </button>
        </div>
      </section>
    </div>
  );
}

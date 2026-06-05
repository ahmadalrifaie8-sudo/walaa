import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import { listCampaigns } from "@/lib/api/campaigns.functions";

export const Route = createFileRoute("/app/campaigns/")({
  component: CampaignsPage,
});

function CampaignsPage() {
  const { data: campaigns = [], isLoading } = useQuery({
    queryKey: ["campaigns"],
    queryFn: () => listCampaigns(),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">الحملات</h1>
        <Link
          to="/app/campaigns/new"
          className="rounded-xl bg-[color:var(--primary)] px-4 py-2 text-sm font-semibold"
        >
          حملة جديدة
        </Link>
      </div>
      {isLoading && <p className="text-white/60">جاري التحميل...</p>}
      <div className="grid gap-3">
        {campaigns.map((c) => (
          <div
            key={c.id}
            className="rounded-2xl glass p-4 flex flex-wrap items-center justify-between gap-3"
          >
            <div>
              <div className="font-semibold">{c.name}</div>
              <div className="text-sm text-white/50">
                {c.businessName} · {c.status}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <Link
                to="/app/campaigns/$campaignId/edit"
                params={{ campaignId: c.id }}
                className="text-white/70 hover:text-white"
              >
                تعديل
              </Link>
              {c.status === "published" && (
                <a
                  href={`/p/${c.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[color:var(--cyan-accent)]"
                >
                  رابط العميل
                </a>
              )}
            </div>
          </div>
        ))}
        {!isLoading && campaigns.length === 0 && (
          <p className="text-white/60">لا توجد حملات بعد.</p>
        )}
      </div>
    </div>
  );
}

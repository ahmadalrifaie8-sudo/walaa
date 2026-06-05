import { createFileRoute, Link } from "@tanstack/react-router";

import { CampaignEditor } from "@/components/app/CampaignEditor";
import { getCampaignById } from "@/lib/api/campaigns.functions";

export const Route = createFileRoute("/app/campaigns/$campaignId/edit")({
  loader: async ({ params }) => {
    const campaign = await getCampaignById({ data: { id: params.campaignId } });
    return { campaign };
  },
  component: CampaignEditPage,
});

function CampaignEditPage() {
  const { campaign } = Route.useLoaderData();

  if (!campaign) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">تعديل الحملة</h1>
        <p className="text-white/60">لم نتمكن من العثور على هذه الحملة أو أنها غير متاحة لحسابك.</p>
        <Link to="/app/campaigns" className="text-sm text-[color:var(--cyan-accent)]">
          العودة إلى الحملات
        </Link>
      </div>
    );
  }

  return <CampaignEditor mode="edit" campaign={campaign} />;
}

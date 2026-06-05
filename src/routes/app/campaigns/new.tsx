import { createFileRoute } from "@tanstack/react-router";

import { CampaignEditor } from "@/components/app/CampaignEditor";

export const Route = createFileRoute("/app/campaigns/new")({
  component: () => <CampaignEditor mode="create" />,
});

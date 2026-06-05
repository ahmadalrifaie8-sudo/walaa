import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { WalletCardPreview } from "@/components/walaa/WalletCardPreview";
import type { CardType, ThemeKey } from "@/lib/walaa-data";
import { getPublicCampaign } from "@/lib/api/campaigns.functions";
import { claimCustomerPass, getWalletStatus, trackPassEvent } from "@/lib/api/wallet.functions";

export const Route = createFileRoute("/p/$slug")({
  loader: async ({ params }) => {
    const campaign = await getPublicCampaign({ data: { slug: params.slug } });
    const wallet = await getWalletStatus();
    return { campaign, wallet };
  },
  component: PublicPassPage,
});

function PublicPassPage() {
  const { campaign, wallet } = Route.useLoaderData();
  const { slug } = Route.useParams();
  const [claiming, setClaiming] = useState(false);
  const [appleUrl, setAppleUrl] = useState<string | null>(null);

  useEffect(() => {
    if (campaign) {
      trackPassEvent({ data: { slug, eventType: "view" } });
    }
  }, [campaign, slug]);

  if (!campaign) {
    return (
      <div className="min-h-screen bg-[color:var(--background)] flex items-center justify-center text-white">
        <p>الحملة غير موجودة أو غير منشورة.</p>
      </div>
    );
  }

  async function handleAddToWallet(platform: "apple" | "google") {
    setClaiming(true);
    try {
      const claim = await claimCustomerPass({ data: { slug } });
      await trackPassEvent({ data: { slug, eventType: "install" } });
      if (platform === "apple" && claim.appleSerialNumber) {
        setAppleUrl(
          `/api/wallet/apple/download?serial=${encodeURIComponent(claim.appleSerialNumber)}`,
        );
      }
      if (platform === "google" && claim.googleSaveUrl) {
        window.open(claim.googleSaveUrl, "_blank");
      }
    } finally {
      setClaiming(false);
    }
  }

  return (
    <div className="min-h-screen bg-[color:var(--background)] text-white py-16 px-4">
      <div className="container mx-auto max-w-md space-y-8 text-center">
        <h1 className="text-2xl font-bold">{campaign.businessName}</h1>
        <p className="text-white/70 text-sm">{campaign.offerText}</p>
        <WalletCardPreview
          theme={campaign.theme as ThemeKey}
          cardType={campaign.cardType as CardType}
          businessName={campaign.businessName}
          offer={campaign.offerText}
          logoUrl={campaign.logoUrl}
        />
        <div className="flex flex-col gap-2">
          {wallet.apple && (
            <button
              type="button"
              disabled={claiming}
              onClick={() => handleAddToWallet("apple")}
              className="rounded-xl bg-black px-4 py-3 text-sm font-semibold border border-white/20"
            >
              أضف إلى Apple Wallet
            </button>
          )}
          {wallet.google && (
            <button
              type="button"
              disabled={claiming}
              onClick={() => handleAddToWallet("google")}
              className="rounded-xl bg-[#1a73e8] px-4 py-3 text-sm font-semibold"
            >
              أضف إلى Google Wallet
            </button>
          )}
          {!wallet.apple && !wallet.google && (
            <p className="text-sm text-white/50">
              تكامل المحفظة قيد الإعداد. تواصل معنا لتفعيل Apple/Google Wallet.
            </p>
          )}
          {appleUrl && (
            <a href={appleUrl} className="text-sm text-[color:var(--cyan-accent)]">
              تنزيل ملف البطاقة (.pkpass)
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

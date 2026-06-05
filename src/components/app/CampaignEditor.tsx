import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";

import { WalletCardPreview } from "@/components/walaa/WalletCardPreview";
import {
  businessTypes,
  cardThemes,
  cardTypes,
  type CardType,
  type ThemeKey,
} from "@/lib/walaa-data";
import {
  createCampaign,
  publishCampaign,
  updateCampaign,
} from "@/lib/api/campaigns.functions";

type CampaignDetails = {
  id: string;
  name: string;
  businessType: string;
  businessName: string;
  cardType: CardType;
  theme: ThemeKey;
  offerText: string;
  logoUrl: string | null;
  status: "draft" | "published" | "archived";
};

type Props = {
  mode?: "create" | "edit";
  campaign?: CampaignDetails;
};

export function CampaignEditor({ mode = "create", campaign }: Props) {
  const navigate = useNavigate();
  const isEdit = mode === "edit";
  const isPublished = campaign?.status === "published";

  const [businessType, setBusinessType] = useState(campaign?.businessType ?? "كافيه");
  const [cardType, setCardType] = useState<CardType>(campaign?.cardType ?? "points");
  const [theme, setTheme] = useState<ThemeKey>(campaign?.theme ?? "blue");
  const [offer, setOffer] = useState(campaign?.offerText ?? "اشترِ 5 واحصل على 1 مجاناً");
  const [businessName, setBusinessName] = useState(campaign?.businessName ?? "Café Nova");
  const [name, setName] = useState(campaign?.name ?? "حملة الولاء");
  const [logoUrl, setLogoUrl] = useState(campaign?.logoUrl ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave(publish: boolean) {
    setSaving(true);
    setError(null);
    try {
      const payload = {
        name,
        businessType,
        businessName,
        cardType,
        theme,
        offerText: offer,
        logoUrl: logoUrl.trim() ? logoUrl.trim() : null,
      };

      const row = isEdit && campaign
        ? await updateCampaign({
            data: {
              id: campaign.id,
              ...payload,
            },
          })
        : await createCampaign({
            data: payload,
          });

      if (publish && (!isEdit || !isPublished)) {
        await publishCampaign({ data: { id: row.id } });
      }
      await navigate({ to: "/app/campaigns" });
    } catch (e) {
      setError(e instanceof Error ? e.message : "فشل الحفظ");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">{mode === "create" ? "حملة جديدة" : "تعديل الحملة"}</h1>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <label className="block text-sm">
          اسم الحملة
          <input
            className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label className="block text-sm">
          اسم المشروع على البطاقة
          <input
            className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
          />
        </label>
        <label className="block text-sm">
          نوع النشاط
          <select
            className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
          >
            {businessTypes.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          نص العرض
          <textarea
            className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2"
            value={offer}
            onChange={(e) => setOffer(e.target.value)}
          />
        </label>
        <label className="block text-sm">
          رابط الشعار
          <input
            className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2"
            value={logoUrl}
            onChange={(e) => setLogoUrl(e.target.value)}
            placeholder="https://..."
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {cardTypes.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setCardType(t.key)}
              className={`rounded-lg px-3 py-1.5 text-sm ${cardType === t.key ? "bg-[color:var(--primary)]" : "glass"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(cardThemes) as ThemeKey[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setTheme(k)}
              className={`rounded-lg px-3 py-1.5 text-sm ${theme === k ? "bg-[color:var(--primary)]" : "glass"}`}
            >
              {cardThemes[k].label}
            </button>
          ))}
        </div>
        <div className="flex gap-2 pt-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave(false)}
            className="rounded-xl glass px-4 py-2 text-sm"
          >
            {isEdit ? "حفظ التغييرات" : "حفظ مسودة"}
          </button>
          {(!isEdit || !isPublished) && (
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave(true)}
              className="rounded-xl bg-[color:var(--primary)] px-4 py-2 text-sm font-semibold"
            >
              نشر الحملة
            </button>
          )}
        </div>
      </div>
      <WalletCardPreview
        theme={theme}
        cardType={cardType}
        businessName={businessName}
        offer={offer}
        logoUrl={logoUrl.trim() ? logoUrl.trim() : null}
      />
    </div>
  );
}

import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { b as businessTypes, c as cardTypes, a as cardThemes, W as WalletCardPreview } from "./WalletCardPreview-B3QTFPs1.mjs";
import { u as updateCampaign, d as createCampaign, p as publishCampaign } from "./router-BFw4I9MF.mjs";
function CampaignEditor({ mode = "create", campaign }) {
  const navigate = useNavigate();
  const isEdit = mode === "edit";
  const isPublished = campaign?.status === "published";
  const [businessType, setBusinessType] = reactExports.useState(campaign?.businessType ?? "كافيه");
  const [cardType, setCardType] = reactExports.useState(campaign?.cardType ?? "points");
  const [theme, setTheme] = reactExports.useState(campaign?.theme ?? "blue");
  const [offer, setOffer] = reactExports.useState(campaign?.offerText ?? "اشترِ 5 واحصل على 1 مجاناً");
  const [businessName, setBusinessName] = reactExports.useState(campaign?.businessName ?? "Café Nova");
  const [name, setName] = reactExports.useState(campaign?.name ?? "حملة الولاء");
  const [logoUrl, setLogoUrl] = reactExports.useState(campaign?.logoUrl ?? "");
  const [saving, setSaving] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  async function handleSave(publish) {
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
        logoUrl: logoUrl.trim() ? logoUrl.trim() : null
      };
      const row = isEdit && campaign ? await updateCampaign({
        data: {
          id: campaign.id,
          ...payload
        }
      }) : await createCampaign({
        data: payload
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold", children: mode === "create" ? "حملة جديدة" : "تعديل الحملة" }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-red-400 text-sm", children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block text-sm", children: [
        "اسم الحملة",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: "mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2",
            value: name,
            onChange: (e) => setName(e.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block text-sm", children: [
        "اسم المشروع على البطاقة",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: "mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2",
            value: businessName,
            onChange: (e) => setBusinessName(e.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block text-sm", children: [
        "نوع النشاط",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            className: "mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2",
            value: businessType,
            onChange: (e) => setBusinessType(e.target.value),
            children: businessTypes.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: b, children: b }, b))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block text-sm", children: [
        "نص العرض",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            className: "mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2",
            value: offer,
            onChange: (e) => setOffer(e.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block text-sm", children: [
        "رابط الشعار",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: "mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2",
            value: logoUrl,
            onChange: (e) => setLogoUrl(e.target.value),
            placeholder: "https://..."
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: cardTypes.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setCardType(t.key),
          className: `rounded-lg px-3 py-1.5 text-sm ${cardType === t.key ? "bg-[color:var(--primary)]" : "glass"}`,
          children: t.label
        },
        t.key
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: Object.keys(cardThemes).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setTheme(k),
          className: `rounded-lg px-3 py-1.5 text-sm ${theme === k ? "bg-[color:var(--primary)]" : "glass"}`,
          children: cardThemes[k].label
        },
        k
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            disabled: saving,
            onClick: () => handleSave(false),
            className: "rounded-xl glass px-4 py-2 text-sm",
            children: isEdit ? "حفظ التغييرات" : "حفظ مسودة"
          }
        ),
        (!isEdit || !isPublished) && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            disabled: saving,
            onClick: () => handleSave(true),
            className: "rounded-xl bg-[color:var(--primary)] px-4 py-2 text-sm font-semibold",
            children: "نشر الحملة"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      WalletCardPreview,
      {
        theme,
        cardType,
        businessName,
        offer,
        logoUrl: logoUrl.trim() ? logoUrl.trim() : null
      }
    )
  ] });
}
export {
  CampaignEditor as C
};

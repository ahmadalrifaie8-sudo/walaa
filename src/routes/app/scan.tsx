import { createFileRoute } from "@tanstack/react-router";
import { Html5Qrcode } from "html5-qrcode";
import { useEffect, useRef, useState } from "react";

import { redeemCustomerPass, resolvePassByQr } from "@/lib/api/redemption.functions";

export const Route = createFileRoute("/app/scan")({
  component: ScanPage,
});

function ScanPage() {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const [status, setStatus] = useState<string>("جاهز للمسح");
  const [lastPassId, setLastPassId] = useState<string | null>(null);

  useEffect(() => {
    const id = "qr-reader";
    const scanner = new Html5Qrcode(id);
    scannerRef.current = scanner;
    scanner
      .start(
        { facingMode: "environment" },
        { fps: 8, qrbox: { width: 240, height: 240 } },
        async (decoded) => {
          setStatus("جاري التحقق...");
          const resolved = await resolvePassByQr({ data: { payload: decoded } });
          if (!resolved) {
            setStatus("بطاقة غير معروفة");
            return;
          }
          setLastPassId(resolved.pass.id);
          setStatus(`${resolved.campaign.businessName} — اختر نوع الاسترداد`);
        },
        () => undefined,
      )
      .catch(() => setStatus("تعذّر تشغيل الكاميرا — اسمح بالوصول أو استخدم HTTPS"));

    return () => {
      scanner.stop().catch(() => undefined);
    };
  }, []);

  async function redeem(action: "point" | "stamp" | "coupon") {
    if (!lastPassId) return;
    await redeemCustomerPass({ data: { customerPassId: lastPassId, action } });
    setStatus("تم الاسترداد بنجاح");
  }

  return (
    <div className="space-y-6 max-w-lg">
      <h1 className="text-2xl font-bold">مسح البطاقة</h1>
      <p className="text-sm text-white/60">{status}</p>
      <div id="qr-reader" className="rounded-2xl overflow-hidden" />
      {lastPassId && (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => redeem("point")}
            className="rounded-xl glass px-4 py-2 text-sm"
          >
            + نقطة
          </button>
          <button
            type="button"
            onClick={() => redeem("stamp")}
            className="rounded-xl glass px-4 py-2 text-sm"
          >
            + ختم
          </button>
          <button
            type="button"
            onClick={() => redeem("coupon")}
            className="rounded-xl glass px-4 py-2 text-sm"
          >
            استخدام كوبون
          </button>
        </div>
      )}
    </div>
  );
}

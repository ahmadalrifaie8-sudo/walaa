import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/legal/terms")({
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-[color:var(--background)] text-white py-20 px-4">
      <article className="container mx-auto max-w-3xl prose prose-invert">
        <h1>الشروط والأحكام</h1>
        <p>
          باستخدامك منصة ولاء باس فإنك توافق على استخدام الخدمة لأغراض تجارية مشروعة. Apple Wallet
          وGoogle Wallet علامات تجارية لأصحابها؛ المنصة قناة لحفظ البطاقات ولا تضمن وصول إشعارات
          push في جميع الحالات.
        </p>
        <p>الأسعار والخطط تخضع للعقد أو الاشتراك المتفق عليه مع الفريق.</p>
        <Link to="/" className="text-[color:var(--cyan-accent)]">
          العودة للرئيسية
        </Link>
      </article>
    </div>
  );
}

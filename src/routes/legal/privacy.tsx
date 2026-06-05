import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/legal/privacy")({
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[color:var(--background)] text-white py-20 px-4">
      <article className="container mx-auto max-w-3xl prose prose-invert">
        <h1>سياسة الخصوصية</h1>
        <p>
          ولاء باس (WalaaPass) تحترم خصوصية مستخدميها في العراق ودول الخليج. نجمع البيانات الضرورية
          لتشغيل برامج الولاء: اسم النشاط، بيانات الاتصال، معلومات العملاء عند إضافة البطاقة
          للمحفظة، وسجلات الاستخدام.
        </p>
        <p>
          لا نبيع بياناتك لأطراف ثالثة. يمكنك طلب حذف بياناتك عبر{" "}
          <a href="mailto:hello@walaapass.com">hello@walaapass.com</a>.
        </p>
        <Link to="/" className="text-[color:var(--cyan-accent)]">
          العودة للرئيسية
        </Link>
      </article>
    </div>
  );
}

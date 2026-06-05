import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "crypto";
import "stream";
import "../_libs/scheduler.mjs";
import "../_libs/isbot.mjs";
function PrivacyPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[color:var(--background)] text-white py-20 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "container mx-auto max-w-3xl prose prose-invert", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "سياسة الخصوصية" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "ولاء باس (WalaaPass) تحترم خصوصية مستخدميها في العراق ودول الخليج. نجمع البيانات الضرورية لتشغيل برامج الولاء: اسم النشاط، بيانات الاتصال، معلومات العملاء عند إضافة البطاقة للمحفظة، وسجلات الاستخدام." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
      "لا نبيع بياناتك لأطراف ثالثة. يمكنك طلب حذف بياناتك عبر",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "mailto:hello@walaapass.com", children: "hello@walaapass.com" }),
      "."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "text-[color:var(--cyan-accent)]", children: "العودة للرئيسية" })
  ] }) });
}
export {
  PrivacyPage as component
};

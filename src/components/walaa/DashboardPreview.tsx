import { motion } from "framer-motion";
import {
  LayoutGrid,
  Ticket,
  Users,
  MapPin,
  Activity,
  Settings,
  TrendingUp,
  CircleDot,
} from "lucide-react";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { SectionHeader } from "./SectionHeader";

const sidebar = [
  { label: "الحملات", icon: LayoutGrid, active: true },
  { label: "البطاقات", icon: Ticket },
  { label: "العملاء", icon: Users },
  { label: "الفروع", icon: MapPin },
  { label: "الاستخدامات", icon: Activity },
  { label: "الإعدادات", icon: Settings },
];

const stats = [
  { label: "إجمالي البطاقات", value: "1,248", delta: "+12%" },
  { label: "الاستخدامات هذا الشهر", value: "386", delta: "+24%" },
  { label: "العملاء العائدون", value: "41%", delta: "+6%" },
  { label: "الحملات النشطة", value: "12", delta: "+2" },
];

const rows = [
  { name: "أحمد ع.", type: "نقاط", status: "نشطة", last: "اليوم" },
  { name: "Sara H.", type: "كوبون", status: "مستخدمة", last: "أمس" },
  { name: "محمد ك.", type: "VIP", status: "نشطة", last: "قبل ساعتين" },
  { name: "Layla R.", type: "ختمات", status: "نشطة", last: "اليوم" },
  { name: "علي ف.", type: "هدية", status: "منتهية", last: "قبل أسبوع" },
];

export function DashboardPreview() {
  return (
    <section id="dashboard" className="relative py-20 md:py-28" aria-label="لوحة التحكم">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="لوحة التحكم"
          title="إدارة مستقلة لكل مشروع وكل حملة"
          subtitle="كل ما تحتاجه من إحصائيات وعملاء وبطاقات في شاشة واحدة فاخرة."
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 rounded-3xl glass p-3 md:p-4 shadow-[var(--shadow-premium)]"
        >
          <div className="rounded-2xl bg-[color:var(--surface-2)]/80 backdrop-blur p-2 md:p-4">
            <div className="grid grid-cols-12 gap-3 md:gap-4">
              {/* Sidebar */}
              <aside className="col-span-12 lg:col-span-3 rounded-xl bg-black/40 p-3 ring-1 ring-white/5">
                <div className="mb-3 px-2 text-[10px] uppercase tracking-widest text-[color:var(--muted-foreground)]">
                  قائمة سريعة
                </div>
                <ul className="space-y-1">
                  {sidebar.map((s) => (
                    <li key={s.label}>
                      <button
                        className={
                          "w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition " +
                          (s.active
                            ? "bg-[color:var(--primary)]/20 text-white ring-1 ring-[color:var(--primary)]/40"
                            : "text-[color:var(--muted-foreground)] hover:bg-white/5 hover:text-white")
                        }
                      >
                        <s.icon className="h-4 w-4" />
                        {s.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </aside>

              {/* Main */}
              <div className="col-span-12 lg:col-span-9 space-y-4">
                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {stats.map((s) => (
                    <div key={s.label} className="rounded-xl bg-white/5 ring-1 ring-white/10 p-4">
                      <div className="text-[11px] text-[color:var(--muted-foreground)]">
                        {s.label}
                      </div>
                      <div className="mt-2 flex items-end justify-between">
                        <div className="text-2xl font-extrabold text-white">{s.value}</div>
                        <span className="flex items-center gap-1 text-[11px] text-[color:var(--success)]">
                          <TrendingUp className="h-3 w-3" />
                          {s.delta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Campaign + table */}
                <div className="grid lg:grid-cols-3 gap-3">
                  <div className="lg:col-span-1 rounded-xl bg-gradient-to-br from-[color:var(--primary)]/30 to-[color:var(--cyan-accent)]/10 ring-1 ring-white/10 p-5">
                    <div className="flex items-center gap-2 text-[color:var(--cyan-accent)] text-xs font-semibold">
                      <CircleDot className="h-3 w-3 animate-pulse" />
                      حملة نشطة
                    </div>
                    <div className="mt-3 text-lg font-bold text-white">عرض القهوة المجانية</div>
                    <div className="mt-1 text-xs text-[color:var(--muted-foreground)]">
                      اشترِ 5 واحصل على 1
                    </div>
                    <div className="mt-5 flex items-end justify-between">
                      <div>
                        <div className="text-3xl font-extrabold text-white">386</div>
                        <div className="text-[11px] text-[color:var(--muted-foreground)]">
                          استخدام
                        </div>
                      </div>
                      <span className="rounded-full bg-[color:var(--success)]/20 px-2.5 py-1 text-[11px] text-[color:var(--success)] ring-1 ring-[color:var(--success)]/40">
                        نشط
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-2 rounded-xl bg-black/30 ring-1 ring-white/5 overflow-hidden">
                    <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
                      <div className="text-sm font-semibold text-white">آخر العملاء</div>
                      <span className="text-xs text-[color:var(--muted-foreground)]">
                        5 من 1,248
                      </span>
                    </div>
                    <table className="w-full text-sm">
                      <thead className="text-[11px] uppercase tracking-wider text-[color:var(--muted-foreground)]">
                        <tr>
                          <th className="px-4 py-2 text-start font-medium">العميل</th>
                          <th className="px-4 py-2 text-start font-medium">النوع</th>
                          <th className="px-4 py-2 text-start font-medium">الحالة</th>
                          <th className="px-4 py-2 text-start font-medium">آخر زيارة</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((r, i) => (
                          <tr key={i} className="border-t border-white/5 hover:bg-white/[0.03]">
                            <td className="px-4 py-2.5 text-white">{r.name}</td>
                            <td className="px-4 py-2.5 text-[color:var(--muted-foreground)]">
                              {r.type}
                            </td>
                            <td className="px-4 py-2.5">
                              <span
                                className={
                                  "rounded-full px-2 py-0.5 text-[11px] ring-1 " +
                                  (r.status === "نشطة"
                                    ? "bg-[color:var(--success)]/15 text-[color:var(--success)] ring-[color:var(--success)]/30"
                                    : r.status === "مستخدمة"
                                      ? "bg-[color:var(--cyan-accent)]/15 text-[color:var(--cyan-accent)] ring-[color:var(--cyan-accent)]/30"
                                      : "bg-white/10 text-[color:var(--muted-foreground)] ring-white/15")
                                }
                              >
                                {r.status}
                              </span>
                            </td>
                            <td className="px-4 py-2.5 text-[color:var(--muted-foreground)]">
                              {r.last}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

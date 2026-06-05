import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

import type { AppUser } from "@/lib/auth.server";
import { BarChart3, LayoutDashboard, Megaphone, QrCode, Settings, Users } from "lucide-react";
import { UserButton } from "@clerk/tanstack-react-start";

import { WALAA_LOGO_URL } from "@/lib/brand";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/app", label: "نظرة عامة", icon: LayoutDashboard, end: true },
  { to: "/app/campaigns", label: "الحملات", icon: Megaphone },
  { to: "/app/customers", label: "العملاء", icon: Users },
  { to: "/app/scan", label: "مسح", icon: QrCode },
  { to: "/app/analytics", label: "التقارير", icon: BarChart3 },
  { to: "/app/settings", label: "الإعدادات", icon: Settings },
] as const;

export function AppShell({
  children,
  appUser,
}: {
  children: ReactNode;
  appUser?: AppUser;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-[color:var(--background)] text-white flex">
      <aside className="hidden md:flex w-64 flex-col border-e border-white/10 p-4 gap-2">
        <Link to="/" className="flex items-center gap-2 mb-6">
          <img src={WALAA_LOGO_URL} alt="" className="h-9 w-9" />
          <span className="font-bold">ولاء باس</span>
        </Link>
        {nav.map((item) => {
          const active = item.end ? pathname === item.to : pathname.startsWith(item.to);
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm transition",
                active ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/5",
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </aside>
      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between border-b border-white/10 px-4 md:px-8 py-4">
          <div className="md:hidden font-bold truncate max-w-[200px]">
            {appUser?.organizationName ?? "لوحة التحكم"}
          </div>
          <div className="ms-auto">
            <UserButton afterSignOutUrl="/" />
          </div>
        </header>
        <main className="flex-1 p-4 md:p-8 overflow-auto">{children}</main>
      </div>
    </div>
  );
}

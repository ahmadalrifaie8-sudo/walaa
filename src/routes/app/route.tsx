import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@clerk/tanstack-react-start";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

import { AppShell } from "@/components/app/AppShell";
import { getCurrentAppUser } from "@/lib/api/auth.functions";

export const Route = createFileRoute("/app")({
  component: AppLayout,
});

function AppLayout() {
  const { isLoaded, isSignedIn } = useAuth();
  const navigate = useNavigate();

  const { data: appUser, isLoading, isError } = useQuery({
    queryKey: ["app-user"],
    queryFn: () => getCurrentAppUser(),
    enabled: isLoaded && isSignedIn,
    retry: 1,
  });

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      void navigate({ to: "/login" });
    }
  }, [isLoaded, isSignedIn, navigate]);

  if (!isLoaded || (isSignedIn && isLoading)) {
    return (
      <div className="min-h-screen bg-[color:var(--background)] flex items-center justify-center text-white/60">
        جاري تحميل لوحة التحكم...
      </div>
    );
  }

  if (!isSignedIn) {
    return null;
  }

  if (isError || !appUser) {
    return (
      <div className="min-h-screen bg-[color:var(--background)] flex flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-white">تعذّر ربط حسابك بقاعدة البيانات.</p>
        <p className="text-sm text-white/50">
          تأكد من DATABASE_URL في .env ثم أعد تشغيل السيرفر.
        </p>
        <button
          type="button"
          className="rounded-xl bg-[color:var(--primary)] px-4 py-2 text-sm"
          onClick={() => void navigate({ to: "/login" })}
        >
          العودة لتسجيل الدخول
        </button>
      </div>
    );
  }

  return (
    <AppShell appUser={appUser}>
      <Outlet />
    </AppShell>
  );
}

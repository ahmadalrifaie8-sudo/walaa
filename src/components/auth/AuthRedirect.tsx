import { useAuth } from "@clerk/tanstack-react-start";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  redirectTo?: string;
};

/** يوجّه المستخدم المسجّل بعيداً عن صفحات تسجيل الدخول/التسجيل */
export function RedirectIfSignedIn({ children, redirectTo = "/app" }: Props) {
  const { isLoaded, isSignedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      void navigate({ to: redirectTo });
    }
  }, [isLoaded, isSignedIn, navigate, redirectTo]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[color:var(--background)] flex items-center justify-center text-white/60">
        جاري التحميل...
      </div>
    );
  }

  if (isSignedIn) {
    return null;
  }

  return children;
}

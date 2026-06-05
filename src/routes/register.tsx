import { createFileRoute, Link } from "@tanstack/react-router";
import { SignUp } from "@clerk/tanstack-react-start";

import { RedirectIfSignedIn } from "@/components/auth/AuthRedirect";

export const Route = createFileRoute("/register")({
  component: RegisterPage,
});

function RegisterPage() {
  return (
    <RedirectIfSignedIn>
      <div className="min-h-screen bg-[color:var(--background)] flex flex-col items-center justify-center px-4">
        <SignUp
          routing="path"
          path="/register"
          signInUrl="/login"
          fallbackRedirectUrl="/app"
          forceRedirectUrl="/app"
        />
        <p className="mt-6 text-sm text-white/60">
          <Link to="/" className="hover:text-white">
            العودة للرئيسية
          </Link>
        </p>
      </div>
    </RedirectIfSignedIn>
  );
}

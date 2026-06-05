import { createFileRoute } from "@tanstack/react-router";
import { AuthenticateWithRedirectCallback } from "@clerk/tanstack-react-start";

export const Route = createFileRoute("/register/sso-callback")({
  component: RegisterSSOCallbackPage,
});

function RegisterSSOCallbackPage() {
  return (
    <div className="min-h-screen bg-[color:var(--background)] flex items-center justify-center">
      <AuthenticateWithRedirectCallback />
    </div>
  );
}

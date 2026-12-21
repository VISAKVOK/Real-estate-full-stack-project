"use client";
import { api, csrf } from "@/lib/api";
import { toast } from "sonner";
export default function VerifyEmail() {
  return (
    <main className="page-container py-20">
      <div className="card mx-auto max-w-lg p-8 text-center">
        <h1 className="text-3xl font-extrabold">Verify your email</h1>
        <p className="mt-3 text-slate-500">
          Use the link sent to your email. If it expired, request another.
        </p>
        <button
          onClick={async () => {
            try {
              await csrf();
              await api.post("/auth/email/verification-notification");
              toast.success("Verification link sent");
            } catch {
              toast.error("Sign in before requesting a link");
            }
          }}
          className="btn-primary mt-6"
        >
          Resend verification email
        </button>
      </div>
    </main>
  );
}

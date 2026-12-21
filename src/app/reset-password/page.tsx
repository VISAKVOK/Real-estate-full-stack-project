"use client";
import { useSearchParams, useRouter } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import { api, csrf } from "@/lib/api";
import { toast } from "sonner";
export default function ResetPassword() {
  const params = useSearchParams();
  const router = useRouter();
  return (
    <AuthShell
      title="Choose a new password"
      text="Enter and confirm a secure new password."
    >
      <form
        className="space-y-4"
        onSubmit={async (event) => {
          event.preventDefault();
          try {
            await csrf();
            await api.post("/auth/reset-password", {
              ...Object.fromEntries(new FormData(event.currentTarget)),
              token: params.get("token"),
              email: params.get("email"),
            });
            toast.success("Password reset successfully");
            router.push("/login");
          } catch {
            toast.error("This reset link is invalid or expired");
          }
        }}
      >
        {[
          ["password", "New password"],
          ["password_confirmation", "Confirm password"],
        ].map(([name, label]) => (
          <label className="block" key={name}>
            <span className="text-sm font-semibold">{label}</span>
            <input
              required
              minLength={8}
              name={name}
              type="password"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"
            />
          </label>
        ))}
        <button className="btn-primary w-full">Reset password</button>
      </form>
    </AuthShell>
  );
}

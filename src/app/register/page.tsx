"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { api, csrf } from "@/lib/api";
import AuthShell from "@/components/auth/AuthShell";
import { toast } from "sonner";
export default function Register() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  return (
    <AuthShell
      title="Create your account"
      text="Save properties and keep your valuation history."
    >
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setLoading(true);
          try {
            await csrf();
            await api.post(
              "/auth/register",
              Object.fromEntries(new FormData(e.currentTarget)),
            );
            toast.success("Account created");
            router.push("/dashboard");
          } catch {
            toast.error("Please check your information");
          } finally {
            setLoading(false);
          }
        }}
        className="space-y-4"
      >
        {[
          ["name", "Full name", "text"],
          ["email", "Email address", "email"],
          ["phone", "Phone number", "tel"],
          ["password", "Password", "password"],
          ["password_confirmation", "Confirm password", "password"],
        ].map(([n, l, t]) => (
          <label className="block" key={n}>
            <span className="text-sm font-semibold">{l}</span>
            <input
              required={n !== "phone"}
              minLength={n.includes("password") ? 8 : undefined}
              name={n}
              type={t}
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"
            />
          </label>
        ))}
        <label className="flex gap-2 text-sm text-slate-600">
          <input required type="checkbox" />I agree to the Terms and Privacy
          Policy.
        </label>
        <button disabled={loading} className="btn-primary w-full">
          {loading && <Loader2 className="animate-spin" />}Create account
        </button>
        <p className="text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link className="font-bold text-secondary" href="/login">
            Sign in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}

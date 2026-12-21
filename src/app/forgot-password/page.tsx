"use client";
import { useState } from "react";
import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import { api, csrf } from "@/lib/api";
export default function Forgot() {
  const [sent, setSent] = useState(false);
  return (
    <AuthShell
      title="Reset your password"
      text="We will send reset instructions if the account exists."
    >
      {sent ? (
        <div className="rounded-xl bg-emerald-50 p-5 text-emerald-800">
          Check your email for reset instructions.
          <br />
          <Link href="/login" className="mt-4 inline-block font-bold">
            Return to sign in
          </Link>
        </div>
      ) : (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await csrf();
            await api.post(
              "/auth/forgot-password",
              Object.fromEntries(new FormData(e.currentTarget)),
            );
            setSent(true);
          }}
        >
          <label className="text-sm font-semibold">
            Email address
            <input
              required
              type="email"
              name="email"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"
            />
          </label>
          <button className="btn-primary mt-5 w-full">Send reset link</button>
        </form>
      )}
    </AuthShell>
  );
}

"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { api, csrf } from "@/lib/api";
import AuthShell from "@/components/auth/AuthShell";
import { toast } from "sonner";
export default function Login() {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  return (
    <AuthShell
      title="Welcome back"
      text="Sign in to continue to your EstateValue workspace."
    >
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setLoading(true);
          const data = Object.fromEntries(new FormData(e.currentTarget));
          try {
            await csrf();
            await api.post("/auth/login", data);
            toast.success("Signed in successfully");
            router.push("/dashboard");
            router.refresh();
          } catch {
            toast.error("Email or password is incorrect");
          } finally {
            setLoading(false);
          }
        }}
        className="space-y-5"
      >
        <Field name="email" label="Email address" type="email" />
        <label className="block">
          <span className="text-sm font-semibold">Password</span>
          <span className="relative mt-2 block">
            <input
              required
              name="password"
              type={show ? "text" : "password"}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-12"
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-4 top-3.5"
            >
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </span>
        </label>
        <div className="flex items-center justify-between text-sm">
          <label>
            <input type="checkbox" name="remember" value="1" /> Remember me
          </label>
          <Link
            className="font-semibold text-secondary"
            href="/forgot-password"
          >
            Forgot password?
          </Link>
        </div>
        <button disabled={loading} className="btn-primary w-full">
          {loading && <Loader2 className="animate-spin" />}Sign in
        </button>
        <p className="text-center text-sm text-slate-500">
          New to EstateValue?{" "}
          <Link className="font-bold text-secondary" href="/register">
            Create an account
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
function Field({
  name,
  label,
  type,
}: {
  name: string;
  label: string;
  type: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      <input
        required
        name={name}
        type={type}
        className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"
      />
    </label>
  );
}

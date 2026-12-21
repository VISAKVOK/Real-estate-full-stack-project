"use client";
import { api } from "@/lib/api";
import { toast } from "sonner";
export default function Settings() {
  return (
    <>
      <h1 className="text-3xl font-extrabold">Account settings</h1>
      <form
        className="card mt-6 max-w-2xl space-y-5 p-6"
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            await api.put(
              "/profile/password",
              Object.fromEntries(new FormData(e.currentTarget)),
            );
            toast.success("Password changed");
            e.currentTarget.reset();
          } catch {
            toast.error("Check your current password and confirmation");
          }
        }}
      >
        <h2 className="text-xl font-bold">Change password</h2>
        {[
          ["current_password", "Current password"],
          ["password", "New password"],
          ["password_confirmation", "Confirm new password"],
        ].map(([n, l]) => (
          <label className="block" key={n}>
            <span className="text-sm font-semibold">{l}</span>
            <input
              required
              minLength={n === "current_password" ? undefined : 8}
              name={n}
              type="password"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"
            />
          </label>
        ))}
        <button className="btn-primary">Update password</button>
      </form>
    </>
  );
}

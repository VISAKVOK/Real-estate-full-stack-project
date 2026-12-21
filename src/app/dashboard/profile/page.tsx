"use client";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { toast } from "sonner";
export default function Profile() {
  const { user } = useAuth();
  return (
    <>
      <h1 className="text-3xl font-extrabold">Profile</h1>
      <form
        className="card mt-6 max-w-2xl space-y-5 p-6"
        onSubmit={async (e) => {
          e.preventDefault();
          await api.patch(
            "/profile",
            Object.fromEntries(new FormData(e.currentTarget)),
          );
          toast.success("Profile updated");
        }}
      >
        <div className="grid size-20 place-items-center rounded-2xl bg-secondary-container text-3xl font-bold text-secondary">
          {user?.name?.[0] ?? "U"}
        </div>
        {[
          ["name", "Full name", user?.name],
          ["email", "Email address", user?.email],
          ["phone", "Phone number", user?.phone ?? ""],
        ].map(([n, l, val]) => (
          <label className="block" key={n}>
            <span className="text-sm font-semibold">{l}</span>
            <input
              name={n}
              type={n === "email" ? "email" : "text"}
              defaultValue={val}
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"
            />
          </label>
        ))}
        <button className="btn-primary">Save changes</button>
      </form>
    </>
  );
}

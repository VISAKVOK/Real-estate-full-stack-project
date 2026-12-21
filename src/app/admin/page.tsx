"use client";
import { useQuery } from "@tanstack/react-query";
import { api, type ApiResponse } from "@/lib/api";
import { Building2, Clock, Inbox, Sparkles, Users } from "lucide-react";
interface Stats {
  total_users: number;
  total_properties: number;
  pending_properties: number;
  published_properties: number;
  total_estimations: number;
  total_inquiries: number;
}
export default function Admin() {
  const q = useQuery({
    queryKey: ["admin"],
    queryFn: async () =>
      (await api.get<ApiResponse<Stats>>("/admin/dashboard")).data.data,
    retry: false,
  });
  if (q.isError)
    return (
      <main className="page-container py-20 text-center">
        <h1 className="text-3xl font-bold">Administrator access required</h1>
      </main>
    );
  return (
    <main className="page-container py-10">
      <p className="text-sm font-bold text-purple">ADMINISTRATION</p>
      <h1 className="mt-2 text-4xl font-extrabold">Platform overview</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(
          [
            [Users, "Users", q.data?.total_users],
            [Building2, "Properties", q.data?.total_properties],
            [Clock, "Pending review", q.data?.pending_properties],
            [Building2, "Published", q.data?.published_properties],
            [Sparkles, "Estimations", q.data?.total_estimations],
            [Inbox, "Inquiries", q.data?.total_inquiries],
          ] as const
        ).map(([Icon, l, v]) => (
          <div key={String(l)} className="card p-6">
            <Icon className="text-purple" />
            <strong className="mt-4 block text-3xl">{String(v ?? "—")}</strong>
            <span className="text-slate-500">{l}</span>
          </div>
        ))}
      </div>
    </main>
  );
}

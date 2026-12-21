"use client";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { api, type ApiResponse } from "@/lib/api";
import type { ApiProperty, Estimation } from "@/types/api";
import {
  BarChart3,
  Building2,
  Heart,
  Home,
  Plus,
  Sparkles,
} from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip } from "recharts";
interface Dashboard {
  statistics: {
    total_properties: number;
    active_listings: number;
    saved_properties: number;
    total_estimations: number;
  };
  recent_properties: ApiProperty[];
  recent_estimations: Estimation[];
  charts: {
    estimations_by_month: { month: string; total: number }[];
    properties_by_status: { status: string; total: number }[];
  };
}
export default function Dashboard() {
  const q = useQuery({
    queryKey: ["dashboard"],
    queryFn: async () =>
      (await api.get<ApiResponse<Dashboard>>("/dashboard")).data.data,
    retry: false,
  });
  if (q.isError) return <Blocked />;
  const d = q.data;
  return (
    <>
      <div>
        <p className="text-sm font-bold uppercase tracking-wider text-secondary">
          Your workspace
        </p>
        <h1 className="mt-1 text-3xl font-extrabold">Dashboard overview</h1>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {(
          [
            [
              Building2,
              "Properties",
              d?.statistics.total_properties,
              "bg-blue-100 text-secondary",
            ],
            [
              Heart,
              "Saved",
              d?.statistics.saved_properties,
              "bg-red-100 text-error",
            ],
            [
              Sparkles,
              "Estimations",
              d?.statistics.total_estimations,
              "bg-purple-100 text-purple",
            ],
            [
              Home,
              "Active listings",
              d?.statistics.active_listings,
              "bg-emerald-100 text-success",
            ],
          ] as const
        ).map(([Icon, l, v, c]) => (
          <div className="card p-5" key={String(l)}>
            <span className={`grid size-11 place-items-center rounded-xl ${c}`}>
              <Icon />
            </span>
            <strong className="mt-4 block text-3xl">{String(v ?? "—")}</strong>
            <span className="text-sm text-slate-500">{l}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="card p-6 xl:col-span-2">
          <h2 className="font-bold">Estimation activity</h2>
          <div className="mt-5 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={d?.charts.estimations_by_month ?? []}>
                <XAxis dataKey="month" />
                <Tooltip />
                <Bar dataKey="total" fill="#2563eb" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-6">
          <h2 className="font-bold">Quick actions</h2>
          <div className="mt-5 grid gap-3">
            <Link href="/dashboard/properties/create" className="btn-primary">
              <Plus />
              Add property
            </Link>
            <Link href="/estimate" className="btn-secondary">
              <BarChart3 />
              Estimate property
            </Link>
            <Link href="/properties" className="btn-secondary">
              <Building2 />
              Browse properties
            </Link>
          </div>
        </div>
      </div>
      <div className="mt-6 card p-6">
        <h2 className="font-bold">Recent estimations</h2>
        <div className="mt-4 divide-y">
          {d?.recent_estimations.map((e) => (
            <Link
              href={`/estimate/result/${e.id}`}
              key={e.id}
              className="flex justify-between py-4"
            >
              <span className="text-sm text-slate-500">
                {new Date(e.created_at).toLocaleDateString()}
              </span>
              <strong>${Number(e.estimated_price).toLocaleString()}</strong>
            </Link>
          ))}
          {!d?.recent_estimations.length && (
            <p className="py-8 text-center text-slate-500">No estimates yet.</p>
          )}
        </div>
      </div>
    </>
  );
}
function Blocked() {
  return (
    <div className="card p-10 text-center">
      <h1 className="text-2xl font-bold">Sign in to view your dashboard</h1>
      <p className="mt-2 text-slate-500">
        Your properties, saved listings, and estimates appear here.
      </p>
      <Link href="/login" className="btn-primary mt-5">
        Sign in
      </Link>
    </div>
  );
}

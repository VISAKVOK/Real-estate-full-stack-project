"use client";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { api, type ApiResponse } from "@/lib/api";
import type { Estimation } from "@/types/api";
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip } from "recharts";
import {
  AlertCircle,
  BarChart3,
  Calendar,
  Download,
  Printer,
  RotateCcw,
} from "lucide-react";
export default function ResultPage() {
  const { id } = useParams<{ id: string }>();
  const q = useQuery({
    queryKey: ["estimation", id],
    queryFn: async () => {
      const token = sessionStorage.getItem(`estimate:${id}`);
      return (
        await api.get<ApiResponse<Estimation>>(`/estimations/${id}`, {
          headers: token ? { "X-Guest-Token": token } : {},
        })
      ).data.data;
    },
  });
  if (q.isLoading)
    return (
      <div className="page-container py-20">
        <div className="h-96 animate-pulse rounded-3xl bg-slate-200" />
      </div>
    );
  const e = q.data;
  if (!e)
    return (
      <div className="page-container py-20 text-center">
        <h1 className="text-2xl font-bold">
          This report is private or unavailable.
        </h1>
        <Link href="/estimate" className="btn-primary mt-5">
          Create an estimate
        </Link>
      </div>
    );
  const estimated = Number(e.estimated_price),
    min = Number(e.minimum_price),
    max = Number(e.maximum_price);
  const chart = [
    { name: "Low", value: min },
    { name: "Estimate", value: estimated },
    { name: "High", value: max },
  ];
  return (
    <main className="page-container py-10">
      <div className="rounded-[2rem] bg-gradient-to-br from-primary to-[#174e86] p-8 text-white sm:p-12">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-200">
          Property valuation report
        </p>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm text-slate-300">Estimated property value</p>
            <h1 className="mt-1 text-5xl font-extrabold">
              ${estimated.toLocaleString()}
            </h1>
            <p className="mt-3 text-blue-200">
              Range: ${min.toLocaleString()} – ${max.toLocaleString()}
            </p>
          </div>
          <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold capitalize">
            {e.data_availability} data availability
          </span>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(
          [
            [
              BarChart3,
              "Price per m²",
              `$${Number(e.price_per_sqm).toLocaleString()}`,
            ],
            [AreaChartIcon, "Comparables", e.comparable_count],
            [
              Calendar,
              "Estimated",
              new Date(e.created_at).toLocaleDateString(),
            ],
            [AlertCircle, "Method", e.method],
          ] as const
        ).map(([Icon, l, v]) => (
          <div className="card p-5" key={String(l)}>
            <Icon className="text-secondary" />
            <p className="mt-3 text-xs font-bold uppercase text-slate-400">
              {l}
            </p>
            <strong className="mt-1 block text-lg">{String(v)}</strong>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <section className="card p-6">
          <h2 className="text-xl font-bold">Estimated price range</h2>
          <div className="mt-5 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chart}>
                <defs>
                  <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" />
                <Tooltip formatter={(v) => `$${Number(v).toLocaleString()}`} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#2563eb"
                  strokeWidth={3}
                  fill="url(#fill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <h2 className="mt-8 text-xl font-bold">Applied adjustments</h2>
          <div className="mt-4 divide-y">
            {e.calculation_snapshot.applied_adjustments?.map((a) => (
              <div key={a.label} className="flex justify-between py-3">
                <span>{a.label}</span>
                <strong>
                  {(a.factor - 1) * 100 >= 0 ? "+" : ""}
                  {((a.factor - 1) * 100).toFixed(1)}%
                </strong>
              </div>
            )) ?? (
              <p className="text-slate-500">
                No additional adjustments were applied.
              </p>
            )}
          </div>
        </section>
        <aside className="space-y-5">
          <div className="card p-6">
            <h2 className="font-bold">Report actions</h2>
            <div className="mt-4 grid gap-3">
              <button onClick={() => window.print()} className="btn-secondary">
                <Printer size={17} />
                Print report
              </button>
              <button onClick={() => window.print()} className="btn-secondary">
                <Download size={17} />
                Download as PDF
              </button>
              <Link href="/estimate" className="btn-primary">
                <RotateCcw size={17} />
                Estimate again
              </Link>
              <Link href="/estimation-history" className="btn-secondary">
                View history
              </Link>
            </div>
          </div>
          <div className="rounded-2xl bg-amber-50 p-5 text-sm leading-6 text-amber-900">
            <strong>Valuation disclaimer</strong>
            <p className="mt-2">{e.disclaimer}</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
function AreaChartIcon() {
  return <BarChart3 />;
}

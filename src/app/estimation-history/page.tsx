"use client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { api, type ApiResponse, type PaginatedResponse } from "@/lib/api";
import type { Estimation } from "@/types/api";
import { BarChart3, Calendar, DollarSign, Eye, Trash2 } from "lucide-react";
export default function History() {
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["estimations"],
    queryFn: async () =>
      (await api.get<PaginatedResponse<Estimation>>("/estimations")).data,
    retry: false,
  });
  const stats = useQuery({
    queryKey: ["estimation-stats"],
    queryFn: async () =>
      (
        await api.get<
          ApiResponse<{
            total: number;
            average: number;
            highest: number;
            recent: Estimation | null;
          }>
        >("/estimations/statistics")
      ).data.data,
    retry: false,
  });
  if (q.isError)
    return (
      <main className="page-container py-20 text-center">
        <h1 className="text-3xl font-bold">
          Sign in to view estimation history
        </h1>
        <Link href="/login" className="btn-primary mt-6">
          Sign in
        </Link>
      </main>
    );
  return (
    <main className="page-container py-10">
      <p className="text-sm font-bold uppercase tracking-wider text-secondary">
        Saved reports
      </p>
      <h1 className="mt-2 text-4xl font-extrabold">Estimation history</h1>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(
          [
            [BarChart3, "Total", stats.data?.total],
            [
              DollarSign,
              "Average",
              `$${Number(stats.data?.average ?? 0).toLocaleString()}`,
            ],
            [
              DollarSign,
              "Highest",
              `$${Number(stats.data?.highest ?? 0).toLocaleString()}`,
            ],
            [
              Calendar,
              "Most recent",
              stats.data?.recent
                ? new Date(stats.data.recent.created_at).toLocaleDateString()
                : "—",
            ],
          ] as const
        ).map(([Icon, l, v]) => (
          <div className="card p-5" key={String(l)}>
            <Icon className="text-secondary" />
            <strong className="mt-3 block text-2xl">{String(v ?? "—")}</strong>
            <span className="text-sm text-slate-500">{l}</span>
          </div>
        ))}
      </div>
      <div className="card mt-7 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {[
                "Date",
                "Area",
                "Estimated price",
                "Price / m²",
                "Data",
                "Actions",
              ].map((h) => (
                <th className="px-5 py-4" key={h}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {q.data?.data.map((e) => (
              <tr key={e.id}>
                <td className="px-5 py-4">
                  {new Date(e.created_at).toLocaleDateString()}
                </td>
                <td className="px-5 py-4">
                  {String(
                    e.input_snapshot.building_area ??
                      e.input_snapshot.land_area ??
                      "—",
                  )}{" "}
                  m²
                </td>
                <td className="px-5 py-4 font-bold">
                  ${Number(e.estimated_price).toLocaleString()}
                </td>
                <td className="px-5 py-4">
                  ${Number(e.price_per_sqm).toLocaleString()}
                </td>
                <td className="px-5 py-4 capitalize">{e.data_availability}</td>
                <td className="px-5 py-4">
                  <div className="flex gap-2">
                    <Link
                      href={`/estimate/result/${e.id}`}
                      className="rounded-lg bg-blue-50 p-2 text-secondary"
                    >
                      <Eye size={17} />
                    </Link>
                    <button
                      onClick={async () => {
                        if (confirm("Delete this estimation?")) {
                          await api.delete(`/estimations/${e.id}`);
                          qc.invalidateQueries({ queryKey: ["estimations"] });
                        }
                      }}
                      className="rounded-lg bg-red-50 p-2 text-error"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!q.data?.data.length && (
          <p className="p-10 text-center text-slate-500">
            No saved estimates yet.
          </p>
        )}
      </div>
    </main>
  );
}

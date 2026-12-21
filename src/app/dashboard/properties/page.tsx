"use client";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { api, type PaginatedResponse } from "@/lib/api";
import type { ApiProperty } from "@/types/api";
import { Plus } from "lucide-react";
export default function MyProperties() {
  const q = useQuery({
    queryKey: ["my-properties"],
    queryFn: async () =>
      (await api.get<PaginatedResponse<ApiProperty>>("/my-properties")).data,
  });
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-secondary">YOUR LISTINGS</p>
          <h1 className="text-3xl font-extrabold">My properties</h1>
        </div>
        <Link href="/dashboard/properties/create" className="btn-primary">
          <Plus />
          Add property
        </Link>
      </div>
      <div className="card mt-6 overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {["Property", "Price", "Status", "Views", "Actions"].map((x) => (
                <th key={x} className="px-5 py-4">
                  {x}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {q.data?.data.map((p) => (
              <tr key={p.id}>
                <td className="px-5 py-4 font-bold">{p.title}</td>
                <td className="px-5 py-4">${p.price.toLocaleString()}</td>
                <td className="px-5 py-4 capitalize">{p.status}</td>
                <td className="px-5 py-4">{p.views_count}</td>
                <td className="px-5 py-4">
                  <Link
                    href={`/properties/${p.id}`}
                    className="font-bold text-secondary"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!q.isLoading && !q.data?.data.length && (
          <p className="p-10 text-center text-slate-500">
            You have not added a property.
          </p>
        )}
      </div>
    </>
  );
}

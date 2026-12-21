"use client";
import { useQuery } from "@tanstack/react-query";
import { api, type PaginatedResponse } from "@/lib/api";
import type { ApiProperty } from "@/types/api";
import CardProperties from "@/components/home/card/CardProperties";
import { toExploreProperty } from "@/lib/property-adapter";
export default function Favorites() {
  const q = useQuery({
    queryKey: ["favorites"],
    queryFn: async () =>
      (await api.get<PaginatedResponse<ApiProperty>>("/favorites")).data,
  });
  return (
    <>
      <h1 className="text-3xl font-extrabold">Saved properties</h1>
      <p className="mt-2 text-slate-500">Listings you want to revisit.</p>
      <div className="mt-7 grid gap-6 md:grid-cols-2">
        {q.data?.data.map((p) => (
          <CardProperties
            key={p.id}
            property={toExploreProperty(p)}
            className="w-full"
          />
        ))}
      </div>
      {!q.isLoading && !q.data?.data.length && (
        <div className="card mt-7 p-10 text-center text-slate-500">
          No saved properties yet.
        </div>
      )}
    </>
  );
}

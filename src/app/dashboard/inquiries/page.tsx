"use client";
import { useQuery } from "@tanstack/react-query";
import { api, type PaginatedResponse } from "@/lib/api";
interface Inquiry {
  id: number;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
  property?: { title: string };
}
export default function Inquiries() {
  const q = useQuery({
    queryKey: ["inquiries"],
    queryFn: async () =>
      (await api.get<PaginatedResponse<Inquiry>>("/inquiries")).data,
  });
  return (
    <>
      <h1 className="text-3xl font-extrabold">Property inquiries</h1>
      <div className="mt-6 space-y-4">
        {q.data?.data.map((i) => (
          <article key={i.id} className="card p-5">
            <div className="flex justify-between">
              <strong>{i.name}</strong>
              <span className="text-xs text-slate-400">
                {new Date(i.created_at).toLocaleDateString()}
              </span>
            </div>
            <p className="mt-1 text-sm text-secondary">{i.email}</p>
            <p className="mt-3 text-slate-600">{i.message}</p>
          </article>
        ))}
      </div>
      {!q.isLoading && !q.data?.data.length && (
        <div className="card mt-6 p-10 text-center text-slate-500">
          No inquiries yet.
        </div>
      )}
    </>
  );
}

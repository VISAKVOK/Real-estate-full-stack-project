"use client";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { api, type ApiResponse } from "@/lib/api";
import type { ApiProperty } from "@/types/api";
import {
  Bath,
  BedDouble,
  Building2,
  Car,
  Check,
  Heart,
  MapPin,
  Maximize2,
  Share2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
export default function PropertyDetails() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [image, setImage] = useState(0);
  const [saved, setSaved] = useState(false);
  const { isAuthenticated } = useAuth();
  const q = useQuery({
    queryKey: ["property", id],
    queryFn: async () =>
      (await api.get<ApiResponse<ApiProperty>>(`/properties/${id}`)).data.data,
  });
  const p = q.data;
  if (q.isLoading)
    return (
      <div className="page-container py-16">
        <div className="h-[34rem] animate-pulse rounded-3xl bg-slate-200" />
      </div>
    );
  if (!p)
    return (
      <div className="page-container py-20 text-center">
        <h1 className="text-2xl font-bold">Property not found</h1>
        <Link href="/properties" className="btn-primary mt-6">
          Back to properties
        </Link>
      </div>
    );
  const images = p.images?.length
    ? p.images
    : [{ id: 0, url: p.cover_image, is_cover: true }];
  return (
    <main className="page-container py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-secondary">
            {p.property_type.name} · For {p.listing_purpose}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            {p.title}
          </h1>
          <p className="mt-2 flex items-center gap-2 text-slate-500">
            <MapPin size={17} />
            {p.location}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() =>
              navigator.share?.({ title: p.title, url: location.href })
            }
            className="btn-secondary"
          >
            <Share2 size={18} />
            Share
          </button>
          <button
            onClick={async () => {
              if (!isAuthenticated) return router.push("/login");
              try {
                if (saved) await api.delete(`/favorites/${p.id}`);
                else await api.post(`/favorites/${p.id}`);
                setSaved(!saved);
                toast.success(
                  saved ? "Removed from saved properties" : "Property saved",
                );
              } catch {
                toast.error("Could not update saved properties");
              }
            }}
            className="btn-secondary"
          >
            <Heart size={18} />
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-4">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-slate-100 lg:col-span-3">
          <Image
            src={images[image].url}
            alt={p.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
          {images.slice(0, 3).map((img, i) => (
            <button
              key={img.id}
              onClick={() => setImage(i)}
              className="relative min-h-24 overflow-hidden rounded-xl"
            >
              <Image
                src={img.url}
                alt="Property thumbnail"
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <section className="card p-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">Listed price</p>
                <strong className="text-4xl text-primary">
                  ${p.price.toLocaleString()}
                </strong>
              </div>
              <p className="rounded-full bg-secondary-container px-4 py-2 font-bold text-secondary">
                ${Math.round(p.price / p.area_sqm).toLocaleString()} / m²
              </p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 border-t pt-6 sm:grid-cols-4">
              {(
                [
                  [BedDouble, p.bedrooms, "Bedrooms"],
                  [Bath, p.bathrooms, "Bathrooms"],
                  [Maximize2, p.area_sqm, "Area m²"],
                  [Car, p.parking_spaces, "Parking"],
                ] as const
              ).map(([Icon, v, l]) => (
                <div key={String(l)}>
                  <Icon className="text-secondary" />
                  <strong className="mt-2 block text-xl">{String(v)}</strong>
                  <span className="text-sm text-slate-500">{l}</span>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-2xl font-bold">About this property</h2>
            <p className="mt-4 leading-7 text-slate-600">{p.description}</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Amenities</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {p.amenities?.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center gap-2 rounded-xl bg-white p-3"
                >
                  <Check className="text-success" size={17} />
                  {a.name}
                </div>
              ))}
            </div>
          </section>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <form
            className="card p-6"
            onSubmit={async (e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              try {
                await api.post(
                  `/properties/${p.id}/inquiries`,
                  Object.fromEntries(f),
                );
                toast.success("Inquiry sent");
                e.currentTarget.reset();
              } catch {
                toast.error("Could not send inquiry");
              }
            }}
          >
            <Building2 className="text-secondary" />
            <h2 className="mt-3 text-xl font-bold">Contact the owner</h2>
            <p className="mt-2 text-sm text-slate-500">
              Ask a question or request a viewing.
            </p>
            {[
              ["name", "Your name", "text"],
              ["email", "Email address", "email"],
              ["phone", "Phone number", "tel"],
            ].map(([n, ph, t]) => (
              <input
                required={n !== "phone"}
                key={n}
                name={n}
                type={t}
                placeholder={ph}
                className="mt-4 w-full rounded-xl border border-slate-200 px-4 py-3"
              />
            ))}
            <textarea
              required
              name="message"
              placeholder="I would like to know more…"
              rows={4}
              className="mt-4 w-full rounded-xl border border-slate-200 px-4 py-3"
            />
            <button className="btn-primary mt-4 w-full">Send inquiry</button>
            <Link href="/estimate" className="btn-secondary mt-3 w-full">
              Estimate a similar property
            </Link>
          </form>
        </aside>
      </div>
    </main>
  );
}

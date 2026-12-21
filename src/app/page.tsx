"use client";
import Link from "next/link";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { api, type ApiResponse } from "@/lib/api";
import type { ApiProperty, Lookup } from "@/types/api";
import { toExploreProperty } from "@/lib/property-adapter";
import CardProperties from "@/components/home/card/CardProperties";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  CircleDollarSign,
  Home,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

interface HomeData {
  statistics: {
    total_properties: number;
    total_estimations: number;
    registered_users: number;
    available_locations: number;
  };
  featured_properties: ApiProperty[];
  popular_locations: (Lookup & { properties_count: number })[];
}
const propertyTypes = [
  "House",
  "Villa",
  "Apartment",
  "Condominium",
  "Land",
  "Commercial Property",
  "Office",
  "Townhouse",
];
export default function HomePage() {
  const query = useQuery({
    queryKey: ["home"],
    queryFn: async () =>
      (await api.get<ApiResponse<HomeData>>("/home")).data.data,
  });
  const data = query.data;
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07172d] via-primary to-[#153f72] text-white">
        <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:28px_28px]" />
        <div className="page-container relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-sm text-blue-100">
              <Sparkles size={16} className="text-accent" />
              Transparent real estate valuation
            </span>
            <h1 className="mt-6 max-w-2xl text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl">
              Discover the true <span className="text-accent">value</span> of
              your property
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Explore Cambodian listings and calculate a transparent price range
              using comparable properties, location data, and documented
              adjustment factors.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/estimate"
                className="btn-primary !bg-accent !text-primary hover:!bg-yellow-300"
              >
                Estimate my property
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/properties"
                className="btn-secondary !border-white/20 !bg-white/10 !text-white"
              >
                Explore properties
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85"
                alt="Modern luxury property"
                fill
                priority
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-white/20 bg-white/95 p-5 text-primary shadow-2xl sm:left-10 sm:right-auto sm:w-80">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Sample valuation
              </span>
              <div className="mt-2 flex items-end justify-between">
                <strong className="text-3xl">$428,000</strong>
                <span className="text-sm text-success">$1,784/m²</span>
              </div>
              <p className="mt-2 flex items-center gap-1 text-sm text-slate-500">
                <MapPin size={14} />
                Phnom Penh · sample data
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="page-container relative -mt-1 py-8">
        <form
          action="/properties"
          className="card grid gap-4 p-5 md:grid-cols-6"
        >
          <label className="md:col-span-2">
            <span className="text-xs font-bold text-slate-500">LOCATION</span>
            <input
              name="search"
              placeholder="City, district, or street"
              className="mt-2 w-full rounded-xl bg-surface-low px-4 py-3"
            />
          </label>
          <label>
            <span className="text-xs font-bold text-slate-500">PURPOSE</span>
            <select
              name="listing_purpose"
              className="mt-2 w-full rounded-xl bg-surface-low px-4 py-3"
            >
              <option value="sale">Buy</option>
              <option value="rent">Rent</option>
            </select>
          </label>
          <label>
            <span className="text-xs font-bold text-slate-500">
              PROPERTY TYPE
            </span>
            <select
              name="property_type"
              className="mt-2 w-full rounded-xl bg-surface-low px-4 py-3"
            >
              <option value="">All types</option>
              {propertyTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="text-xs font-bold text-slate-500">
              MAXIMUM PRICE
            </span>
            <input
              name="max_price"
              type="number"
              placeholder="No maximum"
              className="mt-2 w-full rounded-xl bg-surface-low px-4 py-3"
            />
          </label>
          <button className="btn-primary mt-5 h-12">
            <Search size={18} />
            Search
          </button>
        </form>
      </section>
      <section className="page-container py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(
            [
              [Building2, "Properties", data?.statistics.total_properties],
              [BarChart3, "Estimations", data?.statistics.total_estimations],
              [Users, "Registered users", data?.statistics.registered_users],
              [MapPin, "Locations", data?.statistics.available_locations],
            ] as const
          ).map(([Icon, label, value], i) => (
            <div
              className="card flex items-center gap-4 p-5"
              key={String(label)}
            >
              <span
                className={`grid size-12 place-items-center rounded-xl ${["bg-blue-100 text-secondary", "bg-amber-100 text-orange", "bg-emerald-100 text-success", "bg-purple-100 text-purple"][i]}`}
              >
                <Icon />
              </span>
              <div>
                <strong className="text-2xl">
                  {query.isLoading ? "—" : Number(value ?? 0).toLocaleString()}
                </strong>
                <p className="text-sm text-slate-500">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="page-container py-14">
        <SectionTitle
          eyebrow="Curated market"
          title="Featured properties"
          text="Explore demonstration listings sourced from the live EstateValue API."
        />
        <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {query.isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-96 animate-pulse rounded-2xl bg-slate-200"
                />
              ))
            : data?.featured_properties.map((p) => (
                <CardProperties
                  key={p.id}
                  property={toExploreProperty(p)}
                  className="w-full"
                />
              ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/properties" className="btn-secondary">
            View all properties
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="page-container">
          <SectionTitle
            eyebrow="Find your space"
            title="Browse by property type"
            text="Jump directly to the category that fits your plans."
          />
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {propertyTypes.map((t) => (
              <Link
                href={`/properties?property_type=${encodeURIComponent(t)}`}
                key={t}
                className="group rounded-2xl border border-slate-200 p-5 hover:border-blue-300 hover:shadow-lg"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-secondary-container text-secondary">
                  <Home />
                </span>
                <h3 className="mt-4 font-bold group-hover:text-secondary">
                  {t}
                </h3>
                <p className="mt-1 text-sm text-slate-500">Explore listings</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="page-container py-16">
        <SectionTitle
          eyebrow="Simple and transparent"
          title="How valuation works"
          text="A clear three-step process with the calculation details included."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {(
            [
              ["01", CircleDollarSign, "Enter property information"],
              ["02", Search, "Analyze comparable properties"],
              ["03", CheckCircle2, "Receive a price range"],
            ] as const
          ).map(([n, Icon, t]) => (
            <div key={String(n)} className="card relative p-7">
              <span className="absolute right-5 top-4 text-4xl font-extrabold text-slate-100">
                {n}
              </span>
              <Icon className="text-secondary" size={34} />
              <h3 className="mt-5 text-lg font-bold">{String(t)}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Rules, inputs, and adjustment factors are shown in your report.
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="page-container py-14">
        <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-secondary to-purple p-8 text-white md:p-12">
          <div className="grid items-center gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <ShieldCheck size={36} className="text-yellow-300" />
              <h2 className="mt-4 text-3xl font-extrabold">
                Make your next property decision with clearer data.
              </h2>
              <p className="mt-3 text-blue-100">
                Get a transparent demonstration estimate in a few guided steps.
              </p>
            </div>
            <Link
              href="/estimate"
              className="btn-secondary md:justify-self-end"
            >
              Start an estimate
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
function SectionTitle({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-bold uppercase tracking-widest text-secondary">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-slate-500">{text}</p>
    </div>
  );
}

"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQuery } from "@tanstack/react-query";
import { api, type ApiResponse } from "@/lib/api";
import type { Lookup, Estimation } from "@/types/api";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Loader2,
  MapPin,
  Ruler,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

const schema = z.object({
  property_type_id: z.coerce.number().min(1),
  province_id: z.coerce.number().min(1),
  district_id: z.coerce.number().optional(),
  listing_purpose: z.enum(["sale", "rent"]),
  land_area: z.coerce.number().min(0).optional(),
  building_area: z.coerce.number().min(0).optional(),
  bedrooms: z.coerce.number().min(0),
  bathrooms: z.coerce.number().min(0),
  floors: z.coerce.number().min(0),
  parking_spaces: z.coerce.number().min(0),
  year_built: z.coerce.number().optional(),
  condition: z.enum([
    "brand_new",
    "excellent",
    "good",
    "fair",
    "needs_renovation",
  ]),
  furnishing: z.enum(["unfurnished", "semi_furnished", "fully_furnished"]),
  road_width: z.coerce.number().min(0).optional(),
  amenity_ids: z.array(z.number()),
});
type Values = z.infer<typeof schema>;
const steps = [
  [Building2, "Property type"],
  [MapPin, "Location"],
  [Ruler, "Details"],
  [Sparkles, "Amenities"],
  [Check, "Review"],
] as const;
export default function EstimatePage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const types = useQuery({
    queryKey: ["property-types"],
    queryFn: async () =>
      (await api.get<ApiResponse<Lookup[]>>("/property-types")).data.data,
  });
  const provinces = useQuery({
    queryKey: ["provinces"],
    queryFn: async () =>
      (await api.get<ApiResponse<Lookup[]>>("/provinces")).data.data,
  });
  const amenities = useQuery({
    queryKey: ["amenities"],
    queryFn: async () =>
      (await api.get<ApiResponse<Lookup[]>>("/amenities")).data.data,
  });
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<Values>({
    resolver: zodResolver(schema) as Resolver<Values>,
    defaultValues: {
      property_type_id: 0,
      province_id: 0,
      listing_purpose: "sale",
      land_area: 0,
      building_area: 0,
      bedrooms: 0,
      bathrooms: 0,
      floors: 1,
      parking_spaces: 0,
      condition: "good",
      furnishing: "unfurnished",
      amenity_ids: [],
    },
  });
  const v = useWatch({ control });
  const selectedAmenities = v.amenity_ids ?? [];
  const selectedType = types.data?.find(
    (t) => t.id === Number(v.property_type_id),
  );
  async function submit(values: Values) {
    try {
      const res = (
        await api.post<
          ApiResponse<{ estimation: Estimation; guest_token: string | null }>
        >("/estimations", values)
      ).data.data;
      if (res.guest_token)
        sessionStorage.setItem(
          `estimate:${res.estimation.id}`,
          res.guest_token,
        );
      router.push(`/estimate/result/${res.estimation.id}`);
    } catch {
      toast.error("Please review the form and try again");
    }
  }
  return (
    <main className="page-container py-10">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-secondary">
            Transparent valuation
          </p>
          <h1 className="mt-2 text-4xl font-extrabold">
            Estimate your property
          </h1>
          <p className="mt-3 text-slate-500">
            Complete five guided steps. You will see the method and adjustments
            in the report.
          </p>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px]">
          <form onSubmit={handleSubmit(submit)} className="card p-6 sm:p-8">
            <div className="mb-8 flex justify-between">
              {steps.map(([Icon, label], i) => (
                <div key={label} className="flex flex-1 flex-col items-center">
                  <span
                    className={`grid size-10 place-items-center rounded-full ${i <= step ? "bg-secondary text-white" : "bg-slate-100 text-slate-400"}`}
                  >
                    {i < step ? <Check size={18} /> : <Icon size={18} />}
                  </span>
                  <span className="mt-2 hidden text-xs font-semibold sm:block">
                    {label}
                  </span>
                </div>
              ))}
            </div>
            {step === 0 && (
              <div>
                <StepTitle
                  title="Choose the property type"
                  text="Different property types use different valuation areas."
                />
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {types.data?.map((t) => (
                    <button
                      type="button"
                      onClick={() => setValue("property_type_id", t.id)}
                      key={t.id}
                      className={`rounded-xl border p-4 text-left ${Number(v.property_type_id) === t.id ? "border-secondary bg-blue-50" : "border-slate-200"}`}
                    >
                      <Building2 className="text-secondary" />
                      <strong className="mt-3 block">{t.name}</strong>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {step === 1 && (
              <div>
                <StepTitle
                  title="Where is it located?"
                  text="Location is one of the strongest pricing factors."
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Province or city">
                    <select {...register("province_id")} className="input">
                      <option value="0">Select a location</option>
                      {provinces.data?.map((p) => (
                        <option value={p.id} key={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Listing purpose">
                    <select {...register("listing_purpose")} className="input">
                      <option value="sale">Sale</option>
                      <option value="rent">Rent</option>
                    </select>
                  </Field>
                </div>
              </div>
            )}
            {step === 2 && (
              <div>
                <StepTitle
                  title="Property details"
                  text="Use accurate areas for a more useful estimate."
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["land_area", "Land area (m²)"],
                    ["building_area", "Building area (m²)"],
                    ["bedrooms", "Bedrooms"],
                    ["bathrooms", "Bathrooms"],
                    ["floors", "Floors"],
                    ["parking_spaces", "Parking spaces"],
                    ["year_built", "Year built"],
                    ["road_width", "Road width (m)"],
                  ].map(([n, l]) => (
                    <Field key={n} label={l}>
                      <input
                        type="number"
                        min="0"
                        {...register(n as keyof Values)}
                        className="input"
                      />
                    </Field>
                  ))}
                  <Field label="Condition">
                    <select {...register("condition")} className="input">
                      <option value="brand_new">Brand new</option>
                      <option value="excellent">Excellent</option>
                      <option value="good">Good</option>
                      <option value="fair">Fair</option>
                      <option value="needs_renovation">Needs renovation</option>
                    </select>
                  </Field>
                  <Field label="Furnishing">
                    <select {...register("furnishing")} className="input">
                      <option value="unfurnished">Unfurnished</option>
                      <option value="semi_furnished">Semi furnished</option>
                      <option value="fully_furnished">Fully furnished</option>
                    </select>
                  </Field>
                </div>
              </div>
            )}
            {step === 3 && (
              <div>
                <StepTitle
                  title="Additional amenities"
                  text="Select only the features the property includes."
                />
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {amenities.data?.map((a) => {
                    const selected = selectedAmenities.includes(a.id);
                    return (
                      <button
                        type="button"
                        key={a.id}
                        onClick={() =>
                          setValue(
                            "amenity_ids",
                            selected
                              ? selectedAmenities.filter((x) => x !== a.id)
                              : [...selectedAmenities, a.id],
                          )
                        }
                        className={`rounded-xl border p-4 text-left text-sm font-semibold ${selected ? "border-secondary bg-blue-50 text-secondary" : "border-slate-200"}`}
                      >
                        {selected && <Check size={16} className="mb-2" />}
                        {a.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            {step === 4 && (
              <div>
                <StepTitle
                  title="Review and calculate"
                  text="Confirm your information before creating the report."
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    ["Property type", selectedType?.name],
                    [
                      "Location",
                      provinces.data?.find(
                        (p) => p.id === Number(v.province_id),
                      )?.name,
                    ],
                    ["Land area", `${v.land_area ?? 0} m²`],
                    ["Building area", `${v.building_area ?? 0} m²`],
                    ["Condition", (v.condition ?? "good").replaceAll("_", " ")],
                    ["Amenities", selectedAmenities.length],
                  ].map(([l, val]) => (
                    <div className="rounded-xl bg-slate-50 p-4" key={String(l)}>
                      <span className="text-xs font-bold uppercase text-slate-400">
                        {l}
                      </span>
                      <strong className="mt-1 block capitalize">
                        {val || "Not provided"}
                      </strong>
                    </div>
                  ))}
                </div>
                {Object.keys(errors).length > 0 && (
                  <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-error">
                    Some required information is missing. Return to the earlier
                    steps and review your entries.
                  </p>
                )}
              </div>
            )}
            <div className="mt-8 flex justify-between border-t pt-6">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => s - 1)}
                className="btn-secondary disabled:opacity-40"
              >
                <ArrowLeft size={17} />
                Previous
              </button>
              {step < 4 ? (
                <button
                  type="button"
                  disabled={
                    (step === 0 && !v.property_type_id) ||
                    (step === 1 && !v.province_id)
                  }
                  onClick={() => setStep((s) => s + 1)}
                  className="btn-primary disabled:opacity-40"
                >
                  Next
                  <ArrowRight size={17} />
                </button>
              ) : (
                <button disabled={isSubmitting} className="btn-primary">
                  {isSubmitting ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <Sparkles />
                  )}
                  Calculate estimate
                </button>
              )}
            </div>
          </form>
          <aside className="space-y-5">
            <div className="card p-6">
              <h2 className="font-bold">Live summary</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <Row l="Property" v={selectedType?.name ?? "Not selected"} />
                <Row
                  l="Location"
                  v={
                    provinces.data?.find((p) => p.id === Number(v.province_id))
                      ?.name ?? "Not selected"
                  }
                />
                <Row l="Area" v={`${v.building_area || v.land_area || 0} m²`} />
                <Row l="Progress" v={`${step + 1} of 5`} />
              </dl>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full bg-secondary transition-all"
                  style={{ width: `${(step + 1) * 20}%` }}
                />
              </div>
            </div>
            <div className="rounded-2xl bg-primary p-6 text-white">
              <h3 className="font-bold">Helpful tip</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Use measured areas and the closest condition. The result is
                informational and not a professional appraisal.
              </p>
            </div>
          </aside>
        </div>
      </div>
      <style jsx>{`
        .input {
          width: 100%;
          border: 1px solid #e2e8f0;
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          background: white;
        }
      `}</style>
    </main>
  );
}
function StepTitle({ title, text }: { title: string; text: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="mt-2 text-sm text-slate-500">{text}</p>
    </div>
  );
}
function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label>
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      {children}
    </label>
  );
}
function Row({ l, v }: { l: string; v: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-slate-500">{l}</dt>
      <dd className="text-right font-semibold">{v}</dd>
    </div>
  );
}

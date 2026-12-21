"use client";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { api, type ApiResponse } from "@/lib/api";
import type { Lookup } from "@/types/api";
import { toast } from "sonner";
export default function CreateProperty() {
  const router = useRouter();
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
  return (
    <>
      <h1 className="text-3xl font-extrabold">Add a property</h1>
      <p className="mt-2 text-slate-500">
        Create a draft listing. You can add images after saving.
      </p>
      <form
        className="card mt-6 grid gap-5 p-6 sm:grid-cols-2"
        onSubmit={async (e) => {
          e.preventDefault();
          const raw = Object.fromEntries(new FormData(e.currentTarget));
          const data = {
            ...raw,
            bedrooms: Number(raw.bedrooms),
            bathrooms: Number(raw.bathrooms),
            parking_spaces: 0,
            floors: 1,
            price: Number(raw.price),
            land_area: Number(raw.land_area) || null,
            building_area: Number(raw.building_area) || null,
          };
          try {
            await api.post("/properties", data);
            toast.success("Draft property created");
            router.push("/dashboard/properties");
          } catch {
            toast.error("Please complete all required fields");
          }
        }}
      >
        {[
          ["title", "Property title", "text"],
          ["address", "Address", "text"],
          ["price", "Price (USD)", "number"],
          ["land_area", "Land area (m²)", "number"],
          ["building_area", "Building area (m²)", "number"],
          ["bedrooms", "Bedrooms", "number"],
          ["bathrooms", "Bathrooms", "number"],
        ].map(([n, l, t]) => (
          <Label key={n} label={l}>
            <input
              required={!n.includes("area")}
              name={n}
              type={t}
              className="input"
            />
          </Label>
        ))}
        <Label label="Property type">
          <select required name="property_type_id" className="input">
            <option value="">Select</option>
            {types.data?.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          </select>
        </Label>
        <Label label="Province">
          <select required name="province_id" className="input">
            <option value="">Select</option>
            {provinces.data?.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          </select>
        </Label>
        <Label label="Listing purpose">
          <select name="listing_purpose" className="input">
            <option value="sale">Sale</option>
            <option value="rent">Rent</option>
          </select>
        </Label>
        <Label label="Condition">
          <select name="condition" className="input">
            <option value="brand_new">Brand new</option>
            <option value="excellent">Excellent</option>
            <option value="good">Good</option>
            <option value="fair">Fair</option>
            <option value="needs_renovation">Needs renovation</option>
          </select>
        </Label>
        <Label label="Furnishing">
          <select name="furnishing" className="input">
            <option value="unfurnished">Unfurnished</option>
            <option value="semi_furnished">Semi furnished</option>
            <option value="fully_furnished">Fully furnished</option>
          </select>
        </Label>
        <label className="sm:col-span-2">
          <span className="text-sm font-semibold">Description</span>
          <textarea
            required
            name="description"
            rows={5}
            className="input mt-2"
          />
        </label>
        <div className="sm:col-span-2 flex justify-end">
          <button className="btn-primary">Save draft</button>
        </div>
        <style jsx>{`
          .input {
            width: 100%;
            margin-top: 0.5rem;
            border: 1px solid #e2e8f0;
            border-radius: 0.75rem;
            padding: 0.75rem 1rem;
          }
        `}</style>
      </form>
    </>
  );
}
function Label({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label>
      <span className="text-sm font-semibold">{label}</span>
      {children}
    </label>
  );
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  role: "user" | "admin";
  avatar_path?: string | null;
}
export interface Lookup {
  id: number;
  name: string;
  slug?: string;
  properties_count?: number;
}
export interface ApiProperty {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  property_type: Lookup;
  province: Lookup;
  district?: Lookup | null;
  location: string;
  listing_purpose: "sale" | "rent";
  status: string;
  bedrooms: number;
  bathrooms: number;
  parking_spaces: number;
  floors: number;
  land_area?: number | null;
  building_area?: number | null;
  area_sqm: number;
  year_built?: number | null;
  condition: string;
  furnishing: string;
  is_featured: boolean;
  views_count: number;
  cover_image: string;
  images?: { id: number; url: string; is_cover: boolean }[];
  amenities?: Lookup[];
  created_at: string;
}
export interface Estimation {
  id: string;
  estimated_price: string | number;
  minimum_price: string | number;
  maximum_price: string | number;
  price_per_sqm: string | number;
  comparable_count: number;
  data_availability: string;
  method: string;
  input_snapshot: Record<string, unknown>;
  calculation_snapshot: {
    applied_adjustments?: { label: string; factor: number }[];
    base_price_per_sqm?: number;
  };
  disclaimer: string;
  created_at: string;
}

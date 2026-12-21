import type { ApiProperty } from "@/types/api";
import type { ExploreProperty } from "@/types/property";
export function toExploreProperty(p: ApiProperty): ExploreProperty {
  return {
    id: p.id,
    title: p.title,
    district: p.district?.name ?? p.province.name,
    location: p.location,
    propertyType: (p.property_type.name === "Condominium"
      ? "Condo"
      : p.property_type.name) as ExploreProperty["propertyType"],
    priceUsd: p.price,
    bedrooms: p.bedrooms,
    bathrooms: p.bathrooms,
    areaSqm: p.area_sqm,
    image: p.cover_image,
    badge: p.listing_purpose === "sale" ? "For Sale" : "For Rent",
    badgeTone: p.is_featured ? "gold" : "navy",
    valuationNote: p.is_featured ? "Featured" : "Available",
    aiConfidencePct: 0,
    listedAt: p.created_at,
  };
}

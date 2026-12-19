export type PropertyType = "House" | "Apartment" | "Villa" | "Condo";

export type PropertyTypeFilter = "All" | PropertyType;

export type SortOption = "accuracy" | "price-asc" | "price-desc" | "newest";

export type BadgeTone = "gold" | "navy" | "coral" | "neutral";

export interface ExploreProperty {
  id: string;
  title: string;
  district: string;
  location: string;
  propertyType: PropertyType;
  priceUsd: number;
  previousPriceUsd?: number;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  image: string;
  badge: string;
  badgeTone: BadgeTone;
  valuationNote: string;
  aiConfidencePct: number;
  listedAt: string;
}

export interface PropertyFilterState {
  search: string;
  propertyType: PropertyTypeFilter;
  minPrice: string;
  maxPrice: string;
  minBedrooms: number;
  minBathrooms: number;
  maxAreaSqm: number;
}

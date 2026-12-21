"use client";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { PropertyFilterState, SortOption } from "@/types/property";
import { DEFAULT_PROPERTY_FILTERS } from "@/data/properties";
import ExploreHeader from "@/components/properties/ExploreHeader";
import PropertyFilters from "@/components/properties/PropertyFilters";
import PropertyGrid from "@/components/properties/PropertyGrid";
import PropertyPagination from "@/components/properties/PropertyPagination";
import { api, type PaginatedResponse } from "@/lib/api";
import type { ApiProperty } from "@/types/api";
import { toExploreProperty } from "@/lib/property-adapter";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const ITEMS_PER_PAGE = 6;
export default function ExplorePropertiesPage() {
  const router = useRouter();
  const [filters, setFilters] = useState<PropertyFilterState>(
    DEFAULT_PROPERTY_FILTERS,
  );
  const [sortBy, setSortBy] = useState<SortOption>("accuracy");
  const [favoriteOverrides, setFavoriteOverrides] = useState<
    Record<string, boolean>
  >({});
  const [page, setPage] = useState(1);
  const { isAuthenticated } = useAuth();
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const type = p.get("property_type");
    // Read the landing-page search query once when this client page mounts.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFilters((f) => ({
      ...f,
      search: p.get("search") ?? f.search,
      propertyType: type
        ? ((type === "Condominium"
            ? "Condo"
            : type) as PropertyFilterState["propertyType"])
        : f.propertyType,
      maxPrice: p.get("max_price") ?? f.maxPrice,
    }));
  }, []);
  const query = useQuery({
    queryKey: ["properties", filters, sortBy, page],
    queryFn: async () => {
      const params = {
        page,
        per_page: ITEMS_PER_PAGE,
        search: filters.search || undefined,
        property_type:
          filters.propertyType === "All" ? undefined : filters.propertyType,
        min_price: filters.minPrice || undefined,
        max_price: filters.maxPrice || undefined,
        bedrooms: filters.minBedrooms || undefined,
        bathrooms: filters.minBathrooms || undefined,
        max_area: filters.maxAreaSqm < 700 ? filters.maxAreaSqm : undefined,
        sort:
          sortBy === "price-asc"
            ? "price_asc"
            : sortBy === "price-desc"
              ? "price_desc"
              : undefined,
      };
      return (
        await api.get<PaginatedResponse<ApiProperty>>("/properties", { params })
      ).data;
    },
  });
  const favorites = useQuery({
    queryKey: ["favorites"],
    queryFn: async () =>
      (await api.get<PaginatedResponse<ApiProperty>>("/favorites")).data,
    enabled: isAuthenticated,
  });
  const properties = (query.data?.data ?? []).map(toExploreProperty);
  const savedFromApi = new Set((favorites.data?.data ?? []).map((p) => p.id));
  const savedIds = properties
    .map((p) => p.id)
    .filter((id) => favoriteOverrides[id] ?? savedFromApi.has(id));
  const total = query.data?.meta.total ?? 0;
  const active =
    filters.search.trim() !== "" ||
    filters.propertyType !== "All" ||
    filters.minPrice !== "" ||
    filters.maxPrice !== "" ||
    filters.minBedrooms > 0 ||
    filters.minBathrooms > 0 ||
    filters.maxAreaSqm < 700;
  function update<K extends keyof PropertyFilterState>(
    key: K,
    value: PropertyFilterState[K],
  ) {
    setFilters((f) => ({ ...f, [key]: value }));
    setPage(1);
  }
  async function toggleFavorite(id: string) {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    const wasSaved = favoriteOverrides[id] ?? savedFromApi.has(id);
    setFavoriteOverrides((current) => ({ ...current, [id]: !wasSaved }));
    try {
      if (wasSaved) await api.delete(`/favorites/${id}`);
      else await api.post(`/favorites/${id}`);
      toast.success(
        wasSaved ? "Removed from saved properties" : "Property saved",
      );
    } catch {
      setFavoriteOverrides((current) => ({ ...current, [id]: wasSaved }));
      toast.error("Could not update saved properties");
    }
  }
  return (
    <main className="min-h-screen bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 md:py-14">
        <ExploreHeader totalCount={total} savedCount={savedIds.length} />
        <PropertyFilters
          filters={filters}
          sortBy={sortBy}
          hasActiveFilters={active}
          onFilterChange={update}
          onSortChange={(v) => {
            setSortBy(v);
            setPage(1);
          }}
          onClearFilters={() => {
            setFilters(DEFAULT_PROPERTY_FILTERS);
            setPage(1);
          }}
        />
        {query.isLoading ? (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-96 animate-pulse rounded-xl bg-slate-200"
              />
            ))}
          </div>
        ) : query.isError ? (
          <div className="card p-10 text-center">
            <h2 className="text-xl font-bold">Could not load properties</h2>
            <p className="mt-2 text-slate-500">
              Start the Laravel API and try again.
            </p>
            <button
              onClick={() => query.refetch()}
              className="btn-primary mt-5"
            >
              Retry
            </button>
          </div>
        ) : (
          <PropertyGrid
            properties={properties}
            savedIds={savedIds}
            onToggleSave={toggleFavorite}
            onResetFilters={() => setFilters(DEFAULT_PROPERTY_FILTERS)}
          />
        )}
        <div className="mt-10">
          <PropertyPagination
            currentPage={page}
            totalPages={query.data?.meta.last_page ?? 1}
            totalItems={total}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={setPage}
          />
        </div>
      </div>
    </main>
  );
}

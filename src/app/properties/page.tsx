"use client";

import { useMemo, useState } from "react";
import type { PropertyFilterState, SortOption } from "@/types/property";
import {
  DEFAULT_PROPERTY_FILTERS,
  MAX_AREA_SQM,
  PHNOM_PENH_PROPERTIES,
} from "@/data/properties";
import ExploreHeader from "@/components/properties/ExploreHeader";
import PropertyFilters from "@/components/properties/PropertyFilters";
import PropertyGrid from "@/components/properties/PropertyGrid";
import PropertyPagination from "@/components/properties/PropertyPagination";

const ITEMS_PER_PAGE = 6;

export default function ExplorePropertiesPage() {
  const [filters, setFilters] = useState<PropertyFilterState>(
    DEFAULT_PROPERTY_FILTERS
  );
  const [sortBy, setSortBy] = useState<SortOption>("accuracy");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.propertyType !== "All" ||
    filters.minPrice !== "" ||
    filters.maxPrice !== "" ||
    filters.minBedrooms > 0 ||
    filters.minBathrooms > 0 ||
    filters.maxAreaSqm < MAX_AREA_SQM;

  const filteredAndSortedProperties = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    const minUsd =
      filters.minPrice !== "" && !Number.isNaN(Number(filters.minPrice))
        ? Number(filters.minPrice)
        : null;
    const maxUsd =
      filters.maxPrice !== "" && !Number.isNaN(Number(filters.maxPrice))
        ? Number(filters.maxPrice)
        : null;

    const matched = PHNOM_PENH_PROPERTIES.filter((property) => {
      if (query) {
        const searchable = [
          property.title,
          property.district,
          property.location,
          property.propertyType,
        ]
          .join(" ")
          .toLowerCase();
        if (!searchable.includes(query)) {
          return false;
        }
      }

      if (
        filters.propertyType !== "All" &&
        property.propertyType !== filters.propertyType
      ) {
        return false;
      }

      if (minUsd !== null && property.priceUsd < minUsd) {
        return false;
      }

      if (maxUsd !== null && property.priceUsd > maxUsd) {
        return false;
      }

      if (property.bedrooms < filters.minBedrooms) {
        return false;
      }

      if (property.bathrooms < filters.minBathrooms) {
        return false;
      }

      if (
        filters.maxAreaSqm < MAX_AREA_SQM &&
        property.areaSqm > filters.maxAreaSqm
      ) {
        return false;
      }

      return true;
    });

    return [...matched].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.priceUsd - b.priceUsd;
        case "price-desc":
          return b.priceUsd - a.priceUsd;
        case "newest":
          return b.listedAt.localeCompare(a.listedAt);
        case "accuracy":
        default:
          return b.aiConfidencePct - a.aiConfidencePct;
      }
    });
  }, [filters, sortBy]);

  const totalItems = filteredAndSortedProperties.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProperties = useMemo(() => {
    const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredAndSortedProperties.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE
    );
  }, [filteredAndSortedProperties, safePage]);

  function handleFilterChange<K extends keyof PropertyFilterState>(
    key: K,
    value: PropertyFilterState[K]
  ) {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  }

  function handleSortChange(nextSort: SortOption) {
    setSortBy(nextSort);
    setCurrentPage(1);
  }

  function handleResetFilters() {
    setFilters(DEFAULT_PROPERTY_FILTERS);
    setSortBy("accuracy");
    setCurrentPage(1);
  }

  function handleToggleSave(id: string) {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handlePageChange(nextPage: number) {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setCurrentPage(clamped);
  }

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-12 py-8 overflow-hidden">
      {/* Ambient Stitch Background Glows */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-20 w-96 h-96 bg-surface-high/60 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 -right-24 w-80 h-80 bg-secondary-fixed/30 rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative z-10">
        <ExploreHeader
          totalCount={totalItems}
          savedCount={savedIds.length}
        />

        <PropertyFilters
          filters={filters}
          sortBy={sortBy}
          hasActiveFilters={hasActiveFilters}
          onFilterChange={handleFilterChange}
          onSortChange={handleSortChange}
          onClearFilters={handleResetFilters}
        />

        <PropertyGrid
          properties={paginatedProperties}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onResetFilters={handleResetFilters}
        />

        <PropertyPagination
          currentPage={safePage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}

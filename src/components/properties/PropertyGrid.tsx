"use client";

import type { ExploreProperty } from "@/types/property";
import CardProperties from "@/components/home/card/CardProperties";

interface PropertyGridProps {
  properties: ExploreProperty[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onResetFilters: () => void;
}

export default function PropertyGrid({
  properties,
  savedIds,
  onToggleSave,
  onResetFilters,
}: PropertyGridProps) {
  if (properties.length === 0) {
    return (
      <div className="bg-white border border-surface-high rounded-2xl p-12 sm:p-16 shadow-sm flex flex-col items-center justify-center text-center mb-12">
        <div className="w-16 h-16 rounded-full bg-surface-low flex items-center justify-center text-secondary mb-5">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            className="w-8 h-8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-primary mb-2">
          No properties match your filters
        </h2>
        <p className="text-sm text-on-surface-variant max-w-md mb-6">
          We could not find any Phnom Penh listings matching your current search
          keywords, price range, or room criteria.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-white text-sm font-semibold transition-colors shadow-sm"
        >
          Reset All Filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
      {properties.map((property) => (
        <CardProperties
          key={property.id}
          property={property}
          isSaved={savedIds.includes(property.id)}
          onToggleSave={onToggleSave}
          className="w-full"
        />
      ))}
    </div>
  );
}

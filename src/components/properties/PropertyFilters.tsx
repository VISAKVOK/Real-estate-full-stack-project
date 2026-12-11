"use client";

import type {
  PropertyFilterState,
  PropertyTypeFilter,
  SortOption,
} from "@/types/property";
import { MAX_AREA_SQM, MIN_AREA_SQM } from "@/data/properties";

interface PropertyFiltersProps {
  filters: PropertyFilterState;
  sortBy: SortOption;
  hasActiveFilters: boolean;
  onFilterChange: <K extends keyof PropertyFilterState>(
    key: K,
    value: PropertyFilterState[K]
  ) => void;
  onSortChange: (sort: SortOption) => void;
  onClearFilters: () => void;
}

const PROPERTY_TYPES: PropertyTypeFilter[] = [
  "All",
  "House",
  "Apartment",
  "Villa",
  "Condo",
];

const BEDROOM_OPTIONS: { label: string; value: number }[] = [
  { label: "Any", value: 0 },
  { label: "1+", value: 1 },
  { label: "2+", value: 2 },
  { label: "3+", value: 3 },
  { label: "4+", value: 4 },
];

const BATHROOM_OPTIONS: { label: string; value: number }[] = [
  { label: "Any", value: 0 },
  { label: "1+", value: 1 },
  { label: "2+", value: 2 },
  { label: "3+", value: 3 },
];

export default function PropertyFilters({
  filters,
  sortBy,
  hasActiveFilters,
  onFilterChange,
  onSortChange,
  onClearFilters,
}: PropertyFiltersProps) {
  const minLabel = filters.minPrice
    ? `$${Number(filters.minPrice).toLocaleString()}`
    : "Any";
  const maxLabel = filters.maxPrice
    ? `$${Number(filters.maxPrice).toLocaleString()}`
    : "No max";

  return (
    <section
      aria-label="Property search and filters"
      className="bg-white border border-surface-high rounded-xl p-5 md:p-6 shadow-sm mb-10"
    >
      <form
        className="flex flex-col gap-5"
        onSubmit={(e) => e.preventDefault()}
      >
        {/* Top Row: Keyword Search + Property Type Chips */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-6 relative">
            <label htmlFor="property-search-input" className="sr-only">
              Search properties
            </label>
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none"
            >
              <path
                fillRule="evenodd"
                d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
                clipRule="evenodd"
              />
            </svg>
            <input
              id="property-search-input"
              type="text"
              value={filters.search}
              onChange={(e) => onFilterChange("search", e.target.value)}
              placeholder="Search by district, street, or title (e.g. BKK1, Toul Kork, Sen Sok)"
              className="w-full pl-11 pr-9 py-2.5 bg-surface-low border border-transparent focus:border-primary focus:bg-white rounded-lg text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none transition-colors"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => onFilterChange("search", "")}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary text-xs font-bold px-1"
              >
                ✕
              </button>
            )}
          </div>

          <div className="lg:col-span-6 flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider shrink-0 mr-1 hidden sm:inline">
              Type:
            </span>
            {PROPERTY_TYPES.map((type) => {
              const isSelected = filters.propertyType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => onFilterChange("propertyType", type)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all shrink-0 ${
                    isSelected
                      ? "bg-primary text-white shadow-sm"
                      : "bg-surface-low hover:bg-surface-high text-on-surface hover:text-primary"
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        {/* Middle Row: Price Bracket, Bedrooms, Bathrooms, Max Floor Area */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 pt-1">
          {/* Min / Max USD Price */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-on-surface-variant">
                Price Bracket (USD)
              </span>
              <span className="text-secondary font-semibold">
                {minLabel} – {maxLabel}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <label htmlFor="min-price-input" className="sr-only">
                  Minimum USD price
                </label>
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-on-surface-variant">
                  $
                </span>
                <input
                  id="min-price-input"
                  type="number"
                  min={0}
                  step={10000}
                  value={filters.minPrice}
                  onChange={(e) => onFilterChange("minPrice", e.target.value)}
                  placeholder="Min"
                  className="w-full pl-6 pr-2.5 py-2 bg-surface-low border border-transparent focus:border-primary focus:bg-white rounded-lg text-sm text-primary focus:outline-none transition-colors"
                />
              </div>
              <span className="text-xs font-medium text-on-surface-variant">
                to
              </span>
              <div className="relative flex-1">
                <label htmlFor="max-price-input" className="sr-only">
                  Maximum USD price
                </label>
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-on-surface-variant">
                  $
                </span>
                <input
                  id="max-price-input"
                  type="number"
                  min={0}
                  step={10000}
                  value={filters.maxPrice}
                  onChange={(e) => onFilterChange("maxPrice", e.target.value)}
                  placeholder="Max"
                  className="w-full pl-6 pr-2.5 py-2 bg-surface-low border border-transparent focus:border-primary focus:bg-white rounded-lg text-sm text-primary focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Bedrooms Segmented Control */}
          <div className="lg:col-span-3 flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-on-surface-variant">
              Bedrooms
            </span>
            <div
              role="group"
              aria-label="Minimum bedrooms"
              className="grid grid-cols-5 p-1 bg-surface-low rounded-lg text-center"
            >
              {BEDROOM_OPTIONS.map((option) => {
                const active = filters.minBedrooms === option.value;
                return (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => onFilterChange("minBedrooms", option.value)}
                    aria-pressed={active}
                    className={`py-1.5 rounded text-xs transition-colors ${
                      active
                        ? "bg-white text-primary font-bold shadow-xs"
                        : "font-medium text-on-surface-variant hover:text-primary"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bathrooms Segmented Control */}
          <div className="lg:col-span-2 flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-on-surface-variant">
              Bathrooms
            </span>
            <div
              role="group"
              aria-label="Minimum bathrooms"
              className="grid grid-cols-4 p-1 bg-surface-low rounded-lg text-center"
            >
              {BATHROOM_OPTIONS.map((option) => {
                const active = filters.minBathrooms === option.value;
                return (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => onFilterChange("minBathrooms", option.value)}
                    aria-pressed={active}
                    className={`py-1.5 rounded text-xs transition-colors ${
                      active
                        ? "bg-white text-primary font-bold shadow-xs"
                        : "font-medium text-on-surface-variant hover:text-primary"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Max Floor Area Slider */}
          <div className="lg:col-span-3 flex flex-col gap-1.5">
            <div className="flex justify-between items-center text-xs">
              <label
                htmlFor="max-area-slider"
                className="font-semibold text-on-surface-variant"
              >
                Max Floor Area (m²)
              </label>
              <span className="font-semibold text-primary">
                {filters.maxAreaSqm >= MAX_AREA_SQM
                  ? `Up to ${MAX_AREA_SQM}+ m²`
                  : `≤ ${filters.maxAreaSqm} m²`}
              </span>
            </div>
            <div className="pt-2">
              <input
                id="max-area-slider"
                type="range"
                min={MIN_AREA_SQM}
                max={MAX_AREA_SQM}
                step={10}
                value={filters.maxAreaSqm}
                onChange={(e) =>
                  onFilterChange("maxAreaSqm", Number(e.target.value))
                }
                className="w-full accent-secondary h-2 bg-surface-high rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Bottom Row: Sort By & Clear Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-surface-low/60 p-3 rounded-lg">
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-4 h-4 text-secondary shrink-0"
            >
              <path
                fillRule="evenodd"
                d="M2 3.75A.75.75 0 0 1 2.75 3h11.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 3.75ZM2 7.5a.75.75 0 0 1 .75-.75h7.508a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 7.5ZM14 7a.75.75 0 0 1 .75.75v6.59l1.95-2.1a.75.75 0 1 1 1.1 1.02l-3.25 3.5a.75.75 0 0 1-1.1 0l-3.25-3.5a.75.75 0 1 1 1.1-1.02l1.95 2.1V7.75A.75.75 0 0 1 14 7ZM2 11.25a.75.75 0 0 1 .75-.75h4.562a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Z"
                clipRule="evenodd"
              />
            </svg>
            <label
              htmlFor="sort-by-select"
              className="text-xs font-semibold text-on-surface-variant whitespace-nowrap"
            >
              Sort By:
            </label>
            <select
              id="sort-by-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="w-full sm:w-52 bg-white border border-surface-high px-3 py-1.5 rounded-lg text-sm font-medium text-primary focus:outline-none focus:border-primary cursor-pointer"
            >
              <option value="accuracy">Estimation Accuracy</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest Additions</option>
            </select>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={onClearFilters}
              disabled={!hasActiveFilters}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                hasActiveFilters
                  ? "bg-white border border-surface-high text-primary hover:bg-surface-high cursor-pointer"
                  : "text-on-surface-variant/50 cursor-not-allowed"
              }`}
            >
              Clear Filters
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}

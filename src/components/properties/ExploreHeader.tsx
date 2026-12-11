interface ExploreHeaderProps {
  totalCount: number;
  savedCount?: number;
}

export default function ExploreHeader({
  totalCount,
  savedCount = 0,
}: ExploreHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container/45 text-secondary text-xs uppercase tracking-wider font-semibold">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-3.5 h-3.5"
            >
              <path d="M15.5 2A1.5 1.5 0 0 0 14 3.5v13a1.5 1.5 0 0 0 1.5 1.5h1a1.5 1.5 0 0 0 1.5-1.5v-13A1.5 1.5 0 0 0 16.5 2h-1ZM9.5 6A1.5 1.5 0 0 0 8 7.5v9A1.5 1.5 0 0 0 9.5 18h1a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 10.5 6h-1ZM3.5 10A1.5 1.5 0 0 0 2 11.5v5A1.5 1.5 0 0 0 3.5 18h1A1.5 1.5 0 0 0 6 16.5v-5A1.5 1.5 0 0 0 4.5 10h-1Z" />
            </svg>
            Live Telemetry Market
          </span>
          <span className="text-xs text-on-surface-variant font-medium">
            • Algorithmic Valuation V4.2
          </span>
          {savedCount > 0 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container text-primary text-xs font-semibold">
              {savedCount} Saved
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-primary tracking-tight">
          Explore Properties
        </h1>

        <p className="text-base text-on-surface-variant">
          Showing{" "}
          <span className="font-heading font-bold text-primary">
            {totalCount}
          </span>{" "}
          curated Phnom Penh residential assets with calibrated AVM confidence.
        </p>
      </div>

      {/* Quick Metrics Spark Card */}
      <div className="flex items-center gap-4 px-4 py-3 bg-white border border-surface-high rounded-xl shadow-sm self-start md:self-auto">
        <div className="flex flex-col text-left">
          <span className="text-xs font-semibold text-on-surface-variant">
            Avg. Phnom Penh Yield
          </span>
          <span className="font-heading text-xl font-bold text-primary">
            6.82%
          </span>
        </div>
        <svg
          aria-hidden="true"
          className="w-20 h-9 text-secondary overflow-visible"
          fill="none"
          viewBox="0 0 100 40"
        >
          <path
            d="M0 32 Q 20 28, 35 15 T 70 18 T 100 6"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2.5"
          />
          <circle className="fill-secondary" cx="100" cy="6" r="3.5" />
        </svg>
      </div>
    </div>
  );
}

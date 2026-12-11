"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { BadgeTone, ExploreProperty } from "@/types/property";
import { PHNOM_PENH_PROPERTIES } from "@/data/properties";

export interface CardPropertiesProps {
  property?: ExploreProperty;
  isSaved?: boolean;
  onToggleSave?: (id: string) => void;
  className?: string;
}

const BADGE_TONE_STYLES: Record<BadgeTone, string> = {
  gold: "bg-secondary-container/95 text-primary",
  navy: "bg-primary/90 text-white",
  coral: "bg-red-100/95 text-red-800",
  neutral: "bg-surface-high/95 text-on-surface",
};

export default function CardProperties({
  property,
  isSaved,
  onToggleSave,
  className,
}: CardPropertiesProps) {
  const item = property ?? PHNOM_PENH_PROPERTIES[0];
  const [localSaved, setLocalSaved] = useState(false);

  const saved = isSaved ?? localSaved;
  const pricePerSqm = Math.round(item.priceUsd / item.areaSqm);

  function handleFavoriteClick() {
    if (onToggleSave) {
      onToggleSave(item.id);
    } else {
      setLocalSaved((prev) => !prev);
    }
  }

  return (
    <article
      className={`${
        className ?? (property ? "w-full" : "w-full max-w-sm mt-10")
      } group bg-white rounded-xl border border-surface-high overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1`}
    >
      <div>
        {/* Thumbnail & Badges */}
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-surface-high">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />

          <div className="absolute top-3 left-3 flex flex-wrap gap-2 items-center">
            <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-primary text-xs font-semibold tracking-wide shadow-xs">
              {item.propertyType}
            </span>
            <span
              className={`px-2.5 py-1 rounded-full backdrop-blur-md text-xs font-bold flex items-center gap-1 shadow-xs ${
                BADGE_TONE_STYLES[item.badgeTone]
              }`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-3.5 h-3.5"
              >
                <path
                  fillRule="evenodd"
                  d="M16.403 12.652a3 3 0 0 0 0-5.304 3 3 0 0 0-3.75-3.751 3 3 0 0 0-5.305 0 3 3 0 0 0-3.751 3.75 3 3 0 0 0 0 5.305 3 3 0 0 0 3.75 3.751 3 3 0 0 0 5.305 0 3 3 0 0 0 3.751-3.75Zm-2.546-4.46a.75.75 0 0 0-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                  clipRule="evenodd"
                />
              </svg>
              {item.badge}
            </span>
          </div>

          <button
            type="button"
            onClick={handleFavoriteClick}
            aria-label={saved ? "Remove from favorites" : "Add to favorites"}
            aria-pressed={saved}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-colors shadow-xs ${
              saved
                ? "bg-white text-red-600"
                : "bg-white/85 hover:bg-white text-on-surface"
            }`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill={saved ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth={1.8}
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
              />
            </svg>
          </button>
        </div>

        {/* Card Body */}
        <div className="p-5">
          <div className="flex items-baseline justify-between gap-2 mb-2">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="font-heading text-2xl font-bold text-primary tracking-tight">
                ${item.priceUsd.toLocaleString()}
              </span>
              {item.previousPriceUsd ? (
                <span className="line-through text-xs font-medium text-on-surface-variant">
                  ${Math.round(item.previousPriceUsd / 1000)}k
                </span>
              ) : (
                <span className="text-xs font-semibold text-secondary">
                  {item.valuationNote}
                </span>
              )}
            </div>
            <span className="text-xs font-medium text-on-surface-variant shrink-0">
              ${pricePerSqm.toLocaleString()} / m²
            </span>
          </div>

          <h3 className="text-lg font-bold text-primary mb-1 group-hover:text-secondary transition-colors line-clamp-1">
            {item.title}
          </h3>

          <div className="flex items-center gap-1.5 text-on-surface-variant mb-4">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-4 h-4 text-secondary shrink-0"
            >
              <path
                fillRule="evenodd"
                d="m9.69 18.933.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 0 0 .281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 1 0 3 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 0 0 2.273 1.765 11.842 11.842 0 0 0 .976.544l.062.029.018.008.006.003ZM10 11.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-sm line-clamp-1">{item.location}</span>
          </div>

          {/* Specifications Tray */}
          <div className="grid grid-cols-3 gap-2 p-3 bg-surface-low rounded-lg text-center">
            <div className="flex flex-col items-center">
              <span className="text-sm font-bold text-primary">
                {item.bedrooms}
              </span>
              <span className="text-xs font-medium text-on-surface-variant">
                Beds
              </span>
            </div>
            <div className="flex flex-col items-center border-x border-surface-high">
              <span className="text-sm font-bold text-primary">
                {item.bathrooms}
              </span>
              <span className="text-xs font-medium text-on-surface-variant">
                Baths
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-sm font-bold text-primary">
                {item.areaSqm}
              </span>
              <span className="text-xs font-medium text-on-surface-variant">
                m²
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-5 pb-5 pt-1 flex items-center justify-between gap-3">
        <Link
          href={`/properties/${item.id}`}
          className="flex-1 py-2.5 rounded-lg bg-surface-high hover:bg-primary text-primary hover:text-white text-sm font-semibold text-center transition-all duration-200"
        >
          View Details
        </Link>
        <Link
          href="/estimate-price"
          title="Instant Algorithmic Valuation"
          aria-label={`Estimate value for ${item.title}`}
          className="w-10 h-10 rounded-lg bg-secondary-container hover:bg-secondary text-primary hover:text-white flex items-center justify-center transition-colors shadow-xs shrink-0"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-4 h-4"
          >
            <path
              fillRule="evenodd"
              d="M4 2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H4Zm2 3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5Zm1 5a1 1 0 1 0 0 2h.01a1 1 0 1 0 0-2H7Zm3 0a1 1 0 1 0 0 2h.01a1 1 0 1 0 0-2H10Zm3 0a1 1 0 1 0 0 2h.01a1 1 0 1 0 0-2H13Zm-6 3a1 1 0 1 0 0 2h.01a1 1 0 1 0 0-2H7Zm3 0a1 1 0 1 0 0 2h3a1 1 0 1 0 0-2h-3Z"
              clipRule="evenodd"
            />
          </svg>
        </Link>
      </div>
    </article>
  );
}

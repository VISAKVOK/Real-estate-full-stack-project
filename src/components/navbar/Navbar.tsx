"use client"; // Required because usePathname() runs in the browser to check the current URL

import Link from "next/link"; // Next.js client-side navigation component (faster than <a> tags)
import { usePathname } from "next/navigation"; // Hook that reads the active URL path (e.g., "/" or "/properties")

// CHANGED: Renamed from "Navigationmenu" to "NavigationItem" for clearer TypeScript naming
type NavigationItem = {
  path: string; // URL route path
  name: string; // Visible link text in the navbar
};

// CHANGED: Expanded from 1 item ("Home") to include "Properties" and "Estimate Price"
const menuItems: NavigationItem[] = [
  { path: "/", name: "Home" },
  { path: "/properties", name: "Properties" },
  { path: "/estimate-price", name: "Estimate Price" },
];

// CHANGED: Fixed component spelling from "Navigationemnu" to "Navbar"
export default function Navbar() {
  // Get the current browser path so we can underline the active menu item
  const pathname = usePathname();

  return (
    // CHANGED: Replaced "bg-gray-100" with Stitch sticky translucent white header and bottom border
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-surface-high">
      {/* Centered container matching Stitch max-w-7xl layout */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-6">
        {/* ADDED: EstateValue brand logo on the left (links back to Home "/") */}
        <Link href="/" className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm font-extrabold text-secondary-container">
            EV
          </span>
          <span className="text-xl font-bold tracking-tight text-primary">
            EstateValue
          </span>
        </Link>

        {/* Center Navigation Links */}
        <ul className="flex items-center gap-6 sm:gap-8">
          {menuItems.map((item) => {
            // CHANGED: Highlight "/" only on exact match, and highlight "/properties" even on "/properties/1"
            const isActive =
              item.path === "/"
                ? pathname === "/"
                : pathname.startsWith(item.path);

            return (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={
                    isActive
                      ? // Active state: bold navy text with bottom border
                        "font-semibold text-primary border-b-2 border-primary pb-1.5 text-sm"
                      : // CHANGED: Replaced low-contrast "text-gray-300" with readable slate "text-on-surface-variant"
                        "font-medium text-on-surface-variant hover:text-primary transition-colors pb-1.5 text-sm"
                  }
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* ADDED: Stitch Gold CTA Button on the right */}
        <Link
          href="/estimate-price"
          className="hidden sm:inline-flex items-center justify-center rounded-lg bg-secondary-container hover:opacity-90 px-4 py-2.5 text-sm font-semibold text-primary shadow-sm transition"
        >
          Estimate Price
        </Link>
      </div>
    </nav>
  );
}
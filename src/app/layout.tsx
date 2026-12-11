import type { Metadata } from "next"; // Sets browser tab title & description
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans, Inter } from "next/font/google"; // Stitch fonts
// UNCOMMENT LATER (when adding Khmer language toggle):
// import { Noto_Sans_Khmer } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";

// Heading font from Stitch design system
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
});

// Body font from Stitch design system
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

// UNCOMMENT LATER (for Khmer script support):
// const notoKhmer = Noto_Sans_Khmer({
//   subsets: ["khmer"],
//   weight: ["400", "500", "600", "700"],
//   variable: "--font-khmer",
// });

// Replaces raw URL in browser tab with proper site title
export const metadata: Metadata = {
  title: "EstateValue | Phnom Penh Property Listings & Valuation",
  description:
    "Browse curated Phnom Penh properties and estimate market values.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    // Attached Stitch font variables to <html>
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      {/* CHANGED: bg-[#f4faff] -> bg-surface, text-[#111d23] -> text-on-surface */}
      <body className="min-h-screen flex flex-col bg-surface text-on-surface antialiased">
        <header>
          <Navbar />
        </header>

        {/* flex-1 fills empty vertical space so the footer stays at the bottom */}
        <main className="flex-1">{children}</main>

        {/* CHANGED: border-[#ddeaf2] -> border-surface-high */}
        <footer className="bg-white border-t border-surface-high mt-16">
          {/* UNCOMMENT LATER (when /estimate-price, /login, and /dashboard routes are built):
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-surface-container">
            <div className="md:col-span-2">
              <p className="font-bold text-primary text-lg">EstateValue</p>
              <p className="mt-2 text-sm text-on-surface-variant max-w-md">
                Phnom Penh residential property listings and statistical valuation platform.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Explore</p>
              <ul className="mt-3 space-y-2 text-sm text-on-surface-variant">
                <li><a href="/properties" className="hover:text-primary">Browse Properties</a></li>
                <li><a href="/estimate-price" className="hover:text-primary">Estimate Price</a></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Account</p>
              <ul className="mt-3 space-y-2 text-sm text-on-surface-variant">
                <li><a href="/login" className="hover:text-primary">Sign In / Register</a></li>
                <li><a href="/dashboard" className="hover:text-primary">User Dashboard</a></li>
              </ul>
            </div>
          </div>
          */}

          {/* CHANGED: text-[#43474d] -> text-on-surface-variant, text-[#00162e] -> text-primary, bg-[#00162e] -> bg-primary, text-[#fdca6a] -> text-secondary-container */}
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-on-surface-variant">
            <div className="flex items-center gap-2 font-bold text-primary">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-primary text-xs font-extrabold text-secondary-container">
                EV
              </span>
              <span>EstateValue</span>
            </div>
            <p className="text-xs text-center sm:text-right">
              © 2026 EstateValue. Statistical market estimates for educational use only.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
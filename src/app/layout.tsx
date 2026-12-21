import type { Metadata } from "next"; // Sets browser tab title & description
import { Suspense, type ReactNode } from "react";
import { Plus_Jakarta_Sans, Inter } from "next/font/google"; // Stitch fonts
// UNCOMMENT LATER (when adding Khmer language toggle):
// import { Noto_Sans_Khmer } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import AppProviders from "@/providers/AppProviders";
import Footer from "@/components/layout/Footer";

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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // Attached Stitch font variables to <html>
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      {/* CHANGED: bg-[#f4faff] -> bg-surface, text-[#111d23] -> text-on-surface */}
      <body className="min-h-screen flex flex-col bg-surface text-on-surface antialiased">
        <AppProviders>
          <header>
            <Suspense fallback={<div className="h-18 border-b bg-white" />}>
              <Navbar />
            </Suspense>
          </header>

          {/* flex-1 fills empty vertical space so the footer stays at the bottom */}
          <Suspense fallback={<main className="flex-1" />}>
            <main className="flex-1">{children}</main>
          </Suspense>

          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}

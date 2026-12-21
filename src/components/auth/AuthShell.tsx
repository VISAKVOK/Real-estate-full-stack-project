"use client";
import Image from "next/image";
import Link from "next/link";
import { Building2 } from "lucide-react";
export default function AuthShell({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <main className="page-container py-10">
      <div className="mx-auto grid min-h-[650px] max-w-5xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl lg:grid-cols-2">
        <div className="relative hidden lg:block">
          <Image
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"
            alt="Modern home"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
          <div className="absolute bottom-0 p-10 text-white">
            <Link
              href="/"
              className="flex items-center gap-2 text-xl font-bold"
            >
              <Building2 className="text-accent" />
              EstateValue
            </Link>
            <h2 className="mt-6 text-3xl font-bold">
              Make informed property decisions.
            </h2>
            <p className="mt-3 text-slate-200">
              Explore listings, save properties, and keep transparent valuation
              reports in one place.
            </p>
          </div>
        </div>
        <div className="flex items-center p-7 sm:p-12">
          <div className="w-full">
            <h1 className="text-3xl font-extrabold">{title}</h1>
            <p className="mt-2 text-slate-500">{text}</p>
            <div className="mt-8">{children}</div>
          </div>
        </div>
      </div>
    </main>
  );
}

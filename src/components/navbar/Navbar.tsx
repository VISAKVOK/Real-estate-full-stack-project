"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

const menu = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/estimate", label: "Estimate Price" },
  { href: "/estimation-history", label: "Estimation History" },
  { href: "/dashboard", label: "Dashboard" },
];
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const nav = (
    <>
      {menu.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            onClick={() => setOpen(false)}
            href={item.href}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${active ? "bg-secondary-container text-secondary" : "text-slate-600 hover:bg-slate-100 hover:text-primary"}`}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="page-container flex h-18 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-extrabold text-primary"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-primary text-accent">
            <Building2 size={21} />
          </span>
          EstateValue
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {nav}
          {user?.role === "admin" && (
            <Link
              className="rounded-lg px-3 py-2 text-sm font-semibold text-purple"
              href="/admin"
            >
              Admin
            </Link>
          )}
        </div>
        <div className="hidden items-center gap-3 sm:flex">
          {isAuthenticated ? (
            <>
              <Link href="/estimate" className="btn-primary !py-2.5">
                Estimate Price
              </Link>
              <div className="relative">
                <button
                  onClick={() => setProfile(!profile)}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 p-1.5 pr-3"
                >
                  <span className="grid size-8 place-items-center rounded-lg bg-secondary-container font-bold text-secondary">
                    {user?.name?.[0]}
                  </span>
                  <span className="max-w-28 truncate text-sm font-semibold">
                    {user?.name}
                  </span>
                  <ChevronDown size={15} />
                </button>
                {profile && (
                  <div className="absolute right-0 top-12 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                    {[
                      ["My Profile", "/dashboard/profile"],
                      ["My Properties", "/dashboard/properties"],
                      ["Saved Properties", "/dashboard/favorites"],
                      ["Settings", "/dashboard/settings"],
                    ].map(([l, h]) => (
                      <Link
                        key={h}
                        href={h}
                        className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-100"
                      >
                        {l}
                      </Link>
                    ))}
                    <button
                      onClick={() => logout()}
                      className="w-full rounded-lg px-3 py-2 text-left text-sm text-error hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-semibold text-primary"
              >
                Login
              </Link>
              <Link href="/register" className="btn-primary !py-2.5">
                Get Started
              </Link>
            </>
          )}
        </div>
        <button
          className="rounded-lg p-2 lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="page-container flex flex-col gap-1 border-t py-4 lg:hidden">
          {nav}
          <div className="mt-2 flex gap-2 sm:hidden">
            <Link className="btn-secondary flex-1" href="/login">
              Login
            </Link>
            <Link className="btn-primary flex-1" href="/register">
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

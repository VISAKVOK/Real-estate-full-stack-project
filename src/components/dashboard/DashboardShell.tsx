"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Building2,
  Heart,
  History,
  Home,
  MessageSquare,
  PlusCircle,
  Settings,
  User,
} from "lucide-react";
const links = [
  [Home, "Overview", "/dashboard"],
  [Building2, "My Properties", "/dashboard/properties"],
  [PlusCircle, "Add Property", "/dashboard/properties/create"],
  [Heart, "Saved Properties", "/dashboard/favorites"],
  [BarChart3, "Estimate Price", "/estimate"],
  [History, "Estimation History", "/estimation-history"],
  [MessageSquare, "Inquiries", "/dashboard/inquiries"],
  [User, "Profile", "/dashboard/profile"],
  [Settings, "Settings", "/dashboard/settings"],
] as const;
export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const path = usePathname();
  return (
    <main className="page-container py-8">
      <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
        <aside className="card h-fit p-3 lg:sticky lg:top-24">
          <p className="px-3 py-3 text-xs font-bold uppercase tracking-wider text-slate-400">
            Workspace
          </p>
          {links.map(([Icon, label, href]) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${path === href ? "bg-secondary text-white" : "text-slate-600 hover:bg-slate-100"}`}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </aside>
        <section className="min-w-0">{children}</section>
      </div>
    </main>
  );
}

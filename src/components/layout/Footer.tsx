import Link from "next/link";
import { Building2 } from "lucide-react";
const groups = [
  {
    title: "Explore",
    links: [
      ["Properties", "/properties"],
      ["Estimate price", "/estimate"],
      ["History", "/estimation-history"],
    ],
  },
  {
    title: "Account",
    links: [
      ["Dashboard", "/dashboard"],
      ["Profile", "/dashboard/profile"],
      ["Saved properties", "/dashboard/favorites"],
    ],
  },
  {
    title: "Support",
    links: [
      ["Contact", "/contact"],
      ["Privacy", "/privacy"],
      ["Terms", "/terms"],
    ],
  },
];
export default function Footer() {
  return (
    <footer className="mt-20 bg-[#0B1F3A] text-white">
      <div className="page-container grid gap-10 py-14 md:grid-cols-5">
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <Building2 className="text-accent" />
            EstateValue
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
            Transparent property discovery and rule-based valuation for
            Cambodia. Listing prices may differ from completed sales.
          </p>
        </div>
        {groups.map((g) => (
          <div key={g.title}>
            <h3 className="font-semibold">{g.title}</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {g.links.map(([label, href]) => (
                <li key={href}>
                  <Link className="hover:text-white" href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="page-container flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:justify-between">
          <span>© 2026 EstateValue</span>
          <span>Demonstration market data for local development</span>
        </div>
      </div>
    </footer>
  );
}

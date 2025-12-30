"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "./ui/utils";

const navItems = [
  { href: "/analytics", label: "Overview" },
  { href: "/analytics/funnel", label: "Funnel" },
  { href: "/analytics/users", label: "Users" },
  { href: "/analytics/ux", label: "UX Insights" },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="bg-white border-b border-gray-200 px-8 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-600">Admin Analytics Dashboard</h1>
        <div className="flex gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                pathname === item.href
                  ? "bg-blue-100 text-blue-700"
                  : "text-gray-600 hover:bg-gray-100"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}


"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/search", label: "Server search", hint: "Shareable URLs" },
  { href: "/search/live", label: "Live search", hint: "Instant results" },
];

export default function SearchModeTabs() {
  const pathname = usePathname();

  return (
    <div className="mb-8 flex flex-wrap gap-2">
      {tabs.map(({ href, label, hint }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`rounded-lg border px-4 py-2 text-sm transition-colors ${
              active
                ? "border-emerald-600 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400"
                : "border-zinc-200 text-zinc-600 hover:border-zinc-300 hover:bg-white dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-950"
            }`}
          >
            <span className="font-medium">{label}</span>
            <span className="ml-2 text-xs text-zinc-400 dark:text-zinc-500">
              {hint}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

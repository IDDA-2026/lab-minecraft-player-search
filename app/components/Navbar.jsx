"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/",       label: "Home"   },
  { href: "/search", label: "Search (Client)" },
  { href: "/search-server", label: "Search (Server)" },
  { href: "/about",  label: "About"  },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center justify-between bg-zinc-50 px-6 py-4 font-sans dark:bg-black border-b border-zinc-200 dark:border-zinc-800">
      <Link href="/" className="text-lg font-bold text-black dark:text-zinc-50">
        Minecraft Player Search
      </Link>
      <div className="flex items-center gap-4">
        {LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`text-sm transition-colors ${
              pathname === href
                ? "font-medium text-emerald-600 dark:text-emerald-400"
                : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
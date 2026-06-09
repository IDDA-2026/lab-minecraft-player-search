"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname() || "/";

  const linkClass = (href) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      pathname === href ? "bg-emerald-600 text-white" : "text-zinc-700 hover:bg-zinc-100"
    }`;

  return (
    <nav className="w-full border-b bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-lg font-semibold">
            Minecraft Search
          </Link>

          <div className="ml-4 flex items-center gap-1">
            <Link href="/" className={linkClass("/")}>Home</Link>
            <Link href="/search" className={linkClass("/search")}>Search</Link>
            <Link href="/about" className={linkClass("/about")}>About</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

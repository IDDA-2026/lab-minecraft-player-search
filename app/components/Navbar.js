'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (href) => pathname === href;

  return (
    <nav className="bg-emerald-600 shadow-md">
      <div className="mx-auto max-w-6xl px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold text-white">
            ⛏️ Minecraft Search
          </div>
          <div className="flex gap-6">
            <Link
              href="/"
              className={`transition-colors ${
                isActive('/')
                  ? 'text-white font-semibold'
                  : 'text-emerald-100 hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              href="/search"
              className={`transition-colors ${
                isActive('/search')
                  ? 'text-white font-semibold'
                  : 'text-emerald-100 hover:text-white'
              }`}
            >
              Search
            </Link>
            <Link
              href="/about"
              className={`transition-colors ${
                isActive('/about')
                  ? 'text-white font-semibold'
                  : 'text-emerald-100 hover:text-white'
              }`}
            >
              About
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

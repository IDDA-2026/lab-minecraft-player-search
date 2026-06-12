'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  // Linklərin aktiv olub-olmadığını yoxlayan köməkçi funksiya
  const linkStyle = (path) => {
    const isActive = pathname === path;
    return `px-4 py-2 rounded-md font-medium transition-colors ${
      isActive 
        ? 'bg-blue-600 text-white' 
        : 'text-gray-300 hover:bg-gray-800 hover:text-white'
    }`;
  };

  return (
    <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-xl font-bold tracking-wider text-green-500">⛏️ MC-Finder</span>
      </div>
      <div className="flex gap-4">
        <Link href="/" className={linkStyle('/')}>
          Home
        </Link>
        <Link href="/search" className={linkStyle('/search')}>
          Search
        </Link>
        <Link href="/about" className={linkStyle('/about')}>
          About
        </Link>
      </div>
    </nav>
  );
}
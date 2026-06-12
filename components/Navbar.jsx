import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-white px-6 py-4 dark:bg-black border-b border-zinc-200 dark:border-zinc-800">
      <div className="text-xl font-bold text-black dark:text-zinc-50">
        MC Search
      </div>
      <div className="flex gap-6">
        <Link href="/" className="text-base font-medium text-zinc-600 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400">
          Home
        </Link>
        <Link href="/search" className="text-base font-medium text-zinc-600 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400">
          Search
        </Link>
        <Link href="/about" className="text-base font-medium text-zinc-600 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400">
          About
        </Link>
      </div>
    </nav>
  );
}
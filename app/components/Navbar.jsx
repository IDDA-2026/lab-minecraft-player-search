import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex gap-6 p-4 bg-zinc-900 text-white">
      <Link href="/">Home</Link>
      <Link href="/search">Search</Link>
      <Link href="/about">About</Link>
    </nav>
  );
}
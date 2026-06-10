"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import NavbarIndicator from "./NavbarIndicator";

const navLinkClassName =
  "flex h-12 items-center justify-center rounded-2xl bg-emerald-600 px-8 text-base font-bold text-white transition-colors duration-300 hover:bg-emerald-700";

const links = [
  { href: "/", label: "Home", isActive: (path) => path === "/" },
  {
    href: "/search",
    label: "Search",
    isActive: (path) => path.startsWith("/search"),
  },
  {
    href: "/about",
    label: "About",
    isActive: (path) => path.startsWith("/about"),
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const currentPath = pathname ?? "/";

  return (
    <nav className="border-b border-zinc-200 bg-white px-6 py-4 dark:border-zinc-800 dark:bg-black">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-evenly">
        {links.map(({ href, label, isActive }) => {
          const active = isActive(currentPath);

          return (
            <div
              key={href}
              className="flex w-fit flex-col items-center gap-1.5"
            >
              <Link href={href} className={navLinkClassName}>
                {label}
              </Link>
              <NavbarIndicator active={active} />
            </div>
          );
        })}
      </div>
    </nav>
  );
}

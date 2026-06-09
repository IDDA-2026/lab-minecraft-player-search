"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import {
  buildSearchHref,
  getRecentSearches,
  rememberSearch,
  subscribeRecentSearches,
} from "../lib/recentSearches";

const EMPTY_RECENT = [];

export default function RecentSearches({
  currentName,
  currentEdition = "java",
  basePath = "/search",
  onSelect,
}) {
  const recent = useSyncExternalStore(
    subscribeRecentSearches,
    getRecentSearches,
    () => EMPTY_RECENT,
  );

  useEffect(() => {
    if (!currentName) return;
    rememberSearch(currentName, currentEdition);
  }, [currentName, currentEdition]);

  if (recent.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="mb-3 text-sm font-medium text-zinc-500 dark:text-zinc-400">
        Recent searches
      </h2>
      <ul className="flex flex-wrap gap-2">
        {recent.map((entry) => {
          const className =
            "inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-700 transition-colors hover:border-emerald-300 hover:text-emerald-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-emerald-800 dark:hover:text-emerald-400";

          return (
            <li key={`${entry.name}-${entry.edition}`}>
              {onSelect ? (
                <button type="button" onClick={() => onSelect(entry)} className={className}>
                  <span>{entry.name}</span>
                  <span className="text-xs capitalize text-zinc-400 dark:text-zinc-500">
                    {entry.edition}
                  </span>
                </button>
              ) : (
                <Link href={buildSearchHref(entry, basePath)} className={className}>
                  <span>{entry.name}</span>
                  <span className="text-xs capitalize text-zinc-400 dark:text-zinc-500">
                    {entry.edition}
                  </span>
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

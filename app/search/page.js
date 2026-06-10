"use client";

import Link from "next/link";
import EditionSelect from "./components/EditionSelect";
import PlayerCard from "./components/PlayerCard";
import RecentSearches from "./components/RecentSearches";
import SearchFeedback from "./components/SearchFeedback";
import SearchInput from "./components/SearchInput";
import { usePlayerSearch } from "./hooks/usePlayerSearch";

export default function SearchPage() {
  const {
    query,
    edition,
    player,
    status,
    recent,
    handleQueryChange,
    handleEditionChange,
    handleRecentSelect,
  } = usePlayerSearch();

  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 px-6 py-24 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col gap-10">
        <header className="flex flex-col gap-3">
          <h1 className="text-4xl font-bold tracking-tight text-black sm:text-5xl dark:text-zinc-50">
            Search
          </h1>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Enter a Minecraft username and pick an edition. Results update as you
            type.
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-500">
            <Link
              href="/search/server"
              className="font-medium text-emerald-600 underline underline-offset-4 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              Try the server-rendered version
            </Link>
          </p>
        </header>

        <div className="flex flex-col gap-4 sm:flex-row">
          <SearchInput value={query} onChange={handleQueryChange} />
          <EditionSelect value={edition} onChange={handleEditionChange} />
        </div>
        <RecentSearches items={recent} onSelect={handleRecentSelect} />
        <SearchFeedback status={status} />
        {status === "success" && player && <PlayerCard player={player} />}
      </main>
    </div>
  );
}

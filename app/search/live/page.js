"use client";

import { useCallback, useState } from "react";
import ApiErrorAlert from "../../components/ApiErrorAlert";
import EditionField from "../../components/EditionField";
import NotFoundAlert from "../../components/NotFoundAlert";
import PlayerCard from "../../components/PlayerCard";
import RecentSearches from "../../components/RecentSearches";
import SearchModeTabs from "../../components/SearchModeTabs";
import { fetchPlayer, normalizeEdition } from "../../lib/minecraft";

export default function LiveSearchPage() {
  const [name, setName] = useState("");
  const [edition, setEdition] = useState("java");
  const [player, setPlayer] = useState(null);
  const [searchedName, setSearchedName] = useState("");
  const [loading, setLoading] = useState(false);
  const [resultStatus, setResultStatus] = useState(null);

  const runSearch = useCallback(async (searchName, searchEdition) => {
    const trimmed = searchName.trim();
    if (!trimmed) return;

    const normalizedEdition = normalizeEdition(searchEdition);
    setName(trimmed);
    setEdition(normalizedEdition);
    setLoading(true);
    setResultStatus(null);
    setPlayer(null);
    setSearchedName("");

    try {
      const result = await fetchPlayer(trimmed, normalizedEdition);
      setResultStatus(result.status);
      setSearchedName(trimmed);

      if (result.status === "found") {
        setPlayer(result.player);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  async function handleSearch(event) {
    event.preventDefault();
    await runSearch(name, edition);
  }

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 px-6 py-12 font-sans dark:bg-black">
      <main className="mx-auto w-full max-w-lg">
        <SearchModeTabs />
        <h1 className="mb-2 text-3xl font-bold tracking-tight text-black dark:text-zinc-50">
          Live search
        </h1>
        <p className="mb-8 text-zinc-600 dark:text-zinc-400">
          Results update in place as you search. No page reload.
        </p>

        <form onSubmit={handleSearch} className="mb-10 flex flex-wrap gap-2">
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Notch"
            required
            className="min-w-[12rem] flex-1 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-black outline-none ring-emerald-600 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
          />
          <EditionField
            value={edition}
            onChange={(event) => setEdition(normalizeEdition(event.target.value))}
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {loading && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 flex items-center gap-3 rounded-lg border border-zinc-200 bg-white px-4 py-3 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
          >
            <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
            Looking up player...
          </div>
        )}

        {!loading && resultStatus === "error" && <ApiErrorAlert />}

        {!loading && resultStatus === "not_found" && searchedName && (
          <NotFoundAlert name={searchedName} />
        )}

        {!loading && player && (
          <div className="mt-6">
            <PlayerCard player={player} edition={edition} />
          </div>
        )}

        <RecentSearches
          currentName={player ? searchedName : ""}
          currentEdition={edition}
          onSelect={(entry) => runSearch(entry.name, entry.edition)}
        />
      </main>
    </div>
  );
}

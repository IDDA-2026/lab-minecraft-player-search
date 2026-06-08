"use client";

import { useState } from "react";
import SearchForm from "../components/SearchForm";
import PlayerCard from "../components/PlayerCard";

const MAX_RECENT = 5;
const STORAGE_KEY = "mc-recent-searches";

function loadRecent() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

function saveRecent(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

async function fetchPlayer(query, edition, searchType) {
  const endpoint = searchType === "uuid"
    ? `https://mc-api.io/uuid/${query}/${edition}`
    : `https://mc-api.io/profile/${query}/${edition}`;

  const res = await fetch(endpoint);
  if (!res.ok) throw new Error("not_found");
  return res.json();
}

export default function SearchPage() {
  const [player,  setPlayer]  = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);
  const [recent,  setRecent]  = useState(() => loadRecent());

  async function handleSearch(query, edition, searchType) {
    setLoading(true);
    setError(null);
    setPlayer(null);

    try {
      const data = await fetchPlayer(query, edition, searchType);
      setPlayer(data);
      setRecent((prev) => {
        const filtered = prev.filter((r) => r.query !== query || r.edition !== edition);
        const updated = [{ query, edition, searchType }, ...filtered].slice(0, MAX_RECENT);
        saveRecent(updated);
        return updated;
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 px-6 py-16 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col items-center gap-8">

        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-black dark:text-zinc-50">
            Search a player
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Search by username — Java and Bedrock supported.
          </p>
        </div>

        <SearchForm onSearch={handleSearch} loading={loading} />

        {recent.length > 0 && !loading && !player && !error && (
          <div className="w-full">
            <p className="mb-2 text-xs font-medium uppercase tracking-widest text-zinc-400">
              Recent searches
            </p>
            <div className="flex flex-wrap gap-2">
              {recent.map((r) => (
                <button
                  key={`${r.query}-${r.edition}`}
                  onClick={() => handleSearch(r.query, r.edition, r.searchType)}
                  className="rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-sm text-zinc-600 transition-colors hover:border-emerald-500 hover:text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
                >
                  {r.query}
                  <span className="ml-1.5 text-xs text-zinc-400">{r.edition}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Looking up player…
          </p>
        )}

        {error && (
          <div className="flex w-full flex-col items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-8 py-10 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <span className="text-3xl">🔍</span>
            <p className="font-medium text-black dark:text-zinc-50">
              Player not found
            </p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              No Minecraft account matched that username.
            </p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Double-check the username or change the edition and try again.
            </p>
          </div>
        )}

        {player && <PlayerCard player={player} />}

      </main>
    </div>
  );
}
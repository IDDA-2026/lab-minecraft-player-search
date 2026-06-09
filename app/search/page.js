"use client";

import { useState } from "react";

export default function SearchPage() {
  const [name, setName] = useState("");
  const [player, setPlayer] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function doSearch(e) {
    e?.preventDefault?.();
    if (!name.trim()) return;
    setLoading(true);
    setError("");
    setPlayer(null);

    try {
      const res = await fetch(`https://mc-api.io/profile/${encodeURIComponent(name)}/java`);
      if (!res.ok) {
        setError("Player not found");
        setLoading(false);
        return;
      }

      const data = await res.json();
      setPlayer(data);
    } catch (err) {
      setError("Request failed. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 px-6 py-12 dark:bg-black">
      <main className="w-full max-w-2xl">
        <h2 className="mb-4 text-2xl font-semibold">Search for a player</h2>

        <form onSubmit={doSearch} className="flex gap-2">
          <input
            aria-label="Minecraft username"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter username (e.g. Notch)"
            className="flex-1 rounded-md border px-3 py-2"
          />
          <button
            onClick={doSearch}
            type="submit"
            className="rounded-md bg-emerald-600 px-4 py-2 text-white"
          >
            {loading ? "Searching…" : "Search"}
          </button>
        </form>

        <div className="mt-6">
          {error && <div className="text-red-600">{error}</div>}

          {player && (
            <div className="mt-4 flex items-center gap-4 rounded-md border bg-white p-4">
              <img
                src={player.decodedTexture?.textures?.SKIN?.url}
                alt={`${player.name} skin`}
                width={128}
                height={128}
                className="rounded"
              />
              <div>
                <div className="text-lg font-semibold">{player.name}</div>
                <div className="text-sm text-zinc-600">UUID: {player.uuid}</div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

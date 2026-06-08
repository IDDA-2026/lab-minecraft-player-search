"use client";

import { useState } from "react";

export default function SearchPage() {
  const [username, setUsername] = useState("");
  const [edition, setEdition] = useState("java");
  const [playerData, setPlayerData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!username.trim()) return;

    setLoading(true);
    setError(null);
    setPlayerData(null);

    try {
      const response = await fetch(
        `https://mc-api.io/profile/${username.trim()}/${edition}`
      );

      if (!response.ok) {
        throw new Error("Player not found");
      }

      const data = await response.json();
      setPlayerData(data);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 px-6 py-12 dark:bg-black">
      <div className="w-full max-w-md flex flex-col gap-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-black dark:text-zinc-50">
            Find a Player
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Search Minecraft databases by matching exact names.
          </p>
        </div>

        <form onSubmit={handleSearch} className="flex flex-col gap-4">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter username (e.g., Notch)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="flex-1 h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-black focus:border-emerald-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-emerald-500"
            />
            <select
              value={edition}
              onChange={(e) => setEdition(e.target.value)}
              className="h-12 rounded-xl border border-zinc-300 bg-white px-3 text-sm font-medium text-black focus:border-emerald-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-emerald-500"
            >
              <option value="java">Java</option>
              <option value="bedrock">Bedrock</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex h-12 w-full items-center justify-center rounded-xl bg-emerald-600 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {loading && (
          <div className="flex flex-col items-center gap-2 py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-300 border-t-emerald-600" />
            <p className="text-sm text-zinc-500">Contacting API...</p>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center dark:border-red-900/50 dark:bg-red-950/20">
            <p className="text-sm font-medium text-red-800 dark:text-red-400">
              ❌ Player could not be found or does not exist. Check spelling or selected edition!
            </p>
          </div>
        )}

        {playerData && !loading && (
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 flex flex-col items-center gap-6">
            <div className="text-center w-full">
              <h3 className="text-xl font-bold text-black dark:text-zinc-50 truncate">
                {playerData.name}
              </h3>
              <p className="mt-1 text-xs font-mono text-zinc-500 dark:text-zinc-400 break-all select-all bg-zinc-100 dark:bg-zinc-800 p-2 rounded-lg">
                {playerData.uuid}
              </p>
            </div>

            {playerData.decodedTexture?.textures?.SKIN?.url ? (
              <div className="flex flex-col items-center gap-2">
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Skin Texture
                </span>
                <div className="relative group overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800 p-4">
                  <img
                    src={playerData.decodedTexture.textures.SKIN.url}
                    alt={`${playerData.name}'s skin`}
                    className="w-40 h-40 object-contain pixelated"
                    style={{ imageRendering: "pixelated" }}
                  />
                </div>
              </div>
            ) : (
              <p className="text-sm text-zinc-500 italic">No skin rendering found for this profile.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
'use client';

import { useState } from 'react';

export default function SearchPage() {
  const [username, setUsername] = useState('');
  const [edition, setEdition] = useState('java');
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!username.trim()) return;

    setLoading(true);
    setError(null);
    setPlayer(null);

    try {
      const response = await fetch(
        `https://mc-api.io/profile/${encodeURIComponent(username)}/${edition}`
      );

      if (!response.ok) {
        setError(
          `Player "${username}" not found. Please check the name and try again.`
        );
        setLoading(false);
        return;
      }

      const data = await response.json();
      setPlayer(data);
      setError(null);
    } catch (err) {
      setError('Error fetching player data. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 px-6 py-12 font-sans dark:bg-black">
      <main className="mx-auto w-full max-w-2xl">
        <h1 className="mb-8 text-3xl font-bold text-black dark:text-zinc-50">
          Search for a Minecraft Player
        </h1>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="mb-8 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex gap-4">
            <div className="flex-1">
              <label htmlFor="username" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Minecraft Username
              </label>
              <input
                id="username"
                type="text"
                placeholder="e.g., Notch, chosenarchitect"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-4 py-2 text-zinc-900 placeholder-zinc-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-500"
              />
            </div>
            <div>
              <label htmlFor="edition" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Edition
              </label>
              <select
                id="edition"
                value={edition}
                onChange={(e) => setEdition(e.target.value)}
                className="h-[42px] rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
              >
                <option value="java">Java</option>
                <option value="bedrock">Bedrock</option>
              </select>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-emerald-600 py-2 font-medium text-white transition-colors hover:bg-emerald-700 disabled:bg-emerald-400"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {/* Error Message */}
        {error && (
          <div className="mb-8 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-900/30 dark:bg-red-900/10 dark:text-red-400">
            {error}
          </div>
        )}

        {/* Player Results */}
        {player && !loading && (
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex flex-col gap-6 md:flex-row">
              {/* Skin Image */}
              {player.decodedTexture?.textures?.SKIN?.url && (
                <div className="flex-shrink-0">
                  <img
                    src={player.decodedTexture.textures.SKIN.url}
                    alt={`${player.name}'s skin`}
                    className="h-48 w-48 rounded-lg border-2 border-zinc-200 dark:border-zinc-700"
                  />
                </div>
              )}

              {/* Player Info */}
              <div className="flex-1">
                <h2 className="mb-4 text-2xl font-bold text-black dark:text-white">
                  {player.name}
                </h2>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                      UUID
                    </p>
                    <p className="break-all font-mono text-sm text-zinc-700 dark:text-zinc-300">
                      {player.uuid}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                      Edition
                    </p>
                    <p className="capitalize text-zinc-700 dark:text-zinc-300">
                      {edition}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!player && !error && !loading && (
          <div className="rounded-lg border-2 border-dashed border-zinc-300 bg-zinc-50 p-8 text-center dark:border-zinc-700 dark:bg-zinc-900/50">
            <p className="text-zinc-500 dark:text-zinc-400">
              Enter a Minecraft username and click Search to get started.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

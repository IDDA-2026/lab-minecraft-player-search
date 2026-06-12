'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';

export default function SearchPage() {
  const [username, setUsername] = useState('');
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!username.trim()) return;

    setLoading(true);
    setError(false);
    setPlayer(null);

    try {
      const res = await fetch(`/api/player?username=${encodeURIComponent(username.trim())}`);
      
      if (!res.ok) {
        setError(true);
      } else {
        const data = await res.json();
        if (data && data.uuid) {
          setPlayer(data);
        } else {
          setError(true);
        }
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 dark:bg-black">
      <Navbar />
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 font-sans">
        <main className="flex w-full max-w-md flex-col gap-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-black dark:text-zinc-50">
              Search Player
            </h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Enter a Minecraft username to retrieve profile details
            </p>
          </div>

          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              placeholder="e.g., Notch"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="h-12 flex-1 rounded-full border border-zinc-300 bg-white px-5 text-base text-black outline-none focus:border-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="flex h-12 items-center justify-center rounded-full bg-emerald-600 px-6 text-base font-medium text-white transition-colors hover:bg-emerald-700 disabled:bg-emerald-600/50"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </form>

          <div className="min-h-[200px] rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            {player && (
              <div className="flex flex-col items-center gap-4 text-center">
                {player.decodedTexture?.textures?.SKIN?.url ? (
                  <img
                    src={player.decodedTexture.textures.SKIN.url}
                    alt={`${player.name}'s skin`}
                    className="h-32 w-32 object-contain"
                  />
                ) : (
                  <div className="flex h-32 w-32 items-center justify-center rounded bg-zinc-100 text-xs dark:bg-zinc-800">
                    No Skin
                  </div>
                )}
                <div>
                  <h2 className="text-xl font-bold text-black dark:text-zinc-50">
                    {player.name}
                  </h2>
                  <p className="mt-1 break-all text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    {player.uuid}
                  </p>
                </div>
              </div>
            )}

            {error && (
              <div className="flex h-full flex-col items-center justify-center text-center py-8">
                <span className="text-3xl">😕</span>
                <p className="mt-2 text-base font-medium text-zinc-800 dark:text-zinc-200">
                  Player not found
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Check the spelling and try again.
                </p>
              </div>
            )}

            {!player && !error && !loading && (
              <div className="flex h-full items-center justify-center text-center py-12 text-sm text-zinc-400 dark:text-zinc-500">
                Results will appear here
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function SearchPage() {
  const [name, setName] = useState('');
  const [edition, setEdition] = useState('java');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setError('Enter a Minecraft username to search.');
      setResult(null);
      setHasSearched(true);
      return;
    }

    setLoading(true);
    setError('');
    setHasSearched(true);

    try {
      const response = await fetch(
        `https://mc-api.io/profile/${encodeURIComponent(trimmedName)}/${edition}`,
        { cache: 'no-store' }
      );

      if (!response.ok) {
        throw new Error('That player could not be found. Please try another username.');
      }

      const data = await response.json();
      const skinUrl = data?.decodedTexture?.textures?.SKIN?.url ?? null;

      setResult({
        name: data?.name ?? trimmedName,
        uuid: data?.uuid ?? 'Unknown UUID',
        skinUrl,
      });
    } catch (err) {
      setResult(null);
      setError(err.message || 'Something went wrong while searching.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex flex-1 flex-col items-center px-4 py-12 sm:px-6 lg:px-8">
      <section className="w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-8">
        <p className="text-sm uppercase tracking-[0.25em] text-emerald-700 dark:text-emerald-400">
          Search
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
          Find a Minecraft player and view their profile.
        </h1>
        <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
          Enter a username and the app will fetch the profile from mc-api.io. The
          response includes the UUID and the skin image for the selected edition.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 rounded-3xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900/80 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
            <label className="flex-1 text-sm font-medium text-zinc-700 dark:text-zinc-200">
              Username
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                type="text"
                placeholder="Try Notch or jeb_"
                className="mt-2 w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </label>

            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
              Edition
              <select
                value={edition}
                onChange={(event) => setEdition(event.target.value)}
                className="mt-2 rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              >
                <option value="java">Java</option>
                <option value="bedrock">Bedrock</option>
              </select>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-12 items-center justify-center rounded-2xl bg-emerald-600 px-6 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-400"
            >
              {loading ? 'Searching…' : 'Search'}
            </button>
          </div>
        </form>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/80">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Result</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              A valid username will show the player name, UUID, and skin image below.
            </p>

            {loading ? (
              <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-800 dark:text-emerald-300">
                Searching the Minecraft API…
              </div>
            ) : null}

            {!loading && error ? (
              <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-700 dark:border-rose-900/80 dark:bg-rose-950/30 dark:text-rose-200">
                {error}
              </div>
            ) : null}

            {!loading && !error && result ? (
              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
                    Name
                  </p>
                  <p className="mt-1 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                    {result.name}
                  </p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
                    UUID
                  </p>
                  <p className="mt-1 break-all text-base text-zinc-800 dark:text-zinc-200">
                    {result.uuid}
                  </p>
                </div>
              </div>
            ) : null}

            {!loading && !error && !result && hasSearched ? (
              <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                Try a real username like Notch, chosenarchitect, or jeb_.
              </div>
            ) : null}
          </article>

          <article className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/80">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Skin</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              The player’s skin will appear here when the API returns a valid asset.
            </p>

            {result?.skinUrl ? (
              <div className="mt-6 rounded-3xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
                <Image
                  src={result.skinUrl}
                  alt={`${result.name} skin`}
                  width={288}
                  height={288}
                  className="mx-auto rounded-3xl border border-zinc-200 object-contain dark:border-zinc-800"
                />
              </div>
            ) : (
              <div className="mt-6 flex min-h-[18rem] items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-white text-center text-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
                No skin image available yet.
              </div>
            )}
          </article>
        </section>
      </section>
    </main>
  );
}

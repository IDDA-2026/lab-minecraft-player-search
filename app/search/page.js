import Image from "next/image";

async function fetchPlayer(name, edition) {
  const res = await fetch(
    `https://mc-api.io/profile/${encodeURIComponent(name)}/${edition}`,
    { cache: "no-store" }
  );
  if (!res.ok) return null;
  return res.json();
}

export default async function SearchPage({ searchParams }) {
  const { name = "", edition = "java" } = await searchParams;

  const player = name ? await fetchPlayer(name, edition) : null;
  const notFound = name && !player;

  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 dark:bg-black px-6 py-16">
      <div className="w-full max-w-xl">
        <h1 className="text-3xl font-bold text-black dark:text-zinc-50 mb-8">
          Search for a player
        </h1>

        <form method="GET" action="/search" className="flex gap-3 mb-4">
          <input
            type="text"
            name="name"
            defaultValue={name}
            placeholder="e.g. Notch, jeb_"
            autoFocus
            className="flex-1 h-11 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 text-sm text-black dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <select
            name="edition"
            defaultValue={edition}
            className="h-11 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 text-sm text-black dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="java">Java</option>
            <option value="bedrock">Bedrock</option>
          </select>
          <button
            type="submit"
            className="h-11 px-6 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors"
          >
            Search
          </button>
        </form>

        {notFound && (
          <div className="mt-8 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30 p-6 text-center">
            <p className="text-lg font-semibold text-red-700 dark:text-red-400">
              Player not found
            </p>
            <p className="mt-1 text-sm text-red-600 dark:text-red-500">
              No {edition} player named &ldquo;{name}&rdquo; exists. Check the spelling and try
              again.
            </p>
          </div>
        )}

        {player && (
          <div className="mt-8 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 flex gap-6 items-start">
            {player.decodedTexture?.textures?.SKIN?.url && (
              <div className="shrink-0">
                <Image
                  src={player.decodedTexture.textures.SKIN.url}
                  alt={`${player.name} skin`}
                  width={64}
                  height={64}
                  className="rounded image-pixelated"
                  style={{ imageRendering: "pixelated" }}
                  unoptimized
                />
              </div>
            )}
            <div className="min-w-0">
              <p className="text-xl font-bold text-black dark:text-zinc-50">
                {player.name}
              </p>
              <p className="mt-1 text-xs font-mono text-zinc-500 dark:text-zinc-400 break-all">
                {player.uuid}
              </p>
              {player.decodedTexture?.textures?.CAPE?.url && (
                <span className="inline-block mt-3 rounded-full bg-emerald-600/10 border border-emerald-600/30 px-3 py-0.5 text-xs text-emerald-700 dark:text-emerald-400">
                  Has cape
                </span>
              )}
            </div>
          </div>
        )}

        {!name && (
          <p className="mt-6 text-sm text-zinc-400 dark:text-zinc-600">
            Enter a username above and hit Search.
          </p>
        )}
      </div>
    </div>
  );
}

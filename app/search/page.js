import Link from "next/link";

export const metadata = {
  title: "Search | Minecraft Player Search",
  description: "Search Minecraft players using Server Components.",
};

export default async function ServerSearchPage({ searchParams }) {
  // Await searchParams as per Next.js 15/16 conventions
  const resolvedSearchParams = await searchParams;
  const name = resolvedSearchParams.name?.trim() || "";
  const edition = resolvedSearchParams.edition || "java";

  let playerData = null;
  let error = null;

  if (name) {
    try {
      const res = await fetch(
        `https://mc-api.io/profile/${encodeURIComponent(name)}/${encodeURIComponent(edition)}`,
        { cache: "no-store" } // Ensure we don't cache stale profile requests
      );

      if (res.ok) {
        playerData = await res.json();
      } else {
        error = `Player "${name}" not found in ${edition === "java" ? "Java" : "Bedrock"} edition.`;
      }
    } catch (e) {
      error = "Failed to connect to Minecraft API. Please check your connection.";
    }
  }

  const skinUrl = playerData?.decodedTexture?.textures?.SKIN?.url;

  return (
    <div className="flex flex-1 flex-col items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <span className="rounded-full bg-emerald-600/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400">
            Server Component Mode
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            Player Search
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Searches run on the server. Sharing the URL shares the exact search result.
          </p>
        </div>

        {/* Search Form */}
        <form 
          action="/search" 
          method="GET" 
          className="rounded-2xl border border-zinc-200/50 bg-white/50 p-6 shadow-lg backdrop-blur-md dark:border-zinc-800/50 dark:bg-zinc-900/50"
        >
          <div className="flex flex-col gap-4 sm:flex-row">
            {/* Input field */}
            <div className="relative flex-1">
              <input
                type="text"
                name="name"
                defaultValue={name}
                required
                placeholder="Type Minecraft username... (e.g. Notch, jeb_)"
                className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
              />
            </div>

            {/* Edition Selector */}
            <div className="relative flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 dark:border-zinc-800 dark:bg-zinc-950">
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Edition:</span>
              <div className="flex gap-1">
                <label className="cursor-pointer">
                  <input
                    type="radio"
                    name="edition"
                    value="java"
                    defaultChecked={edition === "java"}
                    className="peer sr-only"
                  />
                  <span className="rounded-lg px-2.5 py-1 text-xs font-semibold text-zinc-600 transition-all peer-checked:bg-emerald-600 peer-checked:text-white dark:text-zinc-400 dark:peer-checked:bg-emerald-500">
                    Java
                  </span>
                </label>
                <label className="cursor-pointer">
                  <input
                    type="radio"
                    name="edition"
                    value="bedrock"
                    defaultChecked={edition === "bedrock"}
                    className="peer sr-only"
                  />
                  <span className="rounded-lg px-2.5 py-1 text-xs font-semibold text-zinc-600 transition-all peer-checked:bg-emerald-600 peer-checked:text-white dark:text-zinc-400 dark:peer-checked:bg-emerald-500">
                    Bedrock
                  </span>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-600/10 transition-colors hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 active:scale-[0.98] dark:bg-emerald-500 dark:hover:bg-emerald-600"
            >
              Search
            </button>
          </div>
        </form>

        {/* Results / Empty state */}
        <div className="mt-8">
          {error && (
            <div className="rounded-xl border border-red-200/50 bg-red-50/50 p-5 text-center text-red-800 dark:border-red-900/30 dark:bg-red-950/20 dark:text-red-400">
              <span className="text-2xl">⚠️</span>
              <p className="mt-2 text-sm font-medium">{error}</p>
            </div>
          )}

          {!name && !error && (
            <div className="rounded-xl border border-dashed border-zinc-200 p-12 text-center dark:border-zinc-800">
              <span className="text-4xl">🔍</span>
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                Enter a username above to fetch details from the server.
              </p>
            </div>
          )}

          {playerData && !error && (
            <div className="overflow-hidden rounded-2xl border border-zinc-200/50 bg-white/40 shadow-xl backdrop-blur-md dark:border-zinc-800/50 dark:bg-zinc-950/40">
              {/* Card top banner with minecraft theme pattern */}
              <div className="h-24 bg-gradient-to-r from-emerald-600/20 to-teal-500/20" />
              
              <div className="relative px-6 pb-6 text-center sm:px-8">
                {/* Avatar / Skin block */}
                <div className="mx-auto -mt-12 flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-zinc-800 shadow-md dark:border-zinc-950">
                  {skinUrl ? (
                    <img
                      src={skinUrl}
                      alt={`${playerData.name}'s Skin`}
                      className="h-20 w-20 object-contain image-render-pixelated hover:scale-115 transition-transform duration-200"
                    />
                  ) : (
                    <span className="text-3xl text-zinc-400">👤</span>
                  )}
                </div>

                <h2 className="mt-4 text-2xl font-bold text-zinc-950 dark:text-white">
                  {playerData.name}
                </h2>
                
                {/* Edition tag */}
                <span className="mt-1 inline-block rounded-full bg-zinc-100 px-3 py-0.5 text-xs font-semibold text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
                  {edition === "java" ? "☕ Java Edition" : "🧱 Bedrock Edition"}
                </span>

                {/* Details list */}
                <div className="mt-6 space-y-3 border-t border-zinc-200/50 pt-6 text-left dark:border-zinc-800/50">
                  <div>
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">UUID</span>
                    <p className="mt-1 break-all font-mono text-sm text-zinc-900 dark:text-zinc-100">
                      {playerData.uuid}
                    </p>
                  </div>
                  {skinUrl && (
                    <div>
                      <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Skin URL</span>
                      <a
                        href={skinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block truncate font-mono text-xs text-emerald-600 hover:underline dark:text-emerald-400"
                      >
                        {skinUrl}
                      </a>
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

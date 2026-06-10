"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

export default function ClientSearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // Local state
  const [name, setName] = useState("");
  const [edition, setEdition] = useState("java");
  const [playerData, setPlayerData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);

  // Load search history and check for URL parameters on mount
  useEffect(() => {
    // Load recent searches
    const history = localStorage.getItem("mc_search_history");
    if (history) {
      try {
        setRecentSearches(JSON.parse(history));
      } catch (e) {
        console.error("Failed to parse search history", e);
      }
    }

    // Read URL parameters
    const nameParam = searchParams.get("name") || "";
    const editionParam = searchParams.get("edition") || "java";
    
    if (nameParam) {
      setName(nameParam);
      setEdition(editionParam);
      performSearch(nameParam, editionParam);
    }
  }, [searchParams]);

  // Perform search
  const performSearch = async (searchName, searchEdition) => {
    if (!searchName.trim()) return;

    setLoading(true);
    setError(null);
    setPlayerData(null);

    // Update URL query parameters silently
    const params = new URLSearchParams();
    params.set("name", searchName);
    params.set("edition", searchEdition);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });

    try {
      const res = await fetch(
        `https://mc-api.io/profile/${encodeURIComponent(searchName.trim())}/${encodeURIComponent(searchEdition)}`
      );

      if (res.ok) {
        const data = await res.json();
        setPlayerData(data);
        
        // Add to history
        saveToHistory(searchName.trim(), searchEdition);
      } else {
        setError(`Player "${searchName}" not found in ${searchEdition === "java" ? "Java" : "Bedrock"} edition.`);
      }
    } catch (e) {
      setError("Failed to connect to Minecraft API. Please check your network.");
    } finally {
      setLoading(false);
    }
  };

  // Save successful search to history
  const saveToHistory = (searchName, searchEdition) => {
    setRecentSearches((prev) => {
      // Filter out duplicate entries of same name/edition
      const filtered = prev.filter(
        (item) => !(item.name.toLowerCase() === searchName.toLowerCase() && item.edition === searchEdition)
      );
      const updated = [{ name: searchName, edition: searchEdition }, ...filtered].slice(0, 5);
      localStorage.setItem("mc_search_history", JSON.stringify(updated));
      return updated;
    });
  };

  // Clear history
  const clearHistory = () => {
    setRecentSearches([]);
    localStorage.removeItem("mc_search_history");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    performSearch(name, edition);
  };

  const skinUrl = playerData?.decodedTexture?.textures?.SKIN?.url;

  return (
    <div className="flex flex-1 flex-col items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <span className="rounded-full bg-teal-600/10 px-3 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-400/10 dark:text-teal-400">
            Client Component Mode
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            Player Search
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Searches run instantly in the browser. Supports interactive features like search history.
          </p>
        </div>

        {/* Search Form */}
        <form 
          onSubmit={handleSubmit}
          className="rounded-2xl border border-zinc-200/50 bg-white/50 p-6 shadow-lg backdrop-blur-md dark:border-zinc-800/50 dark:bg-zinc-900/50"
        >
          <div className="flex flex-col gap-4 sm:flex-row">
            {/* Input field */}
            <div className="relative flex-1">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Type Minecraft username... (e.g. Notch, jeb_)"
                className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
              />
            </div>

            {/* Edition Selector */}
            <div className="relative flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 dark:border-zinc-800 dark:bg-zinc-950">
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Edition:</span>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => setEdition("java")}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                    edition === "java"
                      ? "bg-emerald-600 text-white dark:bg-emerald-500"
                      : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  Java
                </button>
                <button
                  type="button"
                  onClick={() => setEdition("bedrock")}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                    edition === "bedrock"
                      ? "bg-emerald-600 text-white dark:bg-emerald-500"
                      : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  Bedrock
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-600/10 transition-colors hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none dark:bg-emerald-500 dark:hover:bg-emerald-600"
            >
              Search
            </button>
          </div>
        </form>

        {/* History Component */}
        {recentSearches.length > 0 && (
          <div className="flex flex-col gap-2 rounded-xl border border-zinc-200/50 bg-white/20 p-4 dark:border-zinc-800/50 dark:bg-zinc-950/20">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Recent Searches</span>
              <button 
                type="button" 
                onClick={clearHistory}
                className="text-xs text-red-500 hover:text-red-650 hover:underline dark:text-red-400"
              >
                Clear History
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((item, index) => (
                <button
                  key={`${item.name}-${item.edition}-${index}`}
                  onClick={() => {
                    setName(item.name);
                    setEdition(item.edition);
                    performSearch(item.name, item.edition);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 shadow-sm transition-all hover:bg-zinc-50 dark:border-zinc-850 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-850"
                >
                  <span>{item.name}</span>
                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500">
                    ({item.edition === "java" ? "Java" : "Bed"})
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results / Empty / Loading states */}
        <div className="mt-8">
          {loading && (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-200/50 bg-white/40 p-12 text-center shadow-xl dark:border-zinc-800/50 dark:bg-zinc-950/40">
              <svg 
                className="h-10 w-10 animate-spin text-emerald-600 dark:text-emerald-500" 
                xmlns="http://www.w3.org/2050/svg" 
                fill="none" 
                viewBox="0 0 24 24"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <p className="mt-4 text-sm font-semibold text-zinc-700 dark:text-zinc-300">Searching Minecraft API...</p>
            </div>
          )}

          {error && !loading && (
            <div className="rounded-xl border border-red-200/50 bg-red-50/50 p-5 text-center text-red-800 dark:border-red-900/30 dark:bg-red-950/20 dark:text-red-400">
              <span className="text-2xl">⚠️</span>
              <p className="mt-2 text-sm font-medium">{error}</p>
            </div>
          )}

          {!playerData && !error && !loading && (
            <div className="rounded-xl border border-dashed border-zinc-200 p-12 text-center dark:border-zinc-800">
              <span className="text-4xl">🔍</span>
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                Enter a username above to search live in the browser.
              </p>
            </div>
          )}

          {playerData && !error && !loading && (
            <div className="overflow-hidden rounded-2xl border border-zinc-200/50 bg-white/40 shadow-xl backdrop-blur-md dark:border-zinc-800/50 dark:bg-zinc-950/40">
              {/* Card top banner with minecraft theme pattern */}
              <div className="h-24 bg-gradient-to-r from-teal-600/20 to-emerald-500/20" />
              
              <div className="relative px-6 pb-6 text-center sm:px-8">
                {/* Avatar / Skin block */}
                <div className="mx-auto -mt-12 flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-zinc-800 shadow-md dark:border-zinc-950">
                  {skinUrl ? (
                    <img
                      src={skinUrl}
                      alt={`${playerData.name}'s Skin`}
                      className="h-20 w-20 object-contain image-render-pixelated hover:scale-115 transition-transform duration-200"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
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

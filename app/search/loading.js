import SearchModeTabs from "../components/SearchModeTabs";

export default function SearchLoading() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 px-6 py-12 font-sans dark:bg-black">
      <main className="mx-auto w-full max-w-lg">
        <SearchModeTabs />
        <h1 className="mb-2 text-3xl font-bold tracking-tight text-black dark:text-zinc-50">
          Search players
        </h1>
        <p className="mb-8 text-zinc-600 dark:text-zinc-400">
          Enter a Minecraft username to look up their profile.
        </p>

        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white px-4 py-3 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
        >
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
          Looking up player...
        </div>
      </main>
    </div>
  );
}

export const metadata = {
  title: "About | Minecraft Player Search",
  description: "Learn more about the Next.js navigation lab and player search API.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl rounded-2xl border border-zinc-200/50 bg-white/40 p-8 shadow-xl shadow-zinc-200/20 backdrop-blur-md transition-all dark:border-zinc-800/50 dark:bg-zinc-950/40 dark:shadow-none">
        
        <h1 className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl dark:from-emerald-400 dark:to-teal-300">
          About Minecraft Lookup
        </h1>
        
        <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
          This project is a Next.js (App Router) exploration focusing on route navigation, 
          layout persistence, and data fetching strategies. By searching Minecraft player profiles, 
          it showcases the differences and trade-offs between rendering in the browser (Client Components) 
          versus rendering on the server (Server Components).
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {/* Card 1: Server Components */}
          <div className="rounded-xl border border-zinc-200/50 bg-zinc-50/50 p-5 dark:border-zinc-850 dark:bg-zinc-900/50">
            <div className="flex items-center gap-2">
              <span className="text-xl">🖥️</span>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Server Fetching</h2>
            </div>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Fetched directly on the server. Navigating to <code>/search?name=jeb_</code> renders the profile 
              before returning HTML, resulting in a shareable, bookmarkable URL with zero client-side layout shifts.
            </p>
          </div>

          {/* Card 2: Client Components */}
          <div className="rounded-xl border border-zinc-200/50 bg-zinc-50/50 p-5 dark:border-zinc-850 dark:bg-zinc-900/50">
            <div className="flex items-center gap-2">
              <span className="text-xl">⚡</span>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Client Fetching</h2>
            </div>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Fetched in-browser. Updates are instant and hot-reload in-place without page transitions. 
              Enables client-only features like <code>localStorage</code>-based search history.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-zinc-200/50 pt-8 dark:border-zinc-800/50">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">API Credit</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            All profile information, UUID resolutions, and skins are retrieved in real-time from the excellent, 
            free Minecraft API service provided by{" "}
            <a 
              href="https://mc-api.io" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-medium text-emerald-600 underline transition-colors hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              mc-api.io
            </a>.
          </p>
        </div>

      </div>
    </div>
  );
}

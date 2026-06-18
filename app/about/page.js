export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 dark:bg-black px-6 py-16">
      <div className="w-full max-w-xl">
        <h1 className="text-3xl font-bold text-black dark:text-zinc-50 mb-6">
          About
        </h1>

        <div className="prose prose-zinc dark:prose-invert max-w-none space-y-4 text-zinc-600 dark:text-zinc-400 leading-7">
          <p>
            <strong className="text-black dark:text-zinc-100">Minecraft Player Search</strong> lets
            you look up any Minecraft account by username. Type a name, hit
            Search, and instantly see the player&apos;s display name, UUID, and skin
            texture — for both Java and Bedrock editions.
          </p>
          <p>
            Player data is fetched live from{" "}
            <span className="font-mono text-sm bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">
              mc-api.io
            </span>
            , a free, public Minecraft API that requires no authentication. All
            credit for the profile and skin data goes to that service.
          </p>
          <p>
            This app was built as a Next.js App Router lab, exploring server
            components, file-system routing, and client-side navigation with{" "}
            <code className="text-sm bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">
              &lt;Link&gt;
            </code>
            .
          </p>
        </div>

        <div className="mt-10 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <p className="text-xs text-zinc-500 dark:text-zinc-500 font-mono">
            Data source:{" "}
            <span className="text-emerald-600 dark:text-emerald-400">mc-api.io</span>
            {" · "}No API key required{" · "}~500 requests / day (free tier)
          </p>
        </div>
      </div>
    </div>
  );
}

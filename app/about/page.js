export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 px-6 py-12 font-sans dark:bg-black">
      <main className="mx-auto w-full max-w-2xl">
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-black dark:text-zinc-50">
          About
        </h1>

        <div className="space-y-4 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          <p>
            Minecraft Player Search is a small Next.js app that lets you look up
            any Minecraft player by their username. Type a name on the Search page
            and you will see their display name, UUID, and skin texture.
          </p>
          <p>
            Player data is provided by the free{" "}
            <a
              href="https://mc-api.io"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-emerald-600 underline underline-offset-2 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              mc-api.io
            </a>{" "}
            API. No API key is required.
          </p>
          <p>
            This project is a navigation lab: it demonstrates client-side routing
            with a shared navbar, server-side data fetching via URL search
            parameters, and a live client-side search page for instant in-place
            results.
          </p>
          <p>
            You can switch between Java and Bedrock editions, see a loading state
            while lookups run, and revisit recent searches stored in your browser.
          </p>
        </div>
      </main>
    </div>
  );
}

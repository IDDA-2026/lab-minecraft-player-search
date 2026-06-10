export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 px-6 py-12 font-sans dark:bg-black">
      <main className="mx-auto w-full max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-black dark:text-zinc-50">
          About
        </h1>

        <div className="mt-8 space-y-4 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          <p>
            Minecraft Player Search is a small Next.js app that lets you look up
            any Minecraft player by username. Enter a name on the search page to
            see their profile, UUID, and skin image.
          </p>
          <p>
            Player data is fetched from the public{" "}
            <a
              href="https://mc-api.io"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-emerald-700 underline underline-offset-4 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              mc-api.io
            </a>{" "}
            API. No API key is required.
          </p>
          <p>
            This project is a navigation lab: it uses a shared navbar, client-side
            routing with Next.js links, and server-side search via URL query
            parameters.
          </p>
        </div>
      </main>
    </div>
  );
}

export default function About() {
  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 px-6 py-24 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col gap-8">
        <h1 className="text-4xl font-bold tracking-tight text-black sm:text-5xl dark:text-zinc-50">
          About
        </h1>

        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Minecraft Player Search is a small Next.js app that lets you look up
          any Minecraft player by username. Enter a name on the Search page and
          see their profile, UUID, and skin image.
        </p>

        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Player data is provided by{" "}
          <a
            href="https://mc-api.io"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-emerald-600 underline underline-offset-4 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
          >
            mc-api.io
          </a>
          , a free public API for Minecraft profile lookups.
        </p>
      </main>
    </div>
  );
}

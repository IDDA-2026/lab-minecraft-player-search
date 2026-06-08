export default function AboutPage() {
  return (
    <main className="flex flex-1 justify-center px-6 py-12">
      <section className="w-full max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
          About
        </p>
        <h1 className="mt-2 text-3xl font-bold text-zinc-950 dark:text-white">
          A tiny Minecraft player search lab
        </h1>
        <p className="mt-5 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          This app demonstrates Next.js App Router navigation with a shared
          navbar, multiple routes, and server-side data fetching from a public
          API. Search for a player to see their current profile name, UUID, and
          skin texture.
        </p>
        <p className="mt-5 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Player data is provided by{" "}
          <a
            href="https://mc-api.io"
            className="font-semibold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400"
          >
            mc-api.io
          </a>
          , a free Minecraft API that does not require an API key for this lab.
        </p>
      </section>
    </main>
  );
}

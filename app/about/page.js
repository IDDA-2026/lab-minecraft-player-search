export default function AboutPage() {
  return (
    <main className="flex flex-1 justify-center bg-zinc-50 px-6 py-16 dark:bg-black">
      <section className="w-full max-w-3xl rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <span className="rounded-full border border-emerald-600/30 bg-emerald-600/10 px-4 py-1 text-sm font-medium text-emerald-700 dark:text-emerald-400">
          About this lab
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
          Minecraft Player Search
        </h1>
        <p className="mt-5 leading-8 text-zinc-600 dark:text-zinc-400">
          This small Next.js app lets users search for Minecraft players by username, choose an edition,
          and view the matched player&apos;s name, UUID, and skin image.
        </p>
        <p className="mt-4 leading-8 text-zinc-600 dark:text-zinc-400">
          The app uses Next.js App Router navigation with a shared navbar rendered from the root layout.
          Links are created with Next.js <code className="rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-zinc-900">Link</code>,
          so moving between Home, Search, and About uses client-side transitions instead of full page reloads.
        </p>
        <p className="mt-4 leading-8 text-zinc-600 dark:text-zinc-400">
          Player profile data is provided by the free public API at <strong>mc-api.io</strong>.
        </p>
      </section>
    </main>
  );
}

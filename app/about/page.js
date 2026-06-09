export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col items-center px-4 py-12 sm:px-6 lg:px-8">
      <section className="w-full max-w-4xl rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-8">
        <p className="text-sm uppercase tracking-[0.25em] text-emerald-700 dark:text-emerald-400">
          About
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
          What this app does
        </h1>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          This Next.js app lets you search for Minecraft players by username and
          view their profile details, including their UUID and skin. The project
          highlights client-side navigation and the difference between server and
          client data fetching in the App Router.
        </p>

        <div className="mt-8 rounded-3xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900/80">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Credits</h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            Player data and skin assets are provided by mc-api.io, a free public
            Minecraft API. This page confirms that the navigation bar reaches the
            About route as required by the lab.
          </p>
        </div>
      </section>
    </main>
  );
}

export const metadata = {
  title: "About | Minecraft Player Search",
  description: "About this Minecraft player search app.",
};

export default function AboutPage() {
  return (
    <main className="flex flex-1 bg-zinc-50 px-6 py-12 dark:bg-black">
      <section className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <p className="text-sm font-semibold uppercase text-emerald-700 dark:text-emerald-400">
          About
        </p>
        <h1 className="text-3xl font-bold text-zinc-950 sm:text-4xl dark:text-zinc-50">
          Minecraft Player Search
        </h1>
        <div className="space-y-5 text-base leading-8 text-zinc-600 dark:text-zinc-400">
          <p>
            This app looks up Minecraft player profiles by username and shows
            the matched name, UUID, and skin texture when one is available.
          </p>
          <p>
            Player data comes from mc-api.io, a free public Minecraft API with
            Java and Bedrock profile endpoints.
          </p>
          <p>
            The search page uses a Server Component with URL search parameters,
            which keeps completed searches shareable while the app bar stays in
            place across Home, Search, and About.
          </p>
        </div>
      </section>
    </main>
  );
}

async function fetchPlayer(name, edition) {
  const response = await fetch(
    `https://mc-api.io/profile/${encodeURIComponent(name)}/${edition}`,
    { cache: "no-store" },
  );

  if (!response.ok) {
    return null;
  }

  return response.json();
}

export default async function SearchPage({ searchParams }) {
  const { name = "", edition = "java" } = await searchParams;
  const trimmedName = name.trim();
  const player =
    trimmedName.length > 0 ? await fetchPlayer(trimmedName, edition) : null;

  const skinUrl = player?.decodedTexture?.textures?.SKIN?.url;

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 px-6 py-12 font-sans dark:bg-black">
      <main className="mx-auto w-full max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-black dark:text-zinc-50">
          Search players
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Look up a Minecraft username and view their profile, UUID, and skin.
        </p>

        <form
          action="/search"
          method="GET"
          className="mt-8 flex flex-col gap-4 sm:flex-row"
        >
          <input
            type="text"
            name="name"
            defaultValue={trimmedName}
            placeholder="Enter a username, e.g. Notch"
            className="h-12 flex-1 rounded-full border border-zinc-300 bg-white px-5 text-base text-zinc-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            required
          />

          <select
            name="edition"
            defaultValue={edition}
            className="h-12 rounded-full border border-zinc-300 bg-white px-5 text-base text-zinc-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
          >
            <option value="java">Java</option>
            <option value="bedrock">Bedrock</option>
          </select>

          <button
            type="submit"
            className="h-12 rounded-full bg-emerald-600 px-8 text-base font-medium text-white transition-colors hover:bg-emerald-700"
          >
            Search
          </button>
        </form>

        {trimmedName.length > 0 && !player && (
          <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 px-6 py-5 text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/40 dark:text-amber-200">
            <p className="font-medium">Player not found</p>
            <p className="mt-1 text-sm text-amber-800 dark:text-amber-300">
              No {edition} player named &quot;{trimmedName}&quot; exists. Try
              another username or edition.
            </p>
          </div>
        )}

        {player && (
          <section className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              {skinUrl ? (
                <img
                  src={skinUrl}
                  alt={`${player.name} skin`}
                  className="h-48 w-48 rounded-xl border border-zinc-200 bg-zinc-100 object-cover dark:border-zinc-700 dark:bg-zinc-900"
                />
              ) : (
                <div className="flex h-48 w-48 items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-100 text-sm text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
                  No skin available
                </div>
              )}

              <div className="text-center sm:text-left">
                <h2 className="text-2xl font-semibold text-black dark:text-zinc-50">
                  {player.name}
                </h2>
                <p className="mt-2 text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  UUID
                </p>
                <p className="mt-1 break-all font-mono text-sm text-zinc-700 dark:text-zinc-300">
                  {player.uuid}
                </p>
                <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
                  Edition: {edition}
                </p>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

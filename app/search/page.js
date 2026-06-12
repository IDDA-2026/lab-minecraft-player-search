import Image from "next/image";

async function getPlayer(name, edition) {
  if (!name) {
    return null;
  }

  const response = await fetch(
    `https://mc-api.io/profile/${encodeURIComponent(name)}/${edition}`,
    { cache: "no-store" },
  );

  if (!response.ok) {
    return { error: "not-found" };
  }

  return response.json();
}

function cleanParam(value) {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  return value ?? "";
}

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const name = cleanParam(params.name).trim();
  const editionParam = cleanParam(params.edition);
  const edition = editionParam === "bedrock" ? "bedrock" : "java";
  const player = await getPlayer(name, edition);
  const skinUrl = player?.decodedTexture?.textures?.SKIN?.url;

  return (
    <main className="flex flex-1 justify-center px-6 py-12">
      <div className="w-full max-w-4xl">
        <section className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
            Player lookup
          </p>
          <h1 className="mt-2 text-3xl font-bold text-zinc-950 dark:text-white">
            Search for a Minecraft player
          </h1>
          <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
            This page uses a Server Component and URL query params, so every
            search renders on the server and can be shared.
          </p>
        </section>

        <form className="grid gap-4 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm sm:grid-cols-[1fr_auto_auto] dark:border-zinc-800 dark:bg-zinc-950">
          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Username
            </span>
            <input
              name="name"
              type="text"
              defaultValue={name}
              placeholder="Notch"
              className="h-11 rounded-md border border-zinc-300 bg-white px-4 text-zinc-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Edition
            </span>
            <select
              name="edition"
              defaultValue={edition}
              className="h-11 rounded-md border border-zinc-300 bg-white px-4 text-zinc-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
            >
              <option value="java">Java</option>
              <option value="bedrock">Bedrock</option>
            </select>
          </label>

          <button className="h-11 self-end rounded-md bg-emerald-600 px-6 font-medium text-white transition-colors hover:bg-emerald-700">
            Search
          </button>
        </form>

        <section className="mt-8 min-h-64 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          {!name ? (
            <div className="flex h-52 flex-col items-center justify-center text-center">
              <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">
                Start with a username
              </h2>
              <p className="mt-2 max-w-md text-zinc-600 dark:text-zinc-400">
                Try Notch, chosenarchitect, or jeb_ to see a real profile and
                skin.
              </p>
            </div>
          ) : player?.error ? (
            <div className="flex h-52 flex-col items-center justify-center text-center">
              <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">
                No player found
              </h2>
              <p className="mt-2 max-w-md text-zinc-600 dark:text-zinc-400">
                We could not find a {edition} player named &quot;{name}&quot;.
                Check the spelling or try another edition.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-[180px_1fr] md:items-center">
              <div className="flex aspect-square items-center justify-center rounded-lg bg-zinc-100 p-6 dark:bg-zinc-900">
                {skinUrl ? (
                  <Image
                    src={skinUrl}
                    alt={`${player.name} skin texture`}
                    width={128}
                    height={128}
                    className="h-full w-full object-contain [image-rendering:pixelated]"
                  />
                ) : (
                  <span className="text-sm text-zinc-500">No skin image</span>
                )}
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                  {edition} profile
                </p>
                <h2 className="mt-2 text-3xl font-bold text-zinc-950 dark:text-white">
                  {player.name}
                </h2>
                <dl className="mt-5 space-y-3">
                  <div>
                    <dt className="text-sm font-medium text-zinc-500">UUID</dt>
                    <dd className="mt-1 break-all font-mono text-sm text-zinc-800 dark:text-zinc-200">
                      {player.uuid}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

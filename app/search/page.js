import Form from "next/form";
import Image from "next/image";

const editions = ["java", "bedrock"];

async function getPlayerProfile(name, edition) {
  const url = `https://mc-api.io/profile/${encodeURIComponent(name)}/${edition}`;

  try {
    const response = await fetch(url, { cache: "no-store" });

    if (!response.ok) {
      return { status: "not-found" };
    }

    const profile = await response.json();

    return { status: "found", profile };
  } catch {
    return { status: "error" };
  }
}

function firstParam(value) {
  return Array.isArray(value) ? value[0] : value;
}

export const metadata = {
  title: "Search | Minecraft Player Search",
  description: "Search Minecraft player profiles by username.",
};

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const name = (firstParam(params.name) || "").trim();
  const selectedEdition = editions.includes(firstParam(params.edition))
    ? firstParam(params.edition)
    : "java";
  const result = name ? await getPlayerProfile(name, selectedEdition) : null;
  const skinUrl =
    result?.status === "found"
      ? result.profile?.decodedTexture?.textures?.SKIN?.url
      : null;

  return (
    <main className="flex flex-1 bg-zinc-50 px-6 py-10 dark:bg-black">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <section className="flex flex-col gap-4">
          <p className="text-sm font-semibold uppercase text-emerald-700 dark:text-emerald-400">
            Server-rendered lookup
          </p>
          <h1 className="text-3xl font-bold text-zinc-950 sm:text-4xl dark:text-zinc-50">
            Search Minecraft Players
          </h1>
          <p className="max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
            Results are fetched on the server from the URL query, so a completed
            search can be shared or revisited.
          </p>
        </section>

        <Form
          action="/search"
          className="grid gap-4 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm sm:grid-cols-[1fr_auto_auto] dark:border-zinc-800 dark:bg-zinc-950"
        >
          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Username
            </span>
            <input
              name="name"
              defaultValue={name}
              placeholder="Notch"
              autoComplete="off"
              className="h-12 rounded-md border border-zinc-300 bg-white px-4 text-base text-zinc-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Edition
            </span>
            <select
              name="edition"
              defaultValue={selectedEdition}
              className="h-12 rounded-md border border-zinc-300 bg-white px-4 text-base capitalize text-zinc-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            >
              {editions.map((edition) => (
                <option key={edition} value={edition}>
                  {edition}
                </option>
              ))}
            </select>
          </label>

          <button
            type="submit"
            className="h-12 self-end rounded-md bg-emerald-600 px-6 text-base font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2 dark:focus:ring-offset-zinc-950"
          >
            Search
          </button>
        </Form>

        <section className="min-h-72 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          {!name ? (
            <div className="flex h-full min-h-56 items-center justify-center text-center text-zinc-500 dark:text-zinc-400">
              Try Notch, chosenarchitect, or jeb_.
            </div>
          ) : result.status === "found" ? (
            <div className="grid gap-6 md:grid-cols-[180px_1fr]">
              <div className="flex aspect-square items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 p-4 dark:border-zinc-800 dark:bg-zinc-900">
                {skinUrl ? (
                  <Image
                    src={skinUrl}
                    alt={`${result.profile.name || name} skin`}
                    width={128}
                    height={128}
                    className="h-full w-full object-contain [image-rendering:pixelated]"
                  />
                ) : (
                  <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
                    No skin image available.
                  </p>
                )}
              </div>

              <div className="flex flex-col justify-center gap-5">
                <div>
                  <p className="text-sm font-semibold uppercase text-zinc-500 dark:text-zinc-400">
                    Player
                  </p>
                  <h2 className="break-words text-3xl font-bold text-zinc-950 dark:text-zinc-50">
                    {result.profile.name || name}
                  </h2>
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase text-zinc-500 dark:text-zinc-400">
                    UUID
                  </p>
                  <p className="break-all font-mono text-sm text-zinc-700 dark:text-zinc-300">
                    {result.profile.uuid || "Unavailable"}
                  </p>
                </div>
              </div>
            </div>
          ) : result.status === "not-found" ? (
            <div className="flex min-h-56 flex-col items-center justify-center gap-3 text-center">
              <h2 className="text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                No player found
              </h2>
              <p className="max-w-md text-zinc-600 dark:text-zinc-400">
                We could not find a {selectedEdition} profile named &quot;{name}&quot;.
                Check the spelling and try again.
              </p>
            </div>
          ) : (
            <div className="flex min-h-56 flex-col items-center justify-center gap-3 text-center">
              <h2 className="text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                Search unavailable
              </h2>
              <p className="max-w-md text-zinc-600 dark:text-zinc-400">
                The profile service could not be reached. Please try again in a
                moment.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

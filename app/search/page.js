const API_BASE_URL = "https://mc-api.io";

async function getPlayerProfile(name, edition) {
  if (!name) {
    return null;
  }

  try {
    const response = await fetch(
      `${API_BASE_URL}/profile/${encodeURIComponent(name)}/${edition}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      return { error: "not-found" };
    }

    return await response.json();
  } catch {
    return { error: "network" };
  }
}

function ResultCard({ profile }) {
  if (!profile) {
    return (
      <div className="rounded-3xl border border-dashed border-zinc-300 bg-white p-8 text-center shadow-sm dark:border-zinc-700 dark:bg-zinc-950">
        <p className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
          Start by searching for a Minecraft username.
        </p>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Try Notch, chosenarchitect, or jeb_.
        </p>
      </div>
    );
  }

  if (profile.error === "not-found") {
    return (
      <div className="rounded-3xl border border-amber-300 bg-amber-50 p-8 text-center shadow-sm dark:border-amber-800 dark:bg-amber-950/30">
        <p className="text-lg font-semibold text-amber-900 dark:text-amber-200">
          Player not found.
        </p>
        <p className="mt-2 text-amber-800 dark:text-amber-300">
          Check the spelling, try another username, or switch editions.
        </p>
      </div>
    );
  }

  if (profile.error === "network") {
    return (
      <div className="rounded-3xl border border-red-300 bg-red-50 p-8 text-center shadow-sm dark:border-red-800 dark:bg-red-950/30">
        <p className="text-lg font-semibold text-red-900 dark:text-red-200">
          Something went wrong.
        </p>
        <p className="mt-2 text-red-800 dark:text-red-300">
          The Minecraft API could not be reached. Please try again later.
        </p>
      </div>
    );
  }

  const skinUrl = profile?.decodedTexture?.textures?.SKIN?.url?.replace(/^http:/, "https:");

  return (
    <div className="grid gap-8 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm md:grid-cols-[220px_1fr] dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-center rounded-2xl bg-zinc-100 p-6 dark:bg-zinc-900">
        {skinUrl ? (
          <img
            src={skinUrl}
            alt={`${profile.name}'s Minecraft skin`}
            className="h-48 w-48 rounded-xl object-contain [image-rendering:pixelated]"
          />
        ) : (
          <div className="grid h-48 w-48 place-items-center rounded-xl border border-dashed border-zinc-300 text-center text-sm text-zinc-500 dark:border-zinc-700">
            No skin image found
          </div>
        )}
      </div>

      <div className="flex flex-col justify-center">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">
          Player profile
        </p>
        <h2 className="mt-3 text-3xl font-bold text-zinc-950 dark:text-zinc-50">
          {profile.name}
        </h2>
        <div className="mt-6 rounded-2xl bg-zinc-50 p-5 dark:bg-zinc-900">
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">UUID</p>
          <p className="mt-2 break-all font-mono text-sm text-zinc-900 dark:text-zinc-100">
            {profile.uuid || "No UUID returned"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const name = typeof params?.name === "string" ? params.name.trim() : "";
  const edition = params?.edition === "bedrock" ? "bedrock" : "java";
  const profile = await getPlayerProfile(name, edition);

  return (
    <main className="flex flex-1 justify-center bg-zinc-50 px-6 py-12 dark:bg-black">
      <section className="w-full max-w-4xl">
        <div className="mb-8 text-center">
          <span className="rounded-full border border-emerald-600/30 bg-emerald-600/10 px-4 py-1 text-sm font-medium text-emerald-700 dark:text-emerald-400">
            Server Component search
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            Search Minecraft players
          </h1>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">
            This page fetches on the server from the URL query, so searched profiles are shareable.
          </p>
        </div>

        <form className="mb-8 grid gap-3 rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm sm:grid-cols-[1fr_160px_auto] dark:border-zinc-800 dark:bg-zinc-950">
          <label className="sr-only" htmlFor="name">
            Minecraft username
          </label>
          <input
            id="name"
            name="name"
            type="text"
            defaultValue={name}
            placeholder="Enter username, e.g. Notch"
            className="h-12 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-zinc-800 dark:bg-zinc-900"
          />

          <label className="sr-only" htmlFor="edition">
            Edition
          </label>
          <select
            id="edition"
            name="edition"
            defaultValue={edition}
            className="h-12 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <option value="java">Java</option>
            <option value="bedrock">Bedrock</option>
          </select>

          <button className="h-12 rounded-2xl bg-emerald-600 px-6 font-semibold text-white transition-colors hover:bg-emerald-700">
            Search
          </button>
        </form>

        <ResultCard profile={profile} />
      </section>
    </main>
  );
}

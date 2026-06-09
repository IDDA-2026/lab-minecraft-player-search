import ApiErrorAlert from "../components/ApiErrorAlert";
import EditionField from "../components/EditionField";
import NotFoundAlert from "../components/NotFoundAlert";
import PlayerCard from "../components/PlayerCard";
import RecentSearches from "../components/RecentSearches";
import SearchModeTabs from "../components/SearchModeTabs";
import { fetchPlayer, normalizeEdition } from "../lib/minecraft";

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const name = typeof params?.name === "string" ? params.name.trim() : "";
  const edition = normalizeEdition(params?.edition);
  const result = name ? await fetchPlayer(name, edition) : null;
  const player = result?.status === "found" ? result.player : null;

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 px-6 py-12 font-sans dark:bg-black">
      <main className="mx-auto w-full max-w-lg">
        <SearchModeTabs />
        <h1 className="mb-2 text-3xl font-bold tracking-tight text-black dark:text-zinc-50">
          Search players
        </h1>
        <p className="mb-8 text-zinc-600 dark:text-zinc-400">
          Enter a Minecraft username. Each search updates the URL so you can share
          it.
        </p>

        <form action="/search" method="GET" className="mb-10 flex flex-wrap gap-2">
          <input
            type="text"
            name="name"
            defaultValue={name}
            placeholder="e.g. Notch"
            required
            className="min-w-[12rem] flex-1 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-black outline-none ring-emerald-600 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
          />
          <EditionField defaultValue={edition} />
          <button
            type="submit"
            className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
          >
            Search
          </button>
        </form>

        {name && result?.status === "error" && <ApiErrorAlert />}

        {name && result?.status === "not_found" && <NotFoundAlert name={name} />}

        {player && (
          <div className="mt-6">
            <PlayerCard player={player} edition={edition} />
          </div>
        )}

        <RecentSearches
          currentName={player ? name : ""}
          currentEdition={edition}
          basePath="/search"
        />
      </main>
    </div>
  );
}

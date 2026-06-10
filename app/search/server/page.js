import Link from "next/link";
import PlayerCard from "../components/PlayerCard";
import { feedbackMessages } from "../components/SearchFeedback";
import { fieldClassName } from "../components/fieldStyles";
import { fetchPlayerProfile } from "../lib/fetchPlayerProfile";

export default async function SearchServerPage({ searchParams }) {
  const params = await searchParams;
  const name = typeof params?.name === "string" ? params.name.trim() : "";
  const edition = params?.edition === "bedrock" ? "bedrock" : "java";

  let status = "idle";
  let player = null;

  if (name) {
    try {
      const result = await fetchPlayerProfile(name, edition);

      if (!result.ok) {
        status = "not-found";
      } else {
        player = result.data;
        status = "success";
      }
    } catch {
      status = "error";
    }
  }

  const feedback = feedbackMessages[status];

  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 px-6 py-24 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col gap-10">
        <header className="flex flex-col gap-3">
          <h1 className="text-4xl font-bold tracking-tight text-black sm:text-5xl dark:text-zinc-50">
            Search (Server)
          </h1>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Submit a name to search on the server. The query lives in the URL,
            so results are shareable.
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-500">
            <Link
              href="/search"
              className="font-medium text-emerald-600 underline underline-offset-4 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              Try the live client version
            </Link>
          </p>
        </header>

        <form
          action="/search/server"
          method="get"
          className="flex flex-col gap-4 sm:flex-row"
        >
          <input
            type="search"
            name="name"
            defaultValue={name}
            placeholder="e.g. Notch"
            autoComplete="off"
            aria-label="Minecraft player name"
            className={`${fieldClassName} w-full`}
          />
          <select
            name="edition"
            defaultValue={edition}
            aria-label="Minecraft edition"
            className={`${fieldClassName} edition-select w-full cursor-pointer appearance-none sm:w-36`}
          >
            <option value="java">Java</option>
            <option value="bedrock">Bedrock</option>
          </select>
          <button
            type="submit"
            className="h-12 shrink-0 rounded-2xl bg-emerald-600 px-8 text-base font-bold text-white transition-colors hover:bg-emerald-700"
          >
            Search
          </button>
        </form>

        {feedback && <p className={feedback.className}>{feedback.text}</p>}
        {status === "success" && player && <PlayerCard player={player} />}
      </main>
    </div>
  );
}

import { feedbackMessages } from "../components/SearchFeedback";

export default function SearchServerLoading() {
  const loading = feedbackMessages.loading;

  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 px-6 py-24 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col gap-10">
        <header className="flex flex-col gap-3">
          <h1 className="text-4xl font-bold tracking-tight text-black sm:text-5xl dark:text-zinc-50">
            Search (Server)
          </h1>
        </header>
        <p className={loading.className}>{loading.text}</p>
      </main>
    </div>
  );
}

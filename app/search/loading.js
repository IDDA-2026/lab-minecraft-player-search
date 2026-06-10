export default function SearchLoading() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 px-6 py-12 font-sans dark:bg-black">
      <main className="mx-auto w-full max-w-2xl">
        <div className="h-9 w-56 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
        <div className="mt-2 h-5 w-full max-w-md animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
        <div className="mt-8 h-12 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
        <div className="mt-8 h-56 animate-pulse rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
      </main>
    </div>
  );
}

export default function Loading() {
  return (
    <main className="flex flex-1 bg-zinc-50 px-6 py-10 dark:bg-black">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <div className="h-8 w-64 rounded-md bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-28 rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950" />
        <div className="h-72 rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950" />
      </div>
    </main>
  );
}

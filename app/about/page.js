export default function About() {
  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 px-6 py-12 dark:bg-black">
      <main className="w-full max-w-2xl">
        <h2 className="mb-4 text-2xl font-semibold">About</h2>
        <p className="text-zinc-700">
          This small app looks up Minecraft players by username using the public
          API at mc-api.io and displays the player's profile and skin.
        </p>

        <p className="mt-4 text-zinc-600">
          Credits: <a className="text-emerald-600" href="https://mc-api.io">mc-api.io</a>
        </p>
      </main>
    </div>
  );
}

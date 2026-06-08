export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 px-6 py-12 font-sans dark:bg-black">
      <main className="mx-auto w-full max-w-2xl">
        <h1 className="mb-8 text-4xl font-bold text-black dark:text-white">
          About
        </h1>

        <div className="space-y-6 rounded-lg border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900">
          <section>
            <h2 className="mb-4 text-2xl font-bold text-black dark:text-white">
              What is this?
            </h2>
            <p className="leading-7 text-zinc-700 dark:text-zinc-300">
              Minecraft Player Search is a Next.js application that lets you look up any
              Minecraft player by their username. Simply enter a player's name, and the app
              will fetch their profile information including their unique UUID and render
              their in-game skin.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold text-black dark:text-white">
              How does it work?
            </h2>
            <p className="leading-7 text-zinc-700 dark:text-zinc-300">
              This app queries the free Minecraft API to retrieve player data in real-time.
              It supports both Java and Bedrock editions of Minecraft, making it easy to
              find players across different platforms. The search is instantaneous and
              provides detailed information about each player.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold text-black dark:text-white">
              Technical Stack
            </h2>
            <ul className="space-y-2 text-zinc-700 dark:text-zinc-300">
              <li>
                <strong>Frontend:</strong> Next.js 16 with React 19
              </li>
              <li>
                <strong>Styling:</strong> Tailwind CSS 4
              </li>
              <li>
                <strong>API:</strong> mc-api.io (free, no authentication required)
              </li>
              <li>
                <strong>Architecture:</strong> App Router with Client Components for
                interactivity and Server Components for static content
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold text-black dark:text-white">
              Credits
            </h2>
            <p className="leading-7 text-zinc-700 dark:text-zinc-300">
              This app uses the{' '}
              <a
                href="https://mc-api.io"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                mc-api.io
              </a>{' '}
              API to fetch player data. Special thanks to the maintainers of this free and
              open API that makes projects like this possible.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold text-black dark:text-white">
              About Navigation
            </h2>
            <p className="leading-7 text-zinc-700 dark:text-zinc-300">
              This app is a learning lab focused on Next.js navigation. Notice how the
              navbar at the top persists across every page without reloading? That's the
              power of Next.js's{' '}
              <code className="rounded bg-zinc-200 px-2 py-1 font-mono text-sm dark:bg-zinc-800">
                Link
              </code>{' '}
              component and client-side routing. The search page demonstrates how to handle
              real-time data fetching in a Client Component with smooth, instant updates.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

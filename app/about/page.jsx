export default function AboutPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <section className="w-full max-w-2xl rounded-2xl border bg-white p-8 shadow-lg text-center">
        <h1 className="text-4xl font-bold text-gray-900">
          About This App
        </h1>

        <p className="mt-4 text-gray-600 leading-7">
          Minecraft Player Search is a simple app that lets users search for
          Minecraft player profiles by username.
        </p>

        <p className="mt-4 text-gray-600 leading-7">
          The app shows the player&apos;s name, UUID, and skin image when a
          matching player is found.
        </p>

        <p className="mt-6 rounded-xl bg-gray-50 p-4 text-gray-700">
          Player data is provided by{" "}
          <span className="font-semibold text-green-700">mc-api.io</span>.
        </p>
      </section>
    </main>
  );
}
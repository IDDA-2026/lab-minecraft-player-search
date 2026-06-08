export default function AboutPage() {
  return (
    <main className="flex-1 px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold">About</h1>

        <p className="mt-4">
          Minecraft Player Search is a Next.js application that allows users
          to search for Minecraft players by username and view their profile
          information.
        </p>

        <p className="mt-4">
          The application retrieves player data such as username, UUID, and
          skin image using the public mc-api.io API.
        </p>

        <p className="mt-4">
          Data provided by mc-api.io.
        </p>
      </div>
    </main>
  );
}
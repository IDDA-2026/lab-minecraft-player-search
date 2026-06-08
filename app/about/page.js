export default function AboutPage() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-12">

        <div>
          <h1 className="text-3xl font-bold text-white">Look up any player, instantly.</h1>
          <p className="mt-3 text-gray-400 leading-relaxed">
            Type in a Minecraft username and get everything tied to that account —
            their UUID, current skin, and profile details — all in one place.
            No sign-in required. No clutter. Just results.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-3">What you can do</h2>
          <ul className="flex flex-col gap-3">
            <li className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-gray-300">
              <span className="font-medium text-white">Search by username</span>
              {" "}— enter any Minecraft username to pull up the matching profile.
            </li>
            <li className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-gray-300">
              <span className="font-medium text-white">See the UUID</span>
              {" "}— every Minecraft account has a unique identifier. We show it in both formatted and raw form.
            </li>
            <li className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-gray-300">
              <span className="font-medium text-white">View the skin</span>
              {" "}— see the player's current skin rendered directly.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-3">How it works</h2>
          <p className="text-gray-400 leading-relaxed">
            When you search for a player, we send a request to the Mojang API — the official
            Minecraft account service. Mojang resolves the username to a UUID, then returns
            the profile attached to that account, including the skin texture URL.
            We render everything without storing anything.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-3">Good to know</h2>
          <div className="flex flex-col gap-3 text-gray-400 leading-relaxed">
            <p>
              Usernames in Minecraft are not unique forever. Players can change their name,
              and old names can be claimed by someone else. A search always returns the account
              that currently holds a given username — not necessarily the one that held it years ago.
            </p>
            <p>
              If a search returns no result, it usually means the username doesn't exist or
              the account has been migrated to a Microsoft account with a different display name.
            </p>
          </div>
        </div>

        <p className="text-xs text-gray-600">
          This tool is not affiliated with Mojang or Microsoft.
          Minecraft is a trademark of Mojang Studios.
        </p>

      </main>
    </>
  );
}
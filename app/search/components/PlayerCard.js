function getPlayerRenderUrl(player) {
  if (!player?.uuid) {
    return null;
  }

  return `https://mc-api.io/render/full/${player.uuid}`;
}

export default function PlayerCard({ player }) {
  const renderUrl = getPlayerRenderUrl(player);

  return (
    <section className="flex flex-col items-center gap-6 rounded-2xl border border-zinc-300 bg-white p-8 dark:border-zinc-700 dark:bg-zinc-950 sm:flex-row sm:items-start">
      {renderUrl ? (
        <img
          src={renderUrl}
          alt={`${player.name}'s Minecraft skin`}
          width={160}
          height={320}
          className="h-auto w-40 rounded-lg [image-rendering:pixelated]"
        />
      ) : (
        <div className="flex h-80 w-40 items-center justify-center rounded-lg bg-zinc-100 text-sm text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
          No skin
        </div>
      )}

      <dl className="flex flex-col gap-3 text-left">
        <div>
          <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Name
          </dt>
          <dd className="text-2xl font-bold text-black dark:text-zinc-50">
            {player.name}
          </dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            UUID
          </dt>
          <dd className="break-all font-mono text-sm text-zinc-700 dark:text-zinc-300">
            {player.uuid}
          </dd>
        </div>
      </dl>
    </section>
  );
}

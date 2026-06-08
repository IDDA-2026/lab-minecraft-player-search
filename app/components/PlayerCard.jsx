export default function PlayerCard({ player }) {
  const skinUrl = player.decodedTexture?.textures?.SKIN?.url;

  return (
    <div className="flex w-full flex-col items-center gap-6 rounded-2xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900 sm:flex-row sm:items-start">

      {skinUrl && (
        <img
          src={skinUrl}
          alt={`${player.name}'s skin`}
          className="h-32 w-32 flex-shrink-0 rounded-lg object-contain [image-rendering:pixelated]"
        />
      )}

      <div className="flex flex-1 flex-col gap-4 text-left">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-400">
            Player
          </p>
          <h2 className="mt-1 text-2xl font-bold text-black dark:text-zinc-50">
            {player.name}
          </h2>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-400">
            UUID
          </p>
          <p className="mt-1 break-all font-mono text-sm text-zinc-700 dark:text-zinc-300">
            {player.uuid}
          </p>
        </div>
      </div>

    </div>
  );
}
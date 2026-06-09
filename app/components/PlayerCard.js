import { getSkinUrl } from "../lib/minecraft";

export default function PlayerCard({ player, edition }) {
  const skinUrl = getSkinUrl(player);

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-start gap-6">
        {skinUrl && (
          <img
            src={skinUrl}
            alt={`${player.name}'s skin`}
            width={64}
            height={64}
            className="rounded-lg border border-zinc-200 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900"
          />
        )}
        <div className="min-w-0">
          <h2 className="text-2xl font-bold text-black dark:text-zinc-50">
            {player.name}
          </h2>
          <p className="mt-1 font-mono text-sm text-zinc-500 dark:text-zinc-400">
            {player.uuid}
          </p>
          {edition && (
            <p className="mt-2 text-sm capitalize text-zinc-500 dark:text-zinc-400">
              {edition} edition
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

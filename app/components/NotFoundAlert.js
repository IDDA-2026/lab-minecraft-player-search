export default function NotFoundAlert({ name }) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200"
    >
      No player found for &ldquo;{name}&rdquo;. Check the spelling and try again.
    </div>
  );
}

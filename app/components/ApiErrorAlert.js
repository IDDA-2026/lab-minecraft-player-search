export default function ApiErrorAlert() {
  return (
    <div
      role="alert"
      className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
    >
      Could not reach the player lookup service. Check your connection and try
      again.
    </div>
  );
}

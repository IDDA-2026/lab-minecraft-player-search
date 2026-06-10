export const feedbackMessages = {
  loading: {
    text: "Looking up player...",
    className: "text-base text-zinc-600 dark:text-zinc-400",
  },
  "not-found": {
    text: "No player found with that username. Double-check the spelling and try again.",
    className:
      "rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300",
  },
  error: {
    text: "Something went wrong while searching. Please try again.",
    className:
      "rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-base text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300",
  },
};

export default function SearchFeedback({ status }) {
  const message = feedbackMessages[status];

  if (!message) {
    return null;
  }

  return <p className={message.className}>{message.text}</p>;
}

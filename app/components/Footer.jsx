export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 bg-zinc-50 px-6 py-6 font-sans dark:border-zinc-800 dark:bg-black">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-1 text-center text-sm text-zinc-400 dark:text-zinc-600">
        <p>
          Made by an{" "}
          <span className="font-medium text-zinc-500 dark:text-zinc-400">ITSkillSprint Bootcamp</span>
          {" "}student
        </p>
        <p>
          <a
            href="https://github.com/BillerPlay/lab-minecraft-player-search"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-600 hover:underline dark:text-emerald-500"
          >
            GitHub Repository
          </a>
        </p>
        <p>© {new Date().getFullYear()} IronHack</p>
      </div>
    </footer>
  );
}
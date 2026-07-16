import { useState } from "react";
import Button from "./Button.jsx";

function Header({ theme, onToggleTheme }) {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <header className="border-b border-slate-200 bg-white px-4 py-5 text-slate-900 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-white sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-blue-50 p-2 dark:bg-blue-950">
            <img
              src="/img2.png"
              alt="To Do logo"
              className="h-12 w-12 object-contain sm:h-14 sm:w-14"
            />
          </div>

          <p className="text-4xl font-bold tracking-tight text-blue-600 dark:text-blue-400 sm:text-5xl">
            Listy
          </p>
        </div>

        <div className="relative w-full max-w-md">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            🔍
          </span>

          <input
            type="text"
            placeholder="Search tasks"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="h-12 w-full rounded-xl border border-slate-300 bg-slate-50 pl-11 pr-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-400 dark:focus:ring-blue-950"
          />
        </div>

        <Button
          onClick={onToggleTheme}
          className="w-full border-blue-200 bg-blue-50 text-blue-700 hover:border-blue-300 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300 dark:hover:bg-blue-900 md:w-auto"
        >
          {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </Button>
      </div>
    </header>
  );
}

export default Header;

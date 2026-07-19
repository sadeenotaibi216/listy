import { useState } from "react";
import Button from "./Button.jsx";
import { NavLink } from "react-router";
function Header({ theme, onToggleTheme }) {
  return (
    <header className="border-b border-slate-200 bg-white px-4 py-5 text-slate-900 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-white sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">
        <div className="flex items-center gap-3">
          <NavLink to="/" className="flex items-center gap-3">
            <img src="/img2.png" alt="Listy logo" className="h-14 w-14" />

            <span className="text-4xl font-bold text-blue-400">Listy</span>
          </NavLink>
        </div>

        {/* <div className="relative w-full max-w-md">
          <Button>Home</Button>
          <Button></Button>
        </div> */}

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

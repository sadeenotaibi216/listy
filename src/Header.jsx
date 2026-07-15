import { useState } from "react";
import Button from "./Button.jsx";

function Header({ theme, onToggleTheme }) {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <header className="flex items-center justify-between bg-white px-8 py-6 text-black dark:bg-gray-900 dark:text-white">
      <div className="flex items-center gap-4">
        <img
          src="/img2.png"
          alt="To Do logo"
          className="h-16 w-16 object-contain"
        />

        <p className="text-5xl font-bold text-sky-500">Listy</p>
      </div>

      <input
        type="text"
        placeholder="🔍 Search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="h-12 w-72 rounded-lg border-2 border-gray-600 bg-white px-4 text-lg text-black dark:bg-gray-800 dark:text-white"
      />

      <Button
        onClick={onToggleTheme}
        className="bg-sky-500 font-semibold text-white hover:bg-sky-600"
      >
        {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </Button>
    </header>
  );
}

export default Header;

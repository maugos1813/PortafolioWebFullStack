// src/Components/UI/DarkModeToggle.jsx
import { useContext } from "react";
import { ThemeContext } from "../../Contexts/ThemeContext";

export function DarkModeToggle() {
  const { isDark, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle dark mode"
      className={`
        relative inline-flex h-7 w-12 items-center rounded-full
        border transition-colors duration-300
        focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400
        bg-neutral-700 border-transparent
        dark:bg-black dark:border-white
      `}
    >
      <span
        className={`
          inline-flex h-5 w-5 items-center justify-center rounded-full
          bg-white dark:bg-neutral-700
          shadow-md
          transform transition-transform duration-300
          ${isDark ? "translate-x-5" : "translate-x-1"}
        `}
      >
        <span className="text-[10px]">{isDark ? "🌙" : "☀️"}</span>
      </span>
    </button>
  );
}

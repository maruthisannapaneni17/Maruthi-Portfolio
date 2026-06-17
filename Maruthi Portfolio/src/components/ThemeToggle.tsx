import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export default function ThemeToggle({ isDarkMode, toggleTheme }: ThemeToggleProps) {
  return (
    <button
      id="theme-toggle"
      onClick={toggleTheme}
      className={`relative inline-flex h-9 w-16 items-center rounded-full p-1 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
        isDarkMode 
          ? 'bg-slate-800 focus:ring-blue-500 border border-slate-700' 
          : 'bg-slate-200 focus:ring-sky-500 border border-slate-300'
      }`}
      aria-label="Toggle user theme option"
    >
      <span className="sr-only">Toggle theme</span>
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 ${
          isDarkMode 
            ? 'translate-x-7 bg-blue-500 text-white shadow-lg shadow-blue-500/40' 
            : 'translate-x-0 bg-white text-yellow-500 shadow-md'
        }`}
      >
        {isDarkMode ? (
          <Moon size={15} className="fill-blue-100/10" />
        ) : (
          <Sun size={15} className="fill-yellow-100" />
        )}
      </span>
    </button>
  );
}

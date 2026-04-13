import { format } from "date-fns";
import { ChevronLeft, ChevronRight, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

interface HeaderProps {
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

export function Header({ onPrevMonth, onNextMonth }: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <div className="flex items-center gap-1.5 bg-white/80 dark:bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-800 shadow-sm">
      <button onClick={onPrevMonth} className="p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300">
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button onClick={onNextMonth} className="p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300">
        <ChevronRight className="w-4 h-4" />
      </button>
      <div className="w-px h-4 bg-gray-300 dark:bg-gray-700 mx-1" />
      {mounted && (
        <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
          {theme === "dark" ? <Sun className="w-4 h-4 text-gray-300 hover:text-white" /> : <Moon className="w-4 h-4 text-gray-500 hover:text-black" />}
        </button>
      )}
    </div>
  );
}

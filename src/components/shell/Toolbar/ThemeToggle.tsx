import { Moon, Sun } from "lucide-react";
import { useState } from "react";

export const ThemeToggle = () => {
  const [dark,setDark] = useState(false)
  return (
    <div>
      <button
        onClick={() => setDark((d) => !d)}
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        title={dark ? "Switch to light mode" : "Switch to dark mode"}
        className="flex cursor-pointer h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors  hover:text-foreground dark:text-white hover:bg-accent dark:hover:text-foreground"
      >
        {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
    </div>
  );
};

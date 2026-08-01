import { Search } from "lucide-react";

const SearchBar = () => {
  return (
    <div className="relative w-115">
      <Search className="pointer-events-none absolute left-4 top-5 h-4 w-4 -translate-y-1/2 text-neutral-400 dark:text-neutral-500 dark" />
      <input
        type="text"
        placeholder="Search components..."
        className="
            h-10
            w-full
            rounded-lg
            border
            border-border
            bg-background
            py-2
            pl-10
            pr-4
            text-sm
            text-foreground
            placeholder:text-muted-foreground
            outline-none
            transition-colors
            focus:border-primary
        "
      />
    </div>
  );
};

export default SearchBar;

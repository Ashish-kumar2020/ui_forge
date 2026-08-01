import { Search } from "lucide-react";

const SidebarSearch = () => {
  return (
    <div className="relative mb-6 w-full">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

      <input
        type="text"
        placeholder="Search components..."
        className="
          h-9
          w-full
          rounded-lg
          border
          border-border
          bg-background
          pl-9
          pr-3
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

export default SidebarSearch;
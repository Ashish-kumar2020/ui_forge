import type { LucideIcon } from "lucide-react";

interface SidebarItemProps {
  item: {
    title: string;
    icon: LucideIcon;
  };
}

const SidebarItem = ({ item }: SidebarItemProps) => {
  const Icon = item.icon;

  return (
    <li
      className="flex h-9 cursor-pointer items-center gap-2 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground"
    >
      <Icon className="h-4 w-4 shrink-0" />

      <span>{item.title}</span>
    </li>
  );
};

export default SidebarItem;

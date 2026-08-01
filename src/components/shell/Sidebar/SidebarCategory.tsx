import type { LucideIcon } from "lucide-react";
import SidebarItem from "./SidebarItem";

interface SidebarCategoryProps {
  title: string;
  items: {
    title: string;
    icon: LucideIcon;
  }[];
}

const SidebarCategory = ({ title, items }: SidebarCategoryProps) => {
  return (
    <section className="mb-8">
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        {title}
      </h3>

      <ul className="space-y-1">
        {items.map((item) => (
          <SidebarItem key={item.title} item={item} />
        ))}
      </ul>
    </section>
  );
};
export default SidebarCategory;

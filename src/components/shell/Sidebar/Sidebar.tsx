import SidebarContent from "./SidebarContent";
import SidebarHeader from "./SidebarHeader";
import SidebarSearch from "./SidebarSearch";

const Sidebar = () => {
  return (
   <aside className="flex h-full flex-col border-r border-border px-4 py-6">
      <SidebarHeader/>
      <SidebarSearch/>
      <SidebarContent/>
    </aside>
  );
};

export default Sidebar;
import { COMPONENT_CATEGORIES } from "../../../config/componentCategory";
import SidebarCategory from "./SidebarCategory";

const SidebarContent = () => {
  return (
    <div>
      {COMPONENT_CATEGORIES.map((category) => {
        return <SidebarCategory title={category.title} items={category.items}  key={category.title} />;
      })}
    </div>
  );
};

export default SidebarContent;

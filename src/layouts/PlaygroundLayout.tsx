import Docs from "../components/shell/Docs/Docs";
import Preview from "../components/shell/Preview/Preview";
import Props from "../components/shell/Props/Props";
import Sidebar from "../components/shell/Sidebar/Sidebar";
import Toolbar from "../components/shell/Toolbar/Toolbar";

const PlaygroundLayout = () => {
  return (
   <div className="grid h-screen grid-cols-[260px_1fr_320px] grid-rows-[72px_1fr] bg-[var(--background)] text-[var(--text-primary)]">
      <div className="col-span-3">
        <Toolbar />
      </div>

      <div>
        <Sidebar />
      </div>

      <div>
        <Preview />
      </div>

     <div className="grid h-full grid-rows-[1fr_1fr]">
        <Props />
        <Docs />
      </div>
    </div>
  );
};

export default PlaygroundLayout;

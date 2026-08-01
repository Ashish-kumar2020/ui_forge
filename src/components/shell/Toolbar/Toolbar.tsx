import DeviceSwitcher from "./DeviceSwitcher";
import GithubButton from "./GithubButton";
import Logo from "./Logo";
import Options from "./Options";
import SearchBar from "./SearchBar";
import { ThemeToggle } from "./ThemeToggle";

const Toolbar = () => {
  return (
  <header className="flex h-full w-full items-center justify-between border-b border-border px-8">
     <div className="flex items-center max-w-7xl justify-between gap-10">
        {/* Left side */}
       <Logo/>
       <Options/>
      </div>

      {/* Right Side */}
     <div className="flex items-center gap-5">
        <SearchBar/>
        <DeviceSwitcher/>
        <ThemeToggle/>
        <GithubButton/>
      </div>
    </header>
  );
};

export default Toolbar;

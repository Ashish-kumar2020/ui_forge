import { FaGithub } from "react-icons/fa";

const GithubButton = () => {
  return (
    <div>
      <a
        href="#"
        className="flex shrink-0 items-center gap-2 rounded-lg p-2 text-muted-foreground transition-colors hover:text-foreground dark:text-white hover:bg-accent dark:hover:text-foreground"
      >
        <FaGithub className="h-4.5 w-4.5" />
      </a>
    </div>
  );
};

export default GithubButton;

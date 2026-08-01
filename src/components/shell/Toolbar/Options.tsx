const Options = () => {
  return (
    <nav className="flex items-center justify-between gap-1">
      <span className="text-[14px] text-muted-foreground cursor-pointer hover:bg-gray-800 hover:text-foreground text-center rounded-md px-3 py-2 transition-colors">
        Docs
      </span>
      <span className="text-[14px] cursor-pointer text-muted-foreground  hover:bg-gray-800  text-center rounded-md  px-3 py-2 hover:text-foreground">
        Components
      </span>
    </nav>
  );
};

export default Options;

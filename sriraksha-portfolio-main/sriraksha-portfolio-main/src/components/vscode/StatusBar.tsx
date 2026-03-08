import { GitBranch, CheckCircle, Wifi } from "lucide-react";

const StatusBar = () => {
  return (
    <div className="h-6 bg-vscode-statusbar flex items-center justify-between px-2 md:px-3 text-[10px] md:text-[11px] text-primary-foreground shrink-0 select-none overflow-hidden">
      <div className="flex items-center gap-2 md:gap-3 min-w-0">
        <span className="flex items-center gap-1">
          <GitBranch size={12} /> main
        </span>
        <span className="hidden sm:flex items-center gap-1">
          <CheckCircle size={12} /> 0 errors
        </span>
      </div>
      <div className="flex items-center gap-2 md:gap-3 min-w-0">
        <span className="hidden md:inline">Ln 1, Col 1</span>
        <span className="hidden lg:inline">Spaces: 2</span>
        <span className="hidden md:inline">UTF-8</span>
        <span className="hidden sm:inline">JavaScript</span>
        <span className="flex items-center gap-1">
          <Wifi size={12} /> <span className="hidden sm:inline">Online</span>
        </span>
      </div>
    </div>
  );
};

export default StatusBar;

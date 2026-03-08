import { Menu } from "lucide-react";

interface TitleBarProps {
  onMenuClick?: () => void;
}

const TitleBar = ({ onMenuClick }: TitleBarProps) => {
  return (
    <div className="h-8 bg-vscode-titlebar flex items-center justify-between px-2 md:px-4 text-[11px] md:text-[12px] text-muted-foreground select-none shrink-0 border-b border-border">
      <div className="flex items-center gap-2 md:gap-3">
        {onMenuClick && (
          <button onClick={onMenuClick} className="p-1 hover:bg-accent rounded">
            <Menu size={16} />
          </button>
        )}
        <div className="hidden sm:flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-destructive/80" />
          <div className="w-3 h-3 rounded-full bg-syntax-string/80" />
          <div className="w-3 h-3 rounded-full bg-syntax-number/80" />
        </div>
      </div>
      <div className="text-center truncate px-2">
        <span className="hidden sm:inline">Sri Raksha S — Portfolio — Visual Studio Code</span>
        <span className="sm:hidden">Sri Raksha S — Portfolio</span>
      </div>
      <div className="w-8 md:w-16" />
    </div>
  );
};

export default TitleBar;

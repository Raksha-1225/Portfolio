import { useState } from "react";
import { Files, Search, GitBranch, Bug, Blocks, User } from "lucide-react";

interface ActivityBarProps {
  activeIcon: string;
  onIconClick: (icon: string) => void;
}

const icons = [
  { id: "files", Icon: Files, label: "Explorer" },
  { id: "search", Icon: Search, label: "Search" },
  { id: "git", Icon: GitBranch, label: "Source Control" },
  { id: "debug", Icon: Bug, label: "Run and Debug" },
  { id: "extensions", Icon: Blocks, label: "Extensions" },
];

const ActivityBar = ({ activeIcon, onIconClick }: ActivityBarProps) => {
  return (
    <div className="w-12 bg-vscode-activity flex flex-col items-center py-2 border-r border-border shrink-0">
      {icons.map(({ id, Icon, label }) => (
        <button
          key={id}
          onClick={() => onIconClick(id)}
          title={label}
          className={`w-12 h-12 flex items-center justify-center transition-all relative
            ${activeIcon === id
              ? "text-foreground before:absolute before:left-0 before:top-0 before:bottom-0 before:w-0.5 before:bg-foreground"
              : "text-muted-foreground hover:text-foreground"
            }`}
        >
          <Icon size={24} />
        </button>
      ))}
      <div className="mt-auto">
        <button className="w-12 h-12 flex items-center justify-center text-muted-foreground hover:text-foreground">
          <User size={24} />
        </button>
      </div>
    </div>
  );
};

export default ActivityBar;

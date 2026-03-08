import { X, FileCode2 } from "lucide-react";

interface Tab {
  id: string;
  name: string;
}

interface EditorTabsProps {
  tabs: Tab[];
  activeTab: string | null;
  onTabClick: (tabId: string) => void;
  onTabClose: (tabId: string) => void;
}

const EditorTabs = ({ tabs, activeTab, onTabClick, onTabClose }: EditorTabsProps) => {
  if (tabs.length === 0) return null;

  return (
    <div className="flex bg-vscode-tab-inactive border-b border-border overflow-x-auto shrink-0">
      {tabs.map((tab) => (
        <div
          key={tab.id}
          onClick={() => onTabClick(tab.id)}
          className={`tab-enter flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 text-[11px] sm:text-[13px] cursor-pointer border-r border-border min-w-0 shrink-0 group
            ${activeTab === tab.id
              ? "bg-vscode-tab-active text-foreground border-t-2 border-t-primary"
              : "text-muted-foreground hover:text-foreground border-t-2 border-t-transparent"
            }`}
        >
          <FileCode2 size={12} className="text-syntax-function shrink-0 sm:w-[14px] sm:h-[14px]" />
          <span className="truncate font-code text-[11px] sm:text-[12px] max-w-[80px] sm:max-w-none">{tab.name}</span>
          <button
            onClick={(e) => { e.stopPropagation(); onTabClose(tab.id); }}
            className="ml-0.5 sm:ml-1 p-0.5 rounded hover:bg-accent opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
          >
            <X size={10} className="sm:w-3 sm:h-3" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default EditorTabs;

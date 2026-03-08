import { ChevronDown, ChevronRight, FileCode2 } from "lucide-react";
import { useState } from "react";

export interface FileItem {
  id: string;
  name: string;
  icon?: string;
}

interface FileExplorerProps {
  files: FileItem[];
  activeFile: string | null;
  openFiles: string[];
  onFileClick: (fileId: string) => void;
}

const getFileIcon = (name: string) => {
  if (name.endsWith(".js")) return "text-syntax-function";
  if (name.endsWith(".ts")) return "text-syntax-keyword";
  if (name.endsWith(".json")) return "text-syntax-string";
  return "text-syntax-variable";
};

const FileExplorer = ({ files, activeFile, openFiles, onFileClick }: FileExplorerProps) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="w-full md:w-60 bg-vscode-sidebar border-r border-border flex flex-col shrink-0 overflow-hidden">
      <div className="text-[11px] uppercase tracking-wider text-muted-foreground px-4 py-2 font-semibold">
        Explorer
      </div>

      <div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 px-2 py-1 text-[11px] uppercase tracking-wider font-bold text-sidebar-foreground hover:bg-accent/50 w-full text-left"
        >
          {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          Portfolio
        </button>

        {expanded && (
          <div className="ml-2">
            {files.map((file) => (
              <button
                key={file.id}
                onClick={() => onFileClick(file.id)}
                className={`flex items-center gap-2 px-4 py-[5px] md:py-[3px] text-[13px] w-full text-left transition-colors font-code
                  ${activeFile === file.id
                    ? "bg-accent text-accent-foreground"
                    : "text-sidebar-foreground hover:bg-accent/50"
                  }`}
              >
                <FileCode2 size={14} className={getFileIcon(file.name)} />
                <span className="truncate">{file.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FileExplorer;

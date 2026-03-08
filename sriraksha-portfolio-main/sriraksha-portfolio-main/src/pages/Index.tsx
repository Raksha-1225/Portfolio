import { useState, useCallback } from "react";
import { Menu } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import TitleBar from "@/components/vscode/TitleBar";
import ActivityBar from "@/components/vscode/ActivityBar";
import FileExplorer from "@/components/vscode/FileExplorer";
import EditorTabs from "@/components/vscode/EditorTabs";
import StatusBar from "@/components/vscode/StatusBar";
import AboutMe from "@/components/vscode/files/AboutMe";
import Education from "@/components/vscode/files/Education";
import Skills from "@/components/vscode/files/Skills";
import Internship from "@/components/vscode/files/Internship";
import Projects from "@/components/vscode/files/Projects";
import Certifications from "@/components/vscode/files/Certifications";
import Participation from "@/components/vscode/files/Participation";
import AreaOfInterest from "@/components/vscode/files/AreaOfInterest";
import LanguagesKnown from "@/components/vscode/files/LanguagesKnown";
import Contact from "@/components/vscode/files/Contact";

const files = [
  { id: "about", name: "about_me.js" },
  { id: "education", name: "education.js" },
  { id: "skills", name: "skills.js" },
  { id: "internship", name: "internship.js" },
  { id: "projects", name: "projects.js" },
  { id: "certifications", name: "certifications.js" },
  { id: "participation", name: "participation.js" },
  { id: "interests", name: "area_of_interest.js" },
  { id: "languages", name: "languages_known.js" },
  { id: "contact", name: "contact.js" },
];

const fileComponents: Record<string, React.FC> = {
  about: AboutMe,
  education: Education,
  skills: Skills,
  internship: Internship,
  projects: Projects,
  certifications: Certifications,
  participation: Participation,
  interests: AreaOfInterest,
  languages: LanguagesKnown,
  contact: Contact,
};

const WelcomeScreen = () => (
  <div className="flex-1 flex items-center justify-center text-muted-foreground font-code text-sm p-4">
    <div className="text-center space-y-4">
      <div className="text-4xl md:text-6xl mb-6 opacity-20">{"</>"}</div>
      <h2 className="text-lg md:text-xl text-foreground/60">Welcome to Sri Raksha's Portfolio</h2>
      <p className="text-muted-foreground text-[12px] md:text-[13px]">Select a file from the explorer to begin</p>
      <div className="text-[11px] md:text-[12px] text-muted-foreground/60 mt-8 space-y-1 hidden sm:block">
        <p>Show All Commands: Ctrl+Shift+P</p>
        <p>Open File: Ctrl+O</p>
        <p>Open Folder: Ctrl+K Ctrl+O</p>
      </div>
    </div>
  </div>
);

const Index = () => {
  const isMobile = useIsMobile();
  const [activeIcon, setActiveIcon] = useState("files");
  const [openTabs, setOpenTabs] = useState<string[]>(["about"]);
  const [activeTab, setActiveTab] = useState<string | null>("about");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleFileClick = useCallback((fileId: string) => {
    if (!openTabs.includes(fileId)) {
      setOpenTabs(prev => [...prev, fileId]);
    }
    setActiveTab(fileId);
    if (isMobile) setSidebarOpen(false);
  }, [openTabs, isMobile]);

  const handleTabClose = useCallback((tabId: string) => {
    setOpenTabs(prev => {
      const next = prev.filter(t => t !== tabId);
      if (activeTab === tabId) {
        setActiveTab(next.length > 0 ? next[next.length - 1] : null);
      }
      return next;
    });
  }, [activeTab]);

  const ActiveComponent = activeTab ? fileComponents[activeTab] : null;

  const sidebarContent = (
    <>
      {!isMobile && <ActivityBar activeIcon={activeIcon} onIconClick={setActiveIcon} />}
      <FileExplorer
        files={files}
        activeFile={activeTab}
        openFiles={openTabs}
        onFileClick={handleFileClick}
      />
    </>
  );

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <TitleBar onMenuClick={isMobile ? () => setSidebarOpen(true) : undefined} />
      <div className="flex flex-1 overflow-hidden">
        {/* Desktop sidebar */}
        {!isMobile && activeIcon === "files" && sidebarContent}
        {!isMobile && activeIcon !== "files" && (
          <ActivityBar activeIcon={activeIcon} onIconClick={setActiveIcon} />
        )}

        {/* Mobile sidebar sheet */}
        {isMobile && (
          <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
            <SheetContent side="left" className="p-0 w-[280px] bg-vscode-sidebar flex flex-col">
              <SheetTitle className="sr-only">File Explorer</SheetTitle>
              <FileExplorer
                files={files}
                activeFile={activeTab}
                openFiles={openTabs}
                onFileClick={handleFileClick}
              />
            </SheetContent>
          </Sheet>
        )}

        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          <EditorTabs
            tabs={openTabs.map(id => ({ id, name: files.find(f => f.id === id)?.name || "" }))}
            activeTab={activeTab}
            onTabClick={setActiveTab}
            onTabClose={handleTabClose}
          />
          <div className="flex-1 overflow-auto bg-vscode-editor">
            {ActiveComponent ? <ActiveComponent /> : <WelcomeScreen />}
          </div>
        </div>
      </div>
      <StatusBar />
    </div>
  );
};

export default Index;

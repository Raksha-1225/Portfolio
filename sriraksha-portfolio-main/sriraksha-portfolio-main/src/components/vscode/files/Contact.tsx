import { useState, useEffect } from "react";

const terminalLines = [
  { cmd: "$ contact --name", output: "Sri Raksha S" },
  { cmd: "$ contact --email", output: "sriraksha5555@gmail.com" },
  { cmd: "$ contact --phone", output: "9087327715" },
  { cmd: "$ contact --location", output: "Thudiyalur, Coimbatore" },
  { cmd: "$ contact --linkedin", output: "linkedin.com/in/sri-raksha-s", link: "#" },
  { cmd: "$ contact --leetcode", output: "leetcode.com/sri-raksha-s", link: "#" },
];

const Contact = () => {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleLines(prev => {
        if (prev >= terminalLines.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 300);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fade-in p-4 font-code text-[13px]">
      <div className="bg-vscode-terminal rounded-lg p-4 border border-border">
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-border">
          <span className="text-muted-foreground text-[11px]">TERMINAL</span>
          <span className="text-muted-foreground text-[11px] ml-auto">bash</span>
        </div>
        {terminalLines.slice(0, visibleLines).map((line, i) => (
          <div key={i} className="mb-2 fade-in">
            <div className="text-syntax-number">{line.cmd}</div>
            <div className="ml-4 text-foreground">
              {line.link ? (
                <a href={line.link} className="text-syntax-keyword hover:underline">{line.output}</a>
              ) : (
                line.output
              )}
            </div>
          </div>
        ))}
        {visibleLines <= terminalLines.length && (
          <div className="flex items-center">
            <span className="text-syntax-number">$ </span>
            <span className="w-2 h-4 bg-foreground animate-pulse ml-1" />
          </div>
        )}
      </div>
    </div>
  );
};

export default Contact;

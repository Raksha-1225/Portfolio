import { ReactNode } from "react";

interface CodeLineProps {
  number: number;
  children: ReactNode;
  highlight?: boolean;
}

export const CodeLine = ({ number, children, highlight }: CodeLineProps) => (
  <div className={`flex font-code text-[11px] sm:text-[13px] leading-5 sm:leading-6 ${highlight ? "bg-[hsl(var(--vscode-line-highlight))]" : ""}`}>
    <span className="line-number text-[11px] sm:text-[13px] leading-5 sm:leading-6 shrink-0 min-w-[2rem] sm:min-w-[3rem] pr-2 sm:pr-4">{number}</span>
    <span className="flex-1 min-w-0 break-words">{children}</span>
  </div>
);

export const Keyword = ({ children }: { children: ReactNode }) => (
  <span className="text-syntax-keyword">{children}</span>
);

export const Str = ({ children }: { children: ReactNode }) => (
  <span className="text-syntax-string">"{children}"</span>
);

export const Num = ({ children }: { children: ReactNode }) => (
  <span className="text-syntax-number">{children}</span>
);

export const Func = ({ children }: { children: ReactNode }) => (
  <span className="text-syntax-function">{children}</span>
);

export const Var = ({ children }: { children: ReactNode }) => (
  <span className="text-syntax-variable">{children}</span>
);

export const Comment = ({ children }: { children: ReactNode }) => (
  <span className="text-syntax-comment">// {children}</span>
);

export const Prop = ({ children }: { children: ReactNode }) => (
  <span className="text-syntax-property">{children}</span>
);

export const Bracket = ({ children }: { children: ReactNode }) => (
  <span className="text-syntax-bracket">{children}</span>
);

export const Op = ({ children }: { children: ReactNode }) => (
  <span className="text-syntax-operator">{children}</span>
);

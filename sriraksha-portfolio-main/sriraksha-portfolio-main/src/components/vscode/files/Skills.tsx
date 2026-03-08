import { CodeLine, Keyword, Str, Comment, Prop, Bracket, Op, Var } from "../SyntaxHighlight";

const skillCategories = [
  { name: "languages", items: ["Java", "Python", "C (Basics)", "SQL"] },
  { name: "webTechnologies", items: ["HTML5", "CSS3", "JavaScript"] },
  { name: "developmentTools", items: ["VS Code", "Sublime Text", "Google Colab"] },
  { name: "designAndVersionControl", items: ["Canva", "Git", "GitHub"] },
];

const Skills = () => {
  let n = 1;
  return (
    <div className="fade-in p-4">
      <CodeLine number={n++}><Comment> skills.js - Technical Skills</Comment></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}><Keyword>const</Keyword> <Var>skills</Var> <Op>=</Op> <Bracket>{"{"}</Bracket></CodeLine>
      {skillCategories.map((cat, ci) => (
        <div key={cat.name}>
          <CodeLine number={n++}>
            &nbsp;&nbsp;<Prop>{cat.name}</Prop><Op>:</Op> <Bracket>[</Bracket>
          </CodeLine>
          {cat.items.map((item, i) => (
            <CodeLine number={n++} key={item}>
              &nbsp;&nbsp;&nbsp;&nbsp;<Str>{item}</Str>{i < cat.items.length - 1 ? <Op>,</Op> : null}
            </CodeLine>
          ))}
          <CodeLine number={n++}>
            &nbsp;&nbsp;<Bracket>]</Bracket>{ci < skillCategories.length - 1 ? <Op>,</Op> : null}
          </CodeLine>
        </div>
      ))}
      <CodeLine number={n++}><Bracket>{"}"}</Bracket><Op>;</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>

      {/* Visual tags */}
      <div className="ml-8 sm:ml-14 mt-4 flex flex-wrap gap-2">
        {skillCategories.flatMap(c => c.items).map(skill => (
          <span key={skill} className="px-3 py-1 bg-accent text-accent-foreground text-[12px] font-code rounded border border-border">
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-4">
        <CodeLine number={n++}><Keyword>export default</Keyword> <Var>skills</Var><Op>;</Op></CodeLine>
      </div>
    </div>
  );
};

export default Skills;

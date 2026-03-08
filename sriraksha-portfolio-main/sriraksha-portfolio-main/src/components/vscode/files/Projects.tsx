import { CodeLine, Keyword, Str, Comment, Prop, Bracket, Op, Var } from "../SyntaxHighlight";

const Projects = () => {
  let n = 1;
  return (
    <div className="fade-in p-4">
      <CodeLine number={n++}><Comment> projects.js - Portfolio Projects</Comment></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}><Keyword>const</Keyword> <Var>projects</Var> <Op>=</Op> <Bracket>[</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"{"}</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>name</Prop><Op>:</Op> <Str>Resume Analyser and Skill Gap Detector</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>description</Prop><Op>:</Op> <Str>A web application that analyzes user uploaded resumes and compares them with desired job descriptions, identifies skill gaps and recommends suggestions.</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>technologies</Prop><Op>:</Op> <Bracket>[</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Str>HTML</Str><Op>,</Op> <Str>CSS</Str><Op>,</Op> <Str>JavaScript</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Str>Python</Str><Op>,</Op> <Str>Django</Str><Op>,</Op> <Str>NLP</Str></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Bracket>]</Bracket><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>features</Prop><Op>:</Op> <Bracket>[</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Str>Resume parsing and analysis</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Str>Job description comparison</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Str>Skill gap identification</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Str>Recommendation engine</Str></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Bracket>]</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"}"}</Bracket></CodeLine>
      <CodeLine number={n++}><Bracket>]</Bracket><Op>;</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}><Keyword>export default</Keyword> <Var>projects</Var><Op>;</Op></CodeLine>
    </div>
  );
};

export default Projects;

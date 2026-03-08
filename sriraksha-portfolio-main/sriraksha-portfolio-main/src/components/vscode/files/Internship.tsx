import { CodeLine, Keyword, Str, Comment, Prop, Bracket, Op, Var } from "../SyntaxHighlight";

const Internship = () => {
  let n = 1;
  return (
    <div className="fade-in p-4">
      <CodeLine number={n++}><Comment> internship.js - Work Experience</Comment></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}><Keyword>const</Keyword> <Var>internships</Var> <Op>=</Op> <Bracket>[</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"{"}</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>role</Prop><Op>:</Op> <Str>Java Programming Intern</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>organization</Prop><Op>:</Op> <Str>CodSoft</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>type</Prop><Op>:</Op> <Str>Virtual Internship</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>duration</Prop><Op>:</Op> <Str>1 Month</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>technologies</Prop><Op>:</Op> <Bracket>[</Bracket><Str>Java</Str><Bracket>]</Bracket><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>work</Prop><Op>:</Op> <Str>Focused on core Java programming concepts. Built mini projects and practiced problem-solving using Java.</Str></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"}"}</Bracket><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"{"}</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>role</Prop><Op>:</Op> <Str>Web Development Intern</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>organization</Prop><Op>:</Op> <Str>Mist Software Solutions Pvt. Ltd.</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>type</Prop><Op>:</Op> <Str>Onsite Internship</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>duration</Prop><Op>:</Op> <Str>15 Days</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>technologies</Prop><Op>:</Op> <Bracket>[</Bracket><Str>HTML</Str><Op>,</Op> <Str>CSS</Str><Op>,</Op> <Str>Bootstrap</Str><Op>,</Op> <Str>JavaScript</Str><Op>,</Op> <Str>PHP</Str><Op>,</Op> <Str>MySQL</Str><Bracket>]</Bracket><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>work</Prop><Op>:</Op> <Str>Gained practical experience in frontend and backend development.</Str></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"}"}</Bracket></CodeLine>
      <CodeLine number={n++}><Bracket>]</Bracket><Op>;</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}><Keyword>export default</Keyword> <Var>internships</Var><Op>;</Op></CodeLine>
    </div>
  );
};

export default Internship;

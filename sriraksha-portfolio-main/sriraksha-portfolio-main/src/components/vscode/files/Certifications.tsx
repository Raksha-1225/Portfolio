import { CodeLine, Keyword, Str, Comment, Prop, Bracket, Op, Var } from "../SyntaxHighlight";

const Certifications = () => {
  let n = 1;
  return (
    <div className="fade-in p-4">
      <CodeLine number={n++}><Comment> certifications.js - Professional Certifications</Comment></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}><Keyword>const</Keyword> <Var>certifications</Var> <Op>=</Op> <Bracket>[</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"{"}</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>name</Prop><Op>:</Op> <Str>Java Fundamentals</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>issuer</Prop><Op>:</Op> <Str>Uniq Technologies</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>date</Prop><Op>:</Op> <Str>June 2025</Str></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"}"}</Bracket><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"{"}</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>name</Prop><Op>:</Op> <Str>Java OOPS</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>issuer</Prop><Op>:</Op> <Str>Uniq Technologies</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>date</Prop><Op>:</Op> <Str>August 2025</Str></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"}"}</Bracket><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"{"}</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>name</Prop><Op>:</Op> <Str>Cloud Computing</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>issuer</Prop><Op>:</Op> <Str>NPTEL</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>date</Prop><Op>:</Op> <Str>October 2025</Str></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"}"}</Bracket></CodeLine>
      <CodeLine number={n++}><Bracket>]</Bracket><Op>;</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}><Keyword>export default</Keyword> <Var>certifications</Var><Op>;</Op></CodeLine>
    </div>
  );
};

export default Certifications;

import { CodeLine, Keyword, Str, Comment, Prop, Bracket, Op, Var, Num } from "../SyntaxHighlight";

const Education = () => {
  let n = 1;
  return (
    <div className="fade-in p-4">
      <CodeLine number={n++}><Comment> education.js - Academic Background</Comment></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}><Keyword>const</Keyword> <Var>education</Var> <Op>=</Op> <Bracket>[</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"{"}</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>degree</Prop><Op>:</Op> <Str>B.E. Computer Science and Engineering</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>institution</Prop><Op>:</Op> <Str>Dr. N.G.P. Institute Of Technology</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>score</Prop><Op>:</Op> <Str>CGPA: 8.6 (Upto 5th sem)</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>status</Prop><Op>:</Op> <Str>Pursuing</Str></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"}"}</Bracket><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"{"}</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>degree</Prop><Op>:</Op> <Str>Higher Secondary Education</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>institution</Prop><Op>:</Op> <Str>Amrita Vidyalayam</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>score</Prop><Op>:</Op> <Str>86.8%</Str></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"}"}</Bracket><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"{"}</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>degree</Prop><Op>:</Op> <Str>Secondary School Education</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>institution</Prop><Op>:</Op> <Str>Amrita Vidyalayam</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>score</Prop><Op>:</Op> <Str>93.8%</Str></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"}"}</Bracket></CodeLine>
      <CodeLine number={n++}><Bracket>]</Bracket><Op>;</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}><Keyword>export default</Keyword> <Var>education</Var><Op>;</Op></CodeLine>
    </div>
  );
};

export default Education;

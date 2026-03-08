import { CodeLine, Keyword, Str, Comment, Prop, Bracket, Op, Var } from "../SyntaxHighlight";

const Participation = () => {
  let n = 1;
  return (
    <div className="fade-in p-4">
      <CodeLine number={n++}><Comment> participation.js - Technical Activities</Comment></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}><Keyword>const</Keyword> <Var>participation</Var> <Op>=</Op> <Bracket>[</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"{"}</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>event</Prop><Op>:</Op> <Str>Hackathon</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>organizer</Prop><Op>:</Op> <Str>KPR Institute of Engineering and Technology</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;&nbsp;&nbsp;<Prop>experience</Prop><Op>:</Op> <Str>Gained hands-on experience in teamwork, problem-solving, and analysis.</Str></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Bracket>{"}"}</Bracket></CodeLine>
      <CodeLine number={n++}><Bracket>]</Bracket><Op>;</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}><Keyword>export default</Keyword> <Var>participation</Var><Op>;</Op></CodeLine>
    </div>
  );
};

export default Participation;

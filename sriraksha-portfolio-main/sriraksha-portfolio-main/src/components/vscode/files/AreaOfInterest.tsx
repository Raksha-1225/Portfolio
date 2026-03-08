import { CodeLine, Keyword, Str, Comment, Bracket, Op, Var } from "../SyntaxHighlight";

const AreaOfInterest = () => {
  let n = 1;
  return (
    <div className="fade-in p-4">
      <CodeLine number={n++}><Comment> area_of_interest.js - Technical Interests</Comment></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}><Keyword>const</Keyword> <Var>areasOfInterest</Var> <Op>=</Op> <Bracket>[</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Str>Frontend Development</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Str>Full Stack Development</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Str>Java Development</Str></CodeLine>
      <CodeLine number={n++}><Bracket>]</Bracket><Op>;</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}><Keyword>export default</Keyword> <Var>areasOfInterest</Var><Op>;</Op></CodeLine>
    </div>
  );
};

export default AreaOfInterest;

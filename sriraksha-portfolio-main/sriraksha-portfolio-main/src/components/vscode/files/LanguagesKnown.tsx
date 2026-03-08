import { CodeLine, Keyword, Str, Comment, Bracket, Op, Var } from "../SyntaxHighlight";

const LanguagesKnown = () => {
  let n = 1;
  return (
    <div className="fade-in p-4">
      <CodeLine number={n++}><Comment> languages_known.js - Languages</Comment></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}><Keyword>const</Keyword> <Var>languages</Var> <Op>=</Op> <Bracket>[</Bracket></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Str>English</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Str>Tamil</Str><Op>,</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;&nbsp;<Str>Hindi</Str></CodeLine>
      <CodeLine number={n++}><Bracket>]</Bracket><Op>;</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}><Keyword>export default</Keyword> <Var>languages</Var><Op>;</Op></CodeLine>
    </div>
  );
};

export default LanguagesKnown;

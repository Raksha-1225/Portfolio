import { CodeLine, Keyword, Str, Comment, Prop, Bracket, Op, Var, Func } from "../SyntaxHighlight";
import profileImg from "@/assets/profile.png";

const AboutMe = () => {
  let n = 1;
  return (
    <div className="fade-in p-4">
      <CodeLine number={n++}><Comment> about_me.js - Personal Introduction</Comment></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}>
        <Keyword>const</Keyword> <Var>developer</Var> <Op>=</Op> <Bracket>{"{"}</Bracket>
      </CodeLine>
      <CodeLine number={n++}>
        &nbsp;&nbsp;<Prop>name</Prop><Op>:</Op> <Str>Sri Raksha S</Str><Op>,</Op>
      </CodeLine>
      <CodeLine number={n++}>
        &nbsp;&nbsp;<Prop>role</Prop><Op>:</Op> <Str>Aspiring Computer Science Engineer</Str><Op>,</Op>
      </CodeLine>
      <CodeLine number={n++}>
        &nbsp;&nbsp;<Prop>phone</Prop><Op>:</Op> <Str>9087327715</Str><Op>,</Op>
      </CodeLine>
      <CodeLine number={n++}>
        &nbsp;&nbsp;<Prop>email</Prop><Op>:</Op> <Str>sriraksha5555@gmail.com</Str><Op>,</Op>
      </CodeLine>
      <CodeLine number={n++}>
        &nbsp;&nbsp;<Prop>location</Prop><Op>:</Op> <Str>Thudiyalur, Coimbatore</Str><Op>,</Op>
      </CodeLine>
      <CodeLine number={n++}><Bracket>{"}"}</Bracket><Op>;</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <CodeLine number={n++}><Comment> Professional Objective</Comment></CodeLine>
      <CodeLine number={n++}>
        <Keyword>const</Keyword> <Var>objective</Var> <Op>=</Op> <Func>`</Func>
      </CodeLine>
      <CodeLine number={n++}>
        <span className="text-syntax-string">&nbsp;&nbsp;A motivated Computer Science Engineering student with a strong</span>
      </CodeLine>
      <CodeLine number={n++}>
        <span className="text-syntax-string">&nbsp;&nbsp;curiosity for technology and a growing interest in web development.</span>
      </CodeLine>
      <CodeLine number={n++}>
        <span className="text-syntax-string">&nbsp;&nbsp;Possessing hands-on experience through academic projects and</span>
      </CodeLine>
      <CodeLine number={n++}>
        <span className="text-syntax-string">&nbsp;&nbsp;internships. Quick to learn, adaptable, and committed to</span>
      </CodeLine>
      <CodeLine number={n++}>
        <span className="text-syntax-string">&nbsp;&nbsp;continuous improvement. Seeking an opportunity to contribute</span>
      </CodeLine>
      <CodeLine number={n++}>
        <span className="text-syntax-string">&nbsp;&nbsp;effectively within a dynamic team environment.</span>
      </CodeLine>
      <CodeLine number={n++}><Func>`</Func><Op>;</Op></CodeLine>
      <CodeLine number={n++}>&nbsp;</CodeLine>
      <div className="mt-4 ml-8 sm:ml-14 mb-4">
        <img src={profileImg} alt="Sri Raksha S" className="w-32 h-32 rounded-lg border-2 border-border object-cover" />
      </div>
      <CodeLine number={n++}>
        <Keyword>export default</Keyword> <Var>developer</Var><Op>;</Op>
      </CodeLine>
    </div>
  );
};

export default AboutMe;

import "../index.css";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { dracula } from "react-syntax-highlighter/dist/esm/styles/prism";

function H1(props: object) {
  return (
    <h1
      className="grow-0 shrink text-accent text-4xl md:text-6xl font-mono font-bold mt-10 md:mt-12 mb-6 md:mb-8"
      {...props}
    />
  );
}

function H2(props: object) {
  return (
    <h2
      className="grow-0 shrink text-accent text-2xl md:text-4xl font-mono font-semibold mt-6 md:mt-8 mb-4 md:mb-6"
      {...props}
    />
  );
}

function H3(props: object) {
  return (
    <h3
      className="grow-0 shrink w-full text-text-primary text-[24px] md:text-[28px] font-mono font-semibold mt-4 md:mt-6 mb-2 md:mb-4"
      {...props}
    />
  );
}

function H4(props: object) {
  return (
    <h4
      className="grow-0 shrink w-full text-text-primary text-lg md:text-2xl font-mono font-semibold mt-2 md:mt-4 mb-0.5 md:mb-2"
      {...props}
    />
  );
}

function P(props: object) {
  return (
    <p
      className="text-text-secondary text-lg md:text-2xl text-sans w-full h-auto"
      {...props}
    />
  );
}

function A(props: { href?: string }) {
  if (["youtube", "embed"].every((item) => props.href?.includes(item))) {
    return (
      <div className="relative pb-[56.25%] w-3/4 aspect-video m-auto">
        <iframe
          src={props.href}
          width="100%"
          height="100%"
          className="absolute"
          allowFullScreen
        />
      </div>
    );
  } else {
    return (
      <a
        className="text-accent hover:underline text-lg md:text-2xl text-sans"
        {...props}
      />
    );
  }
}

function OL(props: object) {
  return (
    <ol
      className="list-decimal list-inside text-text-secondary text-lg md:text-2xl text-sans w-full h-auto px-6"
      {...props}
    />
  );
}

function UL(props: object) {
  return (
    <ul
      className="list-disc list-inside text-text-secondary text-lg md:text-2xl text-sans w-full h-auto px-6"
      {...props}
    />
  );
}

function Blockquote(props: object) {
  return (
    <blockquote
      className="border-l-4 border-text-primary bg-white/5 pl-4 py-2 italic text-gray-600 my-4"
      {...props}
    />
  );
}

function Table(props: object) {
  return (
    <table
      className="my-4 border-collapse border border-text-primary w-full text-text-secondary text-lg md:text-2xl text-sans"
      {...props}
    />
  );
}

function TR(props: object) {
  return <tr className="border border-text-primary" {...props} />;
}

function TH(props: object) {
  return (
    <th
      className="border border-text-primary px-4 py-3 bg-accent-soft text-center"
      {...props}
    />
  );
}

function TD(props: object) {
  return <td className="border border-text-primary px-4 py-2" {...props} />;
}

function Code(props: {
  children?: React.ReactNode;
  className?: string;
  node?: any;
}) {
  const { children, className, node, ...rest } = props;
  const match = /language-(\w+)/.exec(className || "");
  return match ? (
    <SyntaxHighlighter
      {...rest}
      PreTag="div"
      children={String(children).replace(/\n$/, "")}
      language={match[1]}
      style={dracula}
    />
  ) : (
    <code
      {...rest}
      className={`bg-bg-elevated text-text-secondary font-mono p-1 rounded ${className}`}
    >
      {children}
    </code>
  );
}

function Image(props: { src?: string }) {
  const { src, ...rest } = props;
  return (
    <div className="flex justify-center items-center w-full h-auto">
      <img
        className="max-w-3/4 h-auto max-h-[60vh] rounded-lg my-4"
        src={`${import.meta.env.BASE_URL}${src}`}
        {...rest}
      />
    </div>
  );
}

const MarkdownComponents = {
  h1: H1,
  h2: H2,
  h3: H3,
  h4: H4,
  p: P,
  a: A,
  ul: UL,
  ol: OL,
  blockquote: Blockquote,
  table: Table,
  tr: TR,
  td: TD,
  th: TH,
  code: Code,
  img: Image,
};

export default MarkdownComponents;

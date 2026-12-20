import dynamic from 'next/dynamic';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
const SyntaxHighlighter = dynamic(() => import('react-syntax-highlighter').then((mod) => mod.PrismAsyncLight), {
  ssr: false,
});
import { coldarkCold, tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';

import { useDarkValue } from '../utils/generics';

export default function Markdown({ text }) {
  const darkMode = useDarkValue();

  return (
    <div className="kvn-markdown">
      <ReactMarkdown
        components={{
          a({ children, href }) {
            return String(href).startsWith('/') ? (
              <Link href={href}>{children}</Link>
            ) : (
              <a href={String(href)} target="_blank" rel="noreferrer">
                {children}
              </a>
            );
          },
          code({ node: _, className, children, ...props }) {
            const matchLang = /language-(\w+)/.exec(className || '');
            const highlighterProps = {
              PreTag: 'div',
              language: matchLang ? matchLang[1] : null,
              style: darkMode.mounted && darkMode.value ? tomorrow : coldarkCold,
              ...props,
            };
            return highlighterProps.language ? (
              <SyntaxHighlighter {...highlighterProps}>{String(children).replace(/\n$/, '')}</SyntaxHighlighter>
            ) : (
              <code className={className} {...props}>
                {children}
              </code>
            );
          },
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}

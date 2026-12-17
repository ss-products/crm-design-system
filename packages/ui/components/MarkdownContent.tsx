'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

/**
 * 마크다운 본문 렌더러.
 * tailwindcss/typography 플러그인을 쓰지 않으므로 요소별 스타일을 직접 지정합니다.
 */
export function MarkdownContent({
  content,
  className = '',
}: {
  content: string;
  className?: string;
}) {
  return (
    <div className={`text-sm leading-7 break-words text-ink-900 ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="mt-6 mb-3 text-xl font-bold text-ink-950 first:mt-0">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-6 mb-2 text-lg font-bold text-ink-950 first:mt-0">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-5 mb-2 text-base font-semibold text-ink-950 first:mt-0">
              {children}
            </h3>
          ),
          p: ({ children }) => <p className="my-3 first:mt-0">{children}</p>,
          ul: ({ children }) => (
            <ul className="my-3 list-disc space-y-1 pl-5">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="my-3 list-decimal space-y-1 pl-5">{children}</ol>
          ),
          a: ({ children, href }) => (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-blue-600 underline underline-offset-2 hover:text-blue-700"
            >
              {children}
            </a>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-ink-950">{children}</strong>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-4 rounded-r-lg border-l-4 border-blue-400 bg-blue-50 py-2.5 pr-3 pl-4 text-blue-900">
              {children}
            </blockquote>
          ),
          hr: () => <hr className="my-6 border-ink-300" />,
          code: ({ className: codeClass, children }) => {
            // 인라인 코드에는 언어 클래스가 붙지 않습니다.
            const isBlock = Boolean(codeClass);
            if (isBlock) {
              return (
                <code className="block font-mono text-[13px] whitespace-pre">
                  {children}
                </code>
              );
            }
            return (
              <code className="rounded bg-ink-100 px-1.5 py-0.5 font-mono text-[13px] text-pink-600">
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="my-4 overflow-x-auto rounded-lg bg-ink-950 p-4 text-ink-100">
              {children}
            </pre>
          ),
          table: ({ children }) => (
            <div className="my-4 overflow-x-auto">
              <table className="min-w-full border-collapse text-left text-[13px]">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border border-ink-300 bg-ink-50 px-3 py-2 font-semibold text-ink-900">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-ink-300 px-3 py-2">{children}</td>
          ),
          img: ({ src, alt }) =>
            typeof src === 'string' ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={src}
                alt={alt ?? ''}
                className="my-4 h-auto max-w-full rounded-lg border border-ink-100"
              />
            ) : null,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

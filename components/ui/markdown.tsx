import ReactMarkdown from "react-markdown";
import type { Components as MarkdownComponents } from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";
import { CodeBlock, CodeBlockCode } from "@/components/ui/code-block";

function extractLanguage(className?: string): string {
  if (!className) return "plaintext"
  const match = className.match(/language-(\w+)/)
  return match ? match[1] : "plaintext"
}


const components = {
  a: ({ href, children }: { href: string | undefined, children: React.ReactNode }) => {
    return <a href={href ?? ''} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-600 break-words">{children}</a>
  },
  p: ({ children }: { children: React.ReactNode }) => {
    return <p className="mb-3 sm:mb-4 text-sm sm:text-base leading-relaxed">{children}</p>
  },
  h1: ({ children }: { children: React.ReactNode }) => {
    return <h1 className="mt-4 sm:mt-6 mb-2 text-2xl sm:text-3xl font-semibold tracking-tight">{children}</h1>
  },
  h2: ({ children }: { children: React.ReactNode }) => {
    return <h2 className="mt-3 sm:mt-4 mb-2 text-xl sm:text-2xl font-medium tracking-tight border-b border-primary/20 pb-2">{children}</h2>
  },
  h3: ({ children }: { children: React.ReactNode }) => {
    return <h3 className="mt-3 sm:mt-4 mb-2 text-base sm:text-lg font-medium tracking-tight text-primary">{children}</h3>
  },
  h4: ({ children }: { children: React.ReactNode }) => {
    return <h4 className="mt-3 sm:mt-4 text-sm sm:text-base font-medium tracking-tight text-primary mb-2">{children}</h4>
  },
  ul: ({ children }: { children: React.ReactNode }) => {
    return <ul className="list-disc list-outside ml-4 sm:ml-6 my-2 text-sm sm:text-base">{children}</ul>
  },
  ol: ({ children }: { children: React.ReactNode }) => {
    return <ol className="list-decimal list-outside ml-4 sm:ml-6 my-2 text-sm sm:text-base">{children}</ol>
  },
  li: ({ children }: { children: React.ReactNode }) => {
    return <li className="mb-1.5 sm:mb-2 ml-1 sm:ml-2">{children}</li>
  },
  img: ({ src, alt }: { src: string, alt: string }) => {
    return <img src={src} alt={alt} className="w-full max-w-full sm:max-w-lg my-3 sm:my-4 h-auto rounded-md" />
  },
  blockquote: ({ children }: { children: React.ReactNode }) => {
    return <blockquote className="text-xs sm:text-sm text-muted-foreground border-l-4 border-primary/20 pl-3 sm:pl-4 py-2 bg-muted/50 rounded-md">{children}</blockquote>
  },
  code: function CodeComponent({ className, children, ...props }: { className?: string; children: React.ReactNode; node?: { position?: { start?: { line?: number }, end?: { line?: number } } }; [key: string]: unknown }) {
    const isInline =
      !props.node?.position?.start?.line ||
      props.node?.position?.start?.line === props.node?.position?.end?.line

    if (isInline) {
      return (
        <span
          className={cn(
            "bg-primary-foreground text-primary rounded-sm px-1 font-mono text-xs sm:text-sm break-all",
            className
          )}
          {...props}
        >
          {children}
        </span>
      )
    }

    const language = extractLanguage(className)

    return (
      <CodeBlock className={cn("my-3 sm:my-4", className)}>
        <CodeBlockCode code={children as string} language={language} />
      </CodeBlock>
    )
  },
  pre: function PreComponent({ children }: { children: React.ReactNode }) {
    return <>{children}</>
  },
  hr: () => {
    return <hr className="my-3 sm:my-4 border-t border-primary/20" />
  },
  table: ({ children }: { children: React.ReactNode }) => {
    return (
      <div className="w-full overflow-x-auto my-3 sm:my-4 -mx-1 px-1">
        <table className="min-w-full border-collapse border border-gray-300 text-xs sm:text-sm">{children}</table>
      </div>
    )
  },
  th: ({ children }: { children: React.ReactNode }) => {
    return <th className="border border-gray-300 p-1.5 sm:p-2 whitespace-nowrap">{children}</th>
  },
  td: ({ children }: { children: React.ReactNode }) => {
    return <td className="border border-gray-300 p-1.5 sm:p-2">{children}</td>
  }
}

export default function Markdown({ children, className }: { children: string, className?: string }) {
  return (
    <div className={cn("w-full overflow-hidden", className)}>
      {/* Casting to the type expected by react-markdown */}
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components as unknown as MarkdownComponents}>{children}</ReactMarkdown>
    </div>
  );
}
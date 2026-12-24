import { useMemo, useState } from 'react';
import katex from 'katex';
import { Check, Copy } from 'lucide-react';

interface MathProps {
  tex: string;
  display?: boolean;
  className?: string;
  copyable?: boolean;
}

export function MathTex({ tex, display = false, className = '', copyable = false }: MathProps) {
  const [copied, setCopied] = useState(false);

  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: 'ignore',
      });
    } catch {
      return tex;
    }
  }, [tex, display]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(tex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  if (!display) {
    return (
      <span
        dir="ltr"
        className={`math-ltr inline-block align-middle ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <div className={`group relative my-3 rounded-xl border border-slate-200/70 bg-slate-100/70 px-4 py-2 dark:border-slate-800/80 dark:bg-ink-950/70 ${className}`}>
      <div
        dir="ltr"
        className="math-ltr overflow-x-auto text-center"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {copyable && (
        <button
          type="button"
          onClick={handleCopy}
          title="نسخ كود LaTeX"
          className="no-print absolute left-2 top-2 rounded-lg border border-slate-300/70 bg-white/80 p-1.5 text-slate-600 opacity-0 transition hover:text-sky-500 group-hover:opacity-100 dark:border-slate-700 dark:bg-ink-900/90 dark:text-slate-300"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      )}
    </div>
  );
}

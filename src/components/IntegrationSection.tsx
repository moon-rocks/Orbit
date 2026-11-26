import { useState } from 'react';
import { Check, Cloud, Copy, Server } from 'lucide-react';
import { INTEGRATION_STACKS } from '../data/nexusData';

export function IntegrationSection() {
  const [selectedId, setSelectedId] = useState<'api' | 'cloud'>('api');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeStack =
    INTEGRATION_STACKS.find((stack) => stack.id === selectedId) ?? INTEGRATION_STACKS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeStack.snippet);
      setCopiedId(activeStack.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(activeStack.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <section
      id="integration"
      className="relative z-10 scroll-mt-20 bg-[#0a0a0c]/92 mx-auto px-6 py-24 md:py-28 max-w-[77.5rem]"
    >
      <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#f5b8d0]">
        Integration
      </p>
      <h2
        className="mt-3 font-display font-semibold tracking-tight text-[#f4f2ef] max-w-2xl"
        style={{ fontSize: 'clamp(1.9rem, 4.4vw, 3.35rem)', lineHeight: 1.06 }}
      >
        Deploy seamlessly across your stack
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14">
        {INTEGRATION_STACKS.map((stack) => {
          const isSelected = stack.id === selectedId;
          const Icon = stack.id === 'api' ? Server : Cloud;
          return (
            <button
              key={stack.id}
              type="button"
              onClick={() => setSelectedId(stack.id)}
              aria-pressed={isSelected}
              className={`text-left flex flex-col rounded-2xl border px-8 py-9 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5b8d0] ${
                isSelected
                  ? 'bg-[#16161c] border-[#f5b8d0]/45'
                  : 'bg-[#111115] border-white/[0.08] hover:bg-[#15151a] hover:border-white/[0.16]'
              }`}
            >
              <Icon className="w-8 h-8 text-[#f5b8d0] mb-6" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold tracking-tight text-[#f4f2ef] mb-2">
                {stack.title}
              </h3>
              <p className="text-sm text-[#a4a097] leading-relaxed">{stack.summary}</p>
              <ul className="mt-6 space-y-2 text-xs text-[#c7c2ba]">
                {stack.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#f5b8d0] select-none" aria-hidden="true">
                      ·
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>

      {/* Live Configuration Snippet Inspector */}
      <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#0e0e13] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-white/[0.06]">
          <div className="flex items-center gap-3 text-xs text-[#b8b4ae]">
            <span className="font-mono text-[#f5b8d0]">{activeStack.language}</span>
            <span aria-hidden="true">·</span>
            <span>{activeStack.snippetLabel}</span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.06] text-[#f4f2ef] hover:bg-white/[0.12] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedId === activeStack.id ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#f5b8d0]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy snippet</span>
              </>
            )}
          </button>
        </div>
        <pre className="p-6 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed text-[#e5e1dc]">
          <code>{activeStack.snippet}</code>
        </pre>
      </div>
    </section>
  );
}

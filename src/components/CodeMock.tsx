type CodeMockProps = {
  language: string;
  code: string;
};

export function CodeMock({ language, code }: CodeMockProps) {
  return (
    <div className="glass card-sheen rounded-2xl p-5 shadow-card">
      <div className="flex items-center justify-between text-xs text-haze">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-electric" />
          <span className="uppercase tracking-[0.22em]">{language}</span>
        </div>
        <span className="rounded-full border border-electric/30 bg-electric/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-aurora">
          Trace Mode
        </span>
      </div>
      <pre className="mt-4 overflow-auto rounded-xl border border-white/10 bg-night/90 p-4 text-xs text-mist">
        <code>{code}</code>
      </pre>
      <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-haze">
        <div className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2">
          18 steps
        </div>
        <div className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2">
          4 pointers
        </div>
        <div className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2">
          O(n log n)
        </div>
      </div>
    </div>
  );
}

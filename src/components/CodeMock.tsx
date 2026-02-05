type CodeMockProps = {
  language: string;
  code: string;
};

export function CodeMock({ language, code }: CodeMockProps) {
  return (
    <div className="glass card-sheen rounded-2xl p-4 shadow-card">
      <div className="flex items-center justify-between text-xs text-white/60">
        <span className="uppercase tracking-[0.2em]">{language}</span>
        <span className="rounded-full bg-white/10 px-2 py-1">Trace Mode</span>
      </div>
      <pre className="mt-4 overflow-auto rounded-xl bg-black/40 p-4 text-xs text-white/80">
        <code>{code}</code>
      </pre>
      <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-white/60">
        <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
          18 steps
        </div>
        <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
          4 pointers
        </div>
        <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
          O(n log n)
        </div>
      </div>
    </div>
  );
}

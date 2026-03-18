type TagProps = {
  label: string;
};

export function Tag({ label }: TagProps) {
  return (
    <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-medium text-haze shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
      {label}
    </span>
  );
}

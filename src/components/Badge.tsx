type BadgeProps = {
  label: string;
};

export function Badge({ label }: BadgeProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-electric/30 bg-electric/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-aurora shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]">
      {label}
    </span>
  );
}

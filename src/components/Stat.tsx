type StatProps = {
  value: string;
  label: string;
};

export function Stat({ value, label }: StatProps) {
  return (
    <div className="glass card-sheen rounded-2xl px-5 py-5 shadow-card">
      <div className="text-3xl font-semibold text-mist">{value}</div>
      <div className="mt-2 text-[11px] uppercase tracking-[0.22em] text-haze">{label}</div>
    </div>
  );
}

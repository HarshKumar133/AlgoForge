import Link from "next/link";

type ButtonProps = {
  href?: string;
  label: string;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
};

const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "border border-aurora/45 bg-gradient-to-b from-aurora to-electric text-ink shadow-glow hover:-translate-y-0.5 hover:shadow-[0_24px_42px_-24px_rgba(91,192,255,0.9)]",
  outline:
    "border border-white/18 bg-white/[0.03] text-mist hover:border-electric/60 hover:bg-electric/10 hover:text-white",
  ghost: "text-haze hover:bg-white/5 hover:text-white"
};

const sizeStyles: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-9 px-3.5 text-xs",
  md: "h-10 px-4.5 text-sm",
  lg: "h-12 px-6 text-sm"
};

export function Button({
  href,
  label,
  variant = "primary",
  size = "md"
}: ButtonProps) {
  const className = `inline-flex items-center justify-center rounded-xl font-semibold tracking-[0.01em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric/50 ${
    variantStyles[variant]
  } ${sizeStyles[size]}`;

  if (href) {
    return (
      <Link href={href} className={className}>
        {label}
      </Link>
    );
  }

  return <span className={className}>{label}</span>;
}

import Link from "next/link";

type ButtonProps = {
  href?: string;
  label: string;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
};

const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-electric text-ink shadow-glow hover:shadow-lg hover:shadow-electric/40",
  outline:
    "border border-white/20 text-white hover:border-electric/60 hover:text-electric",
  ghost: "text-white/70 hover:text-white"
};

const sizeStyles: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-3 py-2 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-3 text-base"
};

export function Button({
  href,
  label,
  variant = "primary",
  size = "md"
}: ButtonProps) {
  const className = `inline-flex items-center justify-center rounded-full font-semibold transition ${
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

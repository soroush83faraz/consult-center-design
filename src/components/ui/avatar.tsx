import { cn } from "@/lib/utils";

type Size = "xs" | "sm" | "md" | "lg" | "xl";

const sizes: Record<Size, string> = {
  xs: "h-7 w-7 text-2xs",
  sm: "h-9 w-9 text-xs",
  md: "h-11 w-11 text-sm",
  lg: "h-14 w-14 text-base",
  xl: "h-20 w-20 text-2xl",
};

const tones = {
  brand: "bg-brand-50 text-brand-700 ring-brand-100",
  patient: "bg-[#EDEAE1] text-[#7A6A3E] ring-[#E3DDCB]",
  neutral: "bg-surface-2 text-ink-soft ring-line",
};

export function Avatar({
  initials,
  size = "md",
  tone = "brand",
  className,
}: {
  initials: string;
  size?: Size;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold ring-1 ring-inset tracking-tight",
        sizes[size],
        tones[tone],
        className,
      )}
      aria-hidden
    >
      {initials}
    </span>
  );
}

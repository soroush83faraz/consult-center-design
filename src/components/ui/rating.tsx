import { Star } from "lucide-react";
import { cn, toFa } from "@/lib/utils";

/** ارزیابی کلی مشاور — one signal among several, never the only one. */
export function RatingStars({
  value,
  size = 16,
  showValue = false,
}: {
  value: number;
  size?: number;
  showValue?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-1.5" aria-label={`ارزیابی ${value} از ۵`}>
      <span className="inline-flex gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            style={{ width: size, height: size }}
            className={cn(
              i <= value ? "fill-saffron text-saffron" : "fill-line text-line",
            )}
            strokeWidth={0}
          />
        ))}
      </span>
      {showValue && (
        <span className="tnum text-xs font-semibold text-ink-soft">
          {toFa(value)}
          <span className="text-ink-muted">/۵</span>
        </span>
      )}
    </span>
  );
}

import { cn } from "@/lib/utils";

/** The three rising bars, drawn in the current text colour. */
export function BrandGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="10 10 44 44" fill="currentColor" aria-hidden="true" className={className}>
      <rect x="10" y="36" width="10" height="18" rx="1" />
      <rect x="27" y="24" width="10" height="30" rx="1" />
      <rect x="44" y="10" width="10" height="44" rx="1" />
    </svg>
  );
}

/** Minimal monochrome lockup: rising-bars mark + lowercase wordmark. */
export function BrandMark({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2 select-none text-foreground", className)}>
      <BrandGlyph className={cn("shrink-0", compact ? "h-[18px] w-[18px]" : "h-5 w-5")} />
      <span
        className={cn(
          "font-sans font-semibold leading-none tracking-[-0.04em]",
          compact ? "text-lg" : "text-xl"
        )}
      >
        sportsmetric
      </span>
    </span>
  );
}

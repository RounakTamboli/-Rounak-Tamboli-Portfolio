import { hasPlaceholder } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/** Renders text, outlining it when it still contains a [placeholder]. */
export function Text({ children, className }: { children: string; className?: string }) {
  if (!hasPlaceholder(children)) return <span className={className}>{children}</span>;
  return (
    <span
      title="Placeholder — replace in src/data/portfolio.ts"
      className={cn(
        "rounded-sm border border-dashed border-placeholder/60 bg-placeholder/10 px-1 text-placeholder",
        className,
      )}
    >
      {children}
    </span>
  );
}

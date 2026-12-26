import { cn } from "@/lib/utils";

/** CBA HERC mark: a rover wheel crossed by an orbital trajectory. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={cn("size-9", className)}>
      <circle cx="24" cy="24" r="9" stroke="currentColor" strokeWidth="2.6" />
      <circle cx="24" cy="24" r="2" fill="currentColor" />
      <ellipse
        cx="24"
        cy="24"
        rx="21"
        ry="8"
        transform="rotate(-28 24 24)"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.4"
      />
      <circle cx="42.5" cy="14.1" r="2.6" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <BrandMark />
      <span className="flex flex-col leading-none">
        <span className="text-[1.05rem] font-semibold tracking-[0.02em]">CBA HERC</span>
        <span className="eyebrow mt-1 text-[0.5625rem] opacity-70">Rover Team</span>
      </span>
    </span>
  );
}

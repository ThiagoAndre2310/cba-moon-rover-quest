import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ActionLinkProps = {
  /** Address for in-page anchors, mailto and external links. */
  href?: string;
  /** Page of this site; takes precedence over href. */
  to?: LinkProps["to"];
  children: ReactNode;
  tone?: "light" | "outline" | "navy";
  className?: string;
};

const tones = {
  light: "bg-background text-navy before:bg-sky",
  outline:
    "text-primary-foreground ring-1 ring-inset ring-primary-foreground/35 before:bg-primary-foreground/12 hover:ring-primary-foreground/70",
  navy: "bg-navy text-primary-foreground before:bg-deep",
} as const;

/** Pill action with a fill that rises on hover and an arrow that launches. */
export function ActionLink({ href, to, children, tone = "light", className }: ActionLinkProps) {
  const classes = cn(
    "group relative isolate inline-flex h-14 items-center gap-4 overflow-hidden rounded-full pr-2 pl-7 text-sm font-medium tracking-wide transition-[box-shadow,transform,background-color,color] duration-500 ease-out-expo hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-azure focus-visible:outline-offset-4",
    "before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-500 before:ease-out-expo hover:before:scale-y-100",
    "active:scale-[0.98]",
    tones[tone],
    className,
  );
  const content = (
    <>
      <span>{children}</span>
      <span
        className={cn(
          "relative grid size-10 place-items-center overflow-hidden rounded-full",
          tone === "light" && "bg-navy text-primary-foreground",
          tone === "outline" && "bg-primary-foreground text-navy",
          tone === "navy" && "bg-primary-foreground text-navy",
        )}
      >
        <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-6 group-hover:-translate-y-6" />
        <ArrowUpRight className="absolute size-4 -translate-x-6 translate-y-6 transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={classes}>
      {content}
    </a>
  );
}

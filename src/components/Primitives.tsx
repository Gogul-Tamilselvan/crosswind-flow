import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string | undefined }) {
  return (
    <span className={cn("eyebrow inline-flex items-center gap-2 text-brand-mid", className)}>
      <span aria-hidden className="h-px w-6 bg-brand-mid/50" />
      {children}
    </span>
  );
}

export function ArrowButton({
  to,
  href,
  children,
  variant = "solid",
  className,
  type,
  onClick,
}: {
  to?: string | undefined;
  href?: string | undefined;
  children: ReactNode;
  variant?: "solid" | "outline" | "light" | undefined;
  className?: string | undefined;
  type?: "button" | "submit" | undefined;
  onClick?: (() => void) | undefined;
}) {
  const styles = cn(
    "group inline-flex items-center gap-3 px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-colors",
    variant === "solid" && "bg-brand text-white hover:bg-navy",
    variant === "outline" && "border border-brand/25 text-brand hover:border-brand hover:bg-soft",
    variant === "light" && "border border-white/25 text-white hover:bg-white/10",
    className,
  );

  const inner = (
    <>
      {children}
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
        ↗
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={styles} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {inner}
      </a>
    );
  }
  if (to) {
    return (
      <Link to={to as never} className={styles}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} onClick={onClick} className={styles}>
      {inner}
    </button>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
  invert = false,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode | undefined;
  align?: "left" | "center" | undefined;
  invert?: boolean | undefined;
  className?: string | undefined;
}) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <Eyebrow className={invert ? "text-white/60" : undefined}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "display mt-5 text-[clamp(2rem,4.4vw,3.5rem)]",
          invert ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "mt-5 text-[1.0625rem] leading-relaxed",
            invert ? "text-white/70" : "text-muted-foreground",
          )}
        >
          {lead}
        </p>
      ) : null}
    </Reveal>
  );
}

export function Shell({ children, className }: { children: ReactNode; className?: string | undefined }) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-5 sm:px-8", className)}>{children}</div>;
}

import clsx from "clsx";
import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  right,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  right?: ReactNode;
}) {
  return (
    <header className="px-5 pb-4 pt-2 flex items-end justify-between gap-3">
      <div>
        {eyebrow ? (
          <div className="text-[10px] uppercase tracking-[0.2em] text-muted font-num">
            {eyebrow}
          </div>
        ) : null}
        <h1 className="text-3xl font-semibold leading-none tracking-tight">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-2 text-sm text-muted">{subtitle}</p>
        ) : null}
      </div>
      {right}
    </header>
  );
}

export function Card({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={clsx(
        "rounded-3xl border border-[var(--border)] bg-surface p-5",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Stat({
  label,
  value,
  hint,
  tone = "default",
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  tone?: "default" | "positive" | "negative";
}) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.2em] text-muted">
        {label}
      </div>
      <div
        className={clsx(
          "font-num text-2xl mt-1",
          tone === "positive" && "text-positive",
          tone === "negative" && "text-negative"
        )}
      >
        {value}
      </div>
      {hint ? (
        <div className="text-xs text-muted mt-1">{hint}</div>
      ) : null}
    </div>
  );
}

export function Pill({
  children,
  color,
  className,
}: {
  children: ReactNode;
  color?: string;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs",
        className
      )}
      style={
        color
          ? {
              backgroundColor: `color-mix(in oklab, ${color} 18%, transparent)`,
              color,
            }
          : { backgroundColor: "var(--surface-2)", color: "var(--muted)" }
      }
    >
      {children}
    </span>
  );
}

export function ProgressBar({
  value,
  max,
  color = "var(--nu)",
}: {
  value: number;
  max: number;
  color?: string;
}) {
  const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-2">
      <div
        className="h-full rounded-full transition-[width] duration-500"
        style={{ width: `${pct}%`, backgroundColor: color }}
      />
    </div>
  );
}

export function EmptyState({
  title,
  hint,
  action,
}: {
  title: string;
  hint?: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-dashed border-[var(--border)] p-8 text-center">
      <div className="text-foreground font-medium">{title}</div>
      {hint ? (
        <div className="text-sm text-muted mt-1">{hint}</div>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

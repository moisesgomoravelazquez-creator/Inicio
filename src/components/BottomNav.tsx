"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TABS } from "@/lib/nav";
import clsx from "clsx";

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--border)] bg-[color-mix(in_oklab,var(--background)_88%,transparent)] backdrop-blur-xl safe-bottom"
      aria-label="Navegación principal"
    >
      <div className="no-scrollbar flex gap-1 overflow-x-auto px-3 py-2">
        {TABS.map((t) => {
          const active =
            t.href === "/" ? pathname === "/" : pathname.startsWith(t.href);
          const Icon = t.icon;
          return (
            <Link
              key={t.href}
              href={t.href}
              prefetch={false}
              className={clsx(
                "flex min-w-[64px] shrink-0 flex-col items-center gap-1 rounded-2xl px-3 py-2 text-[10px] uppercase tracking-wider transition-colors",
                active
                  ? "bg-nu/15 text-nu-soft"
                  : "text-muted hover:text-foreground"
              )}
            >
              <Icon size={20} strokeWidth={active ? 2.4 : 1.8} />
              <span className="font-medium">{t.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

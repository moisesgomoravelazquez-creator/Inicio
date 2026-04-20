"use client";

import { useEffect, useState } from "react";
import { ensureSeed } from "@/lib/seed";

export default function DBProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    ensureSeed()
      .catch((err) => console.error("[db] seed failed", err))
      .finally(() => setReady(true));
  }, []);

  if (!ready) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-muted">
        <div className="font-num text-sm">cargando…</div>
      </div>
    );
  }

  return <>{children}</>;
}

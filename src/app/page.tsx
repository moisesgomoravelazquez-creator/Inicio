"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { money } from "@/lib/format";
import { Card, PageHeader, Stat } from "@/components/ui";

export default function CuentasPage() {
  const accounts = useLiveQuery(
    () => db().accounts.orderBy("order").toArray(),
    []
  );

  const total = (accounts ?? []).reduce((s, a) => s + a.balance, 0);

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Patrimonio total"
        title={money(total)}
        subtitle="Tus cuentas hablan en una sola voz."
      />

      <section className="px-5 grid grid-cols-2 gap-3">
        <Card>
          <Stat
            label="Cuentas activas"
            value={accounts?.length ?? 0}
            hint="Listas para registrar"
          />
        </Card>
        <Card>
          <Stat
            label="Meta iPhone"
            value={money(23000)}
            hint="Septiembre 2026"
          />
        </Card>
      </section>

      <section className="px-5 space-y-3">
        <div className="text-[10px] uppercase tracking-[0.2em] text-muted">
          Tus cuentas
        </div>
        {(accounts ?? []).map((a) => (
          <Card key={a.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="h-10 w-10 rounded-2xl"
                style={{ backgroundColor: a.color }}
              />
              <div>
                <div className="font-medium">{a.name}</div>
                <div className="text-xs text-muted">
                  {a.apr ? `${(a.apr * 100).toFixed(2)}% anual` : "Sin rendimiento"}
                </div>
              </div>
            </div>
            <div className="font-num text-xl">{money(a.balance)}</div>
          </Card>
        ))}
      </section>
    </div>
  );
}

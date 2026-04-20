import Dexie, { type Table } from "dexie";

export type AccountId = "efectivo" | "nu" | "bancoppel" | "bitso" | "cetes";

export type CategoryId =
  | "comida"
  | "bebidas"
  | "transporte"
  | "entretenimiento"
  | "ropa"
  | "salud"
  | "tecnologia"
  | "hogar"
  | "otro";

export type TxKind = "ingreso" | "gasto" | "transferencia";

export interface Account {
  id: AccountId;
  name: string;
  color: string;
  balance: number;
  apr?: number;
  order: number;
}

export interface Transaction {
  id?: number;
  ts: number;
  kind: TxKind;
  amount: number;
  account: AccountId;
  toAccount?: AccountId;
  category?: CategoryId;
  note?: string;
  weekKey: string;
  source?: "manual" | "ai" | "import";
}

export interface Goal {
  id?: number;
  name: string;
  target: number;
  saved: number;
  deadline?: number;
  account?: AccountId;
  color?: string;
  pinned?: boolean;
  createdAt: number;
}

export interface Subscription {
  id?: number;
  name: string;
  amount: number;
  cadence: "mensual" | "anual";
  account: AccountId;
  nextCharge: number;
  active: boolean;
}

export interface IphoneCheck {
  id?: number;
  weekKey: string;
  date: number;
  amount: number;
  done: boolean;
}

export interface Habit {
  id?: number;
  name: string;
  emoji?: string;
  color?: string;
  createdAt: number;
  archived?: boolean;
}

export interface HabitLog {
  id?: number;
  habitId: number;
  dayKey: string;
  done: boolean;
}

export interface Product {
  id?: number;
  name: string;
  price: number;
  cost?: number;
  unit?: string;
  emoji?: string;
}

export interface SaleDay {
  id?: number;
  weekday: number;
  location: string;
  active: boolean;
}

export interface ArchivedWeek {
  id?: number;
  weekKey: string;
  income: number;
  expense: number;
  byCategory: Record<string, number>;
  closedAt: number;
  notes?: string;
}

export interface Setting {
  key: string;
  value: unknown;
}

export class InicioDB extends Dexie {
  accounts!: Table<Account, AccountId>;
  transactions!: Table<Transaction, number>;
  goals!: Table<Goal, number>;
  subscriptions!: Table<Subscription, number>;
  iphoneChecks!: Table<IphoneCheck, number>;
  habits!: Table<Habit, number>;
  habitLogs!: Table<HabitLog, number>;
  products!: Table<Product, number>;
  saleDays!: Table<SaleDay, number>;
  archivedWeeks!: Table<ArchivedWeek, number>;
  settings!: Table<Setting, string>;

  constructor() {
    super("inicio-finanzas");
    this.version(1).stores({
      accounts: "id, order",
      transactions: "++id, ts, account, toAccount, category, kind, weekKey",
      goals: "++id, name, deadline, pinned",
      subscriptions: "++id, name, nextCharge, active",
      iphoneChecks: "++id, weekKey, date, done",
      habits: "++id, name, archived",
      habitLogs: "++id, habitId, dayKey, [habitId+dayKey]",
      products: "++id, name",
      saleDays: "++id, weekday",
      archivedWeeks: "++id, weekKey, closedAt",
      settings: "key",
    });
  }
}

let _db: InicioDB | null = null;
export function db(): InicioDB {
  if (typeof window === "undefined") {
    throw new Error("DB only available in the browser");
  }
  if (!_db) _db = new InicioDB();
  return _db;
}

export async function exportAll(): Promise<string> {
  const d = db();
  const dump = {
    version: 1,
    exportedAt: Date.now(),
    accounts: await d.accounts.toArray(),
    transactions: await d.transactions.toArray(),
    goals: await d.goals.toArray(),
    subscriptions: await d.subscriptions.toArray(),
    iphoneChecks: await d.iphoneChecks.toArray(),
    habits: await d.habits.toArray(),
    habitLogs: await d.habitLogs.toArray(),
    products: await d.products.toArray(),
    saleDays: await d.saleDays.toArray(),
    archivedWeeks: await d.archivedWeeks.toArray(),
    settings: await d.settings.toArray(),
  };
  return JSON.stringify(dump, null, 2);
}

export async function importAll(json: string): Promise<void> {
  const data = JSON.parse(json);
  const d = db();
  await d.transaction(
    "rw",
    [
      d.accounts,
      d.transactions,
      d.goals,
      d.subscriptions,
      d.iphoneChecks,
      d.habits,
      d.habitLogs,
      d.products,
      d.saleDays,
      d.archivedWeeks,
      d.settings,
    ],
    async () => {
      await Promise.all([
        d.accounts.clear(),
        d.transactions.clear(),
        d.goals.clear(),
        d.subscriptions.clear(),
        d.iphoneChecks.clear(),
        d.habits.clear(),
        d.habitLogs.clear(),
        d.products.clear(),
        d.saleDays.clear(),
        d.archivedWeeks.clear(),
        d.settings.clear(),
      ]);
      if (data.accounts) await d.accounts.bulkAdd(data.accounts);
      if (data.transactions) await d.transactions.bulkAdd(data.transactions);
      if (data.goals) await d.goals.bulkAdd(data.goals);
      if (data.subscriptions) await d.subscriptions.bulkAdd(data.subscriptions);
      if (data.iphoneChecks) await d.iphoneChecks.bulkAdd(data.iphoneChecks);
      if (data.habits) await d.habits.bulkAdd(data.habits);
      if (data.habitLogs) await d.habitLogs.bulkAdd(data.habitLogs);
      if (data.products) await d.products.bulkAdd(data.products);
      if (data.saleDays) await d.saleDays.bulkAdd(data.saleDays);
      if (data.archivedWeeks) await d.archivedWeeks.bulkAdd(data.archivedWeeks);
      if (data.settings) await d.settings.bulkAdd(data.settings);
    }
  );
}

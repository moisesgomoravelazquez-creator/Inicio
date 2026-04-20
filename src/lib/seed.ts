import { db, type Account } from "./db";

const DEFAULT_ACCOUNTS: Account[] = [
  { id: "efectivo", name: "Efectivo", color: "#f5c518", balance: 0, order: 0 },
  { id: "nu", name: "Nu / Cajita Turbo", color: "#8a05be", balance: 0, apr: 0.13, order: 1 },
  { id: "bancoppel", name: "Bancoppel", color: "#003da5", balance: 0, order: 2 },
  { id: "bitso", name: "Bitso", color: "#0abab5", balance: 0, order: 3 },
  { id: "cetes", name: "CETES", color: "#006847", balance: 0, apr: 0.0837, order: 4 },
];

export async function ensureSeed() {
  const d = db();
  const count = await d.accounts.count();
  if (count === 0) {
    await d.accounts.bulkPut(DEFAULT_ACCOUNTS);
    await d.settings.put({
      key: "profile",
      value: {
        name: "Moisés",
        weeklyIncome: 2400,
        extraShift: 350,
        payday: 2,
        birthday: "2026-12-16",
      },
    });
    await d.settings.put({ key: "iphoneGoalTarget", value: 23000 });
    await d.settings.put({ key: "createdAt", value: Date.now() });
  }
}

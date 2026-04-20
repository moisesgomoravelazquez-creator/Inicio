import {
  Wallet,
  CalendarDays,
  Sparkles,
  Flame,
  Smartphone,
  Receipt,
  TrendingUp,
  Package,
  Archive,
  type LucideIcon,
} from "lucide-react";

export type Tab = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const TABS: Tab[] = [
  { href: "/", label: "Cuentas", icon: Wallet },
  { href: "/semana", label: "Semana", icon: CalendarDays },
  { href: "/hablar", label: "Hablar", icon: Sparkles },
  { href: "/habitos", label: "Hábitos", icon: Flame },
  { href: "/iphone", label: "iPhone", icon: Smartphone },
  { href: "/gastos", label: "Gastos", icon: Receipt },
  { href: "/crece", label: "Crece", icon: TrendingUp },
  { href: "/trabajo", label: "Trabajo", icon: Package },
  { href: "/historial", label: "Historial", icon: Archive },
];

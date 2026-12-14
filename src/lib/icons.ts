import {
  Activity,
  CircleDollarSign,
  Cpu,
  Droplet,
  Factory,
  GraduationCap,
  House,
  Leaf,
  Lock,
  Plane,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Trophy,
  Truck,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

/**
 * Icon keys usable from JSON content. Listing icons explicitly (instead of
 * importing lucide's whole `icons` map) keeps the bundle tree-shaken.
 */
export const contentIcons = {
  activity: Activity,
  cpu: Cpu,
  dollar: CircleDollarSign,
  droplet: Droplet,
  factory: Factory,
  "graduation-cap": GraduationCap,
  house: House,
  leaf: Leaf,
  lock: Lock,
  plane: Plane,
  "shield-check": ShieldCheck,
  "shopping-cart": ShoppingCart,
  sparkles: Sparkles,
  trophy: Trophy,
  truck: Truck,
  utensils: UtensilsCrossed,
} satisfies Record<string, LucideIcon>;

export type ContentIconKey = keyof typeof contentIcons;

export function getContentIcon(key: string): LucideIcon {
  return contentIcons[key as ContentIconKey] ?? Sparkles;
}

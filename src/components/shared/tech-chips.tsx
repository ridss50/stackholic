import { cn } from "@/lib/utils";

export function TechChips({ items, className, size = "md" }: { items: string[]; className?: string; size?: "sm" | "md" }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            "rounded-md border border-line bg-white font-medium text-navy",
            size === "sm" ? "px-2 py-0.5 text-[11.5px]" : "px-3 py-1.5 text-[13px]",
          )}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

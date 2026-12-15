"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Tabs } from "radix-ui";
import { cn } from "@/lib/utils";

export type TechTab = {
  /** Used in element ids and aria references, so no spaces. */
  id: string;
  label: string;
  items: { name: string; logo: ReactNode }[];
  /** Technologies we have no logo for, listed by name. */
  others: string[];
};

/** Underlined tabs over an open grid of logos. Swipeable tab row on small screens. */
export function TechTabs({ tabs }: { tabs: TechTab[] }) {
  const [active, setActive] = useState(tabs[0].id);
  const list = useRef<HTMLDivElement>(null);

  const select = (id: string) => {
    setActive(id);
    // Keeps the chosen tab in view on small screens without moving the page itself.
    const node = list.current;
    const tab = node?.querySelector<HTMLElement>(`[data-tab="${id}"]`);
    if (node && tab) node.scrollTo({ left: tab.offsetLeft - (node.clientWidth - tab.offsetWidth) / 2 });
  };

  return (
    <Tabs.Root value={active} onValueChange={select}>
      <div className="relative -mx-[clamp(18px,4.5vw,32px)] md:mx-0">
        <Tabs.List
          ref={list}
          aria-label="Technology categories"
          className="relative flex [scrollbar-width:none] overflow-x-auto border-b border-line px-[clamp(8px,2vw,20px)] motion-safe:scroll-smooth md:justify-center md:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {tabs.map((tab) => (
            <Tabs.Trigger
              key={tab.id}
              value={tab.id}
              data-tab={tab.id}
              className="relative shrink-0 rounded-t-md px-3.5 py-3.5 text-[15px] font-semibold whitespace-nowrap text-subtle transition-colors outline-none hover:text-navy focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset data-[state=active]:text-brand-2 lg:px-5"
            >
              {tab.label}
              {active === tab.id ? (
                <motion.span
                  layoutId="tech-tab-underline"
                  className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-brand"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              ) : null}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </div>

      {/* Panels share one grid cell and stay in the HTML: no height jumps, and every name is crawlable. */}
      <div className="mt-10 grid sm:mt-14">
        {tabs.map((tab) => (
          <Tabs.Content
            key={tab.id}
            value={tab.id}
            forceMount
            hidden={false}
            className="col-start-1 row-start-1 flex flex-col items-center justify-center transition-[opacity,translate,visibility] duration-300 outline-none focus-visible:ring-2 focus-visible:ring-brand data-[state=inactive]:invisible data-[state=inactive]:translate-y-2 data-[state=inactive]:opacity-0"
          >
            {/* Seven or eight logos read better as 4 + 4 than as 6 + 1. */}
            <ul
              className={cn(
                "flex w-full flex-wrap justify-center gap-y-9 sm:gap-y-12",
                tab.items.length > 6 && tab.items.length < 9 && "lg:max-w-[820px] lg:*:w-1/4",
              )}
            >
              {tab.items.map((item) => (
                <li
                  key={item.name}
                  className="group flex w-1/3 flex-col items-center gap-3.5 px-1 text-center sm:w-1/4 lg:w-1/6 [&_svg]:size-10 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:-translate-y-1 sm:[&_svg]:size-12"
                >
                  {item.logo}
                  <span className="text-[13.5px] font-medium text-navy sm:text-[15px]">{item.name}</span>
                </li>
              ))}
            </ul>
            {tab.others.length > 0 ? (
              <p className="mt-8 text-center text-sm text-subtle">Also: {tab.others.join(", ")}</p>
            ) : null}
          </Tabs.Content>
        ))}
      </div>
    </Tabs.Root>
  );
}

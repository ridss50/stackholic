import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import technologies from "@/content/technologies.json";
// Logo paths from Simple Icons (CC0). Only the ones we use are stored, so there is no runtime dependency.
import techIcons from "@/content/tech-icons.json";
import { TechTabs, type TechTab } from "./tech-tabs";

const logos: Record<string, { color: string; path: string }> = techIcons;

/** Shown first, before a visitor picks a category. */
const mainStack = [
  "React",
  "Next.js",
  "Angular",
  "TypeScript",
  "Node.js",
  "Laravel",
  "Python",
  "Flutter",
  "Docker",
  "Kubernetes",
  "PostgreSQL",
  "MongoDB",
];

function toTab(label: string, names: string[]): TechTab {
  return {
    id: label.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    label,
    items: names
      .filter((name) => logos[name])
      .map((name) => ({
        name,
        logo: (
          <svg viewBox="0 0 24 24" fill={logos[name].color} aria-hidden="true">
            <path d={logos[name].path} />
          </svg>
        ),
      })),
    others: names.filter((name) => !logos[name]),
  };
}

// Built on the server, so the logo path data stays out of the JavaScript bundle.
const tabs = [toTab("Main stack", mainStack), ...technologies.map((group) => toTab(group.category, group.items))];

export function TechStack() {
  return (
    <section aria-labelledby="tech-title" className="section-y bg-white">
      <Reveal className="site-container">
        <h2 id="tech-title" className="mb-7 text-center text-[clamp(27px,3.2vw,40px)] tracking-[-0.02em] sm:mb-9">
          Technologies we build with
        </h2>
        <TechTabs tabs={tabs} />
        <div className="mt-11 text-center sm:mt-14">
          <Button asChild variant="brand" size="cta" className="h-[52px] rounded-full px-8 text-[15px]">
            <Link href="/technologies">
              See our full stack <ArrowRight />
            </Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}

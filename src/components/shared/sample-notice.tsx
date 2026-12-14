import { FlaskConical } from "lucide-react";

/** Shown on sample entries so placeholder content is never mistaken for real client work. */
export function SampleNotice({ kind }: { kind: "project" | "article" }) {
  return (
    <div
      role="note"
      className="flex items-start gap-3 rounded-lg border border-gold/40 bg-[#fbf6ea] px-4 py-3 text-[13.5px] text-[#6b5520]"
    >
      <FlaskConical className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <p className="text-inherit">
        {kind === "project"
          ? "Sample project. This illustrates how we approach this kind of work; it is not a specific client engagement."
          : "Sample article. This post is a draft preview and is not yet published to search engines."}
      </p>
    </div>
  );
}

export function SampleBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-[#fbf6ea] px-2 py-0.5 text-[11px] font-semibold text-[#6b5520]">
      <FlaskConical className="size-3" aria-hidden="true" /> Sample
    </span>
  );
}

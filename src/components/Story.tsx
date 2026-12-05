import { currentEmployer, path, story } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function Story() {
  return (
    <section id="story" className="wrap flex flex-col gap-12 py-24">
      <SectionHeading eyebrow="/story" title="Three things, learned in order." />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] border-t border-line-strong">
        {story.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col gap-3.5 py-8 ${
              i === 0 ? "pr-8" : "border-line-strong px-8 md:border-l"
            } max-md:px-0`}
          >
            <div className="flex justify-between font-mono text-xs text-stone">
              <span>{s.label}</span>
              <span>{s.since}</span>
            </div>
            <div
              className={`font-display text-[44px] leading-none font-bold tracking-[-0.035em] ${
                s.accent ? "text-ember" : ""
              }`}
            >
              {s.word}
            </div>
            <p className="m-0 text-[15px] leading-[1.65] text-lichen">
              {s.text}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-x-7 gap-y-2 border-t border-line-strong pt-6 font-mono text-[13px] text-stone">
        <span className="text-paper">Path —</span>
        <span className="text-paper">
          <span className="text-ember"> {currentEmployer}</span>
        </span>
        {path.map((p) => (
          <span key={p}>{p}</span>
        ))}
      </div>
    </section>
  );
}

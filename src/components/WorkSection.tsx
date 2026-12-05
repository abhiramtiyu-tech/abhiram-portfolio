import { work } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function WorkSection() {
  return (
    <section id="work" className="wrap flex flex-col gap-10 py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="/work" title="Interfaces, engineered." />
        <span className="font-mono text-xs text-stone">
          Client · Scope · Stack
        </span>
      </div>

      <div className="flex flex-col border-t border-line-strong">
        {work.map((w) => (
          <article
            key={w.org}
            className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] items-start gap-x-12 gap-y-6 border-b border-line-strong py-10"
          >
            <div className="flex items-baseline gap-4 md:sticky md:top-24">
              <span className="font-mono text-xs text-ember">{w.n}</span>
              <h3 className="m-0 font-display text-[clamp(32px,3.4vw,48px)] leading-none font-bold tracking-[-0.04em]">
                {w.org}
              </h3>
            </div>
            <div className="flex flex-col md:col-span-2">
              {w.clients.map((c) => (
                <div
                  key={c.client}
                  className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-x-8 gap-y-2 border-t border-line-faint py-[18px]"
                >
                  <div>
                    <h4 className="m-0 mb-1 font-display text-[22px] font-bold tracking-[-0.02em]">
                      {c.client}
                    </h4>
                    <div className="text-[15px] font-medium">{c.title}</div>
                  </div>
                  <p className="m-0 text-sm leading-relaxed text-lichen">
                    {c.desc}
                  </p>
                  <div className="font-mono text-xs leading-[1.8] text-stone">
                    {c.stack}
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

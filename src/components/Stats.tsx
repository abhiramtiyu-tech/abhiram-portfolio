import { stats } from "@/data/content";

export default function Stats() {
  return (
    <section className="border-y border-line" aria-label="At a glance">
      <dl className="wrap m-0 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse py-7">
            <dt className="mt-2 font-mono text-xs text-stone">{s.label}</dt>
            <dd
              className={`m-0 font-display text-[52px] leading-none font-bold tracking-[-0.04em] ${
                s.accent ? "text-ember" : ""
              }`}
            >
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

import Image from "next/image";
import { sketches } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function Sketchbook() {
  return (
    <section id="sketch" className="bg-paper text-graphite">
      <div className="wrap flex flex-col gap-12 py-24">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-end gap-10">
          <SectionHeading
            eyebrow="/sketchbook"
            title="Faces, in graphite."
            eyebrowClassName="text-ember-deep"
          />
          <p className="m-0 max-w-[520px] text-[17px] leading-relaxed text-graphite-soft">
            No formal class — just a pencil, a papaya in Class 3, and years of
            YouTube and friends. These are studies of people I find worth
            looking at twice.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] items-start gap-5">
          {sketches.map((s, i) => (
            <figure
              key={s.id}
              className={`m-0 flex flex-col gap-2.5 ${i % 2 ? "mt-10" : ""}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded shadow-[0_1px_0_var(--color-paper-shadow)]">
                <Image
                  src={s.src}
                  alt={`Graphite portrait study ${s.id}`}
                  fill
                  sizes="(max-width: 480px) 100vw, (max-width: 900px) 50vw, 20vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="font-mono text-[11px] text-graphite-muted">
                {s.id} · graphite
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

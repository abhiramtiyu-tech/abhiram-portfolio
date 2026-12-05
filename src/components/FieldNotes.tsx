import Image from "next/image";
import { photos } from "@/data/content";

export default function FieldNotes() {
  return (
    <section id="field" className="border-t border-line">
      <div className="relative h-[clamp(420px,62vw,760px)] overflow-hidden">
        <Image
          src="/images/field/common-mormon.jpg"
          alt="Common Mormon on ixora"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute bottom-[clamp(20px,4vw,56px)] left-[clamp(20px,4vw,56px)] mr-5 flex max-w-[440px] flex-col gap-3 rounded-xl bg-canopy p-7">
          <span className="font-mono text-[13px] text-ember">/field-notes</span>
          <h2 className="m-0 font-display text-[clamp(36px,4vw,56px)] leading-none font-bold tracking-[-0.04em]">
            Don&apos;t chase.
            <br />
            Wait.
          </h2>
          <p className="m-0 text-[15px] leading-relaxed text-lichen">
            Macro photography since 2015 — it started in the butterfly garden
            at Nandankanan, Bhubaneswar.
          </p>
        </div>
      </div>

      <div className="wrap grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-3 pt-6 pb-24">
        {photos.map((p) => (
          <figure key={p.id} className="group m-0 flex flex-col gap-2.5">
            <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
              <Image
                src={p.src}
                alt={p.name}
                fill
                sizes="(max-width: 520px) 100vw, (max-width: 1000px) 50vw, 25vw"
                className="object-cover transition-transform duration-[600ms] group-hover:scale-[1.04] motion-reduce:transition-none"
              />
            </div>
            <figcaption className="flex items-baseline justify-between gap-2">
              <span className="font-serif text-[19px] italic">{p.name}</span>
              <span className="font-mono text-[11px] text-stone">{p.id}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

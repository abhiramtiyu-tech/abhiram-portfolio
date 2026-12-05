import Image from "next/image";

const cardSizes = "(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw";

function CardLabel({
  n,
  text,
  light = false,
}: {
  n: string;
  text: string;
  light?: boolean;
}) {
  return (
    <span
      className={`flex w-fit items-baseline gap-2.5 rounded-md px-3 py-2 ${
        light ? "bg-paper text-graphite" : "bg-canopy text-paper"
      }`}
    >
      <span
        className={`font-mono text-[11px] ${light ? "" : "text-stone"}`}
      >
        {n}
      </span>
      <span className="font-serif text-xl italic">{text}</span>
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="wrap flex flex-col gap-12 pt-[clamp(48px,7vw,96px)] pb-14"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-stone">
        <span>Front-end tech lead · Sketch artist · Photographer</span>
        <span className="flex items-center gap-2 rounded-full border border-line-strong px-3 py-1.5">
          <span className="h-3 w-[3px] bg-ember" />
          Based in Bengaluru
        </span>
      </div>

      <h1 className="m-0 font-display text-[clamp(64px,12vw,200px)] leading-[0.86] font-extrabold tracking-[-0.06em]">
        Observe.
        <br />
        <span className="text-stone">Wait.</span>
        <br />
        <span className="text-ember">Refine.</span>
      </h1>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3">
        <a
          href="#sketch"
          className="relative block aspect-[4/5] overflow-hidden rounded-[14px] bg-paper"
        >
          <Image
            src="/images/sketches/sb-03.jpg"
            alt="Graphite portrait with headphones"
            fill
            preload
            sizes={cardSizes}
            className="object-cover"
          />
          <span className="absolute bottom-3.5 left-3.5">
            <CardLabel n="01" text="I sketch" light />
          </span>
        </a>

        <a
          href="#field"
          className="relative block aspect-[4/5] overflow-hidden rounded-[14px]"
        >
          <Image
            src="/images/field/common-jezebel.jpg"
            alt="Common Jezebel on lantana"
            fill
            preload
            sizes={cardSizes}
            className="object-cover object-[64%_40%]"
          />
          <span className="absolute bottom-3.5 left-3.5">
            <CardLabel n="02" text="I photograph" />
          </span>
        </a>

        <a
          href="#work"
          className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[14px] border border-line bg-moss p-6 text-paper"
        >
          <div className="font-mono text-[13px] leading-[1.9] text-stone">
            <div>
              <span className="text-ember">const</span>{" "}
              <span className="text-paper">craft</span> = {"{"}
            </div>
            <div className="pl-[18px]">
              observe: <span className="text-pollen">&apos;the user&apos;</span>,
            </div>
            <div className="pl-[18px]">
              wait:{" "}
              <span className="text-pollen">&apos;for the real problem&apos;</span>,
            </div>
            <div className="pl-[18px]">
              refine:{" "}
              <span className="text-pollen">
                &apos;until it feels inevitable&apos;
              </span>
            </div>
            <div>
              {"};"}
              <span className="ml-1 inline-block h-4 w-[9px] animate-[blink_1.1s_steps(1)_infinite] bg-ember align-middle motion-reduce:animate-none" />
            </div>
          </div>
          <CardLabel n="03" text="I build" />
        </a>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-end gap-8">
        <p className="m-0 max-w-[640px] text-[clamp(18px,1.6vw,22px)] leading-normal text-pretty">
          I build interfaces that people remember. 11 years of engineering
          large-scale web applications, with an eye shaped by butterfly
          photography and portrait sketching.
        </p>
        <div className="flex flex-wrap justify-end gap-3">
          <a
            href="#work"
            className="rounded-full bg-ember px-6 py-3.5 font-medium text-canopy transition-colors hover:bg-ember-hover"
          >
            See selected work →
          </a>
          <a
            href="#story"
            className="rounded-full border border-line-bold px-[22px] py-[13px] text-paper transition-colors hover:border-paper"
          >
            Read my story
          </a>
        </div>
      </div>
    </section>
  );
}

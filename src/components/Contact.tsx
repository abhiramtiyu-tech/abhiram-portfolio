import { links } from "@/data/content";

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-ember text-canopy">
      <div className="wrap flex flex-col gap-12 pt-24 pb-10">
        <span className="font-mono text-[13px]">/contact</span>
        <a
          href={`mailto:${links.email}`}
          className="font-display text-[clamp(48px,9vw,150px)] leading-[0.9] font-extrabold tracking-[-0.055em] text-canopy transition-colors hover:text-paper"
        >
          Let&apos;s build something people remember ↗
        </a>
        <div className="flex flex-wrap justify-between gap-6 border-t border-canopy pt-6 font-mono text-[13px]">
          <div className="flex flex-wrap gap-7">
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
              LinkedIn
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
              GitHub
            </a>
            <a href={`mailto:${links.email}`} className="hover:text-paper">
              {links.email}
            </a>
          </div>
          <span>Observe. Wait. Refine. — © {year}</span>
        </div>
      </div>
    </footer>
  );
}

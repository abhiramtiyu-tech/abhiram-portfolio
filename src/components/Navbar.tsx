import LogoMark from "./LogoMark";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Field Notes", href: "#field" },
  { label: "Sketchbook", href: "#sketch" },
  { label: "Story", href: "#story" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-canopy">
      <nav className="wrap flex flex-wrap items-center justify-between gap-6 py-[18px]">
        <a href="#top" className="flex items-center gap-3 text-paper">
          <LogoMark className="w-[34px]" />
          <span className="font-display text-xl font-bold tracking-[-0.03em]">
            Abhiram Tiyu
          </span>
        </a>
        <div className="flex flex-wrap gap-7 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-lichen transition-colors hover:text-paper"
            >
              {link.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="rounded-full bg-ember px-[18px] py-2.5 text-sm font-medium text-canopy transition-colors hover:bg-ember-hover"
        >
          Let&apos;s talk
        </a>
      </nav>
    </header>
  );
}

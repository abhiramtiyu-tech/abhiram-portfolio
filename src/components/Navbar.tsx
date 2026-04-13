"use client";

export default function Navbar() {
  const links = [
    { label: "Work", href: "#work" },
    { label: "Gallery", href: "#gallery" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="flex justify-between items-center mb-16 relative z-10 opacity-0 animate-[fadeUp_0.8s_ease_0.2s_forwards]">
      <a href="#" className="font-display font-[800] text-[15px] text-ink-900 tracking-tight">
        AT.
      </a>
      <ul className="flex gap-7">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="font-mono text-[11px] text-cream-500 uppercase tracking-[1px] hover:text-ink-900 transition-colors duration-300"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

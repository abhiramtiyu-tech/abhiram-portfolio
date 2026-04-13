"use client";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0e0e10] px-10 py-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-display text-sm font-semibold text-white/80 flex items-center">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 mr-2 animate-breathe" />
          Open to opportunities
        </div>

        <div className="flex gap-6">
          {[
            { label: "GitHub", href: "https://github.com/abhiramtiyu" },
            { label: "LinkedIn", href: "https://linkedin.com/in/abhiramtiyu" },
            { label: "Email", href: "mailto:abhiram@example.com" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] text-white/30 tracking-[0.5px] hover:text-white/70 transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        <span className="font-mono text-[10px] text-white/15 tracking-[0.5px]">
          Bengaluru, India
        </span>
      </div>
    </footer>
  );
}

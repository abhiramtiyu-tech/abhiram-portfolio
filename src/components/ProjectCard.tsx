"use client";

import { motion } from "framer-motion";

type Accent = "warm" | "ocean" | "violet" | "mint";

const accentMap: Record<Accent, { text: string; border: string; bg: string; after: string }> = {
  warm: {
    text: "text-warm",
    border: "border-warm/20",
    bg: "bg-warm/[0.06]",
    after: "after:bg-warm",
  },
  ocean: {
    text: "text-ocean",
    border: "border-ocean/20",
    bg: "bg-ocean/[0.06]",
    after: "after:bg-ocean",
  },
  violet: {
    text: "text-violet",
    border: "border-violet/20",
    bg: "bg-violet/[0.06]",
    after: "after:bg-violet",
  },
  mint: {
    text: "text-mint",
    border: "border-mint/20",
    bg: "bg-mint/[0.06]",
    after: "after:bg-mint",
  },
};

interface ProjectCardProps {
  client: string;
  num: string;
  title: string;
  desc: string;
  tags: string[];
  accent: Accent;
  metrics?: { label: string; value: string }[];
  index: number;
}

export default function ProjectCard({
  client,
  num,
  title,
  desc,
  tags,
  accent,
  metrics = [],
  index,
}: ProjectCardProps) {
  const a = accentMap[accent];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`project-card relative border border-white/[0.06] rounded-[10px] p-7 cursor-pointer
        bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.04]
        hover:-translate-y-0.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
        overflow-hidden ${a.after}`}
    >
      <div className={`font-mono text-[10px] uppercase tracking-[1.5px] mb-1.5 opacity-50 ${a.text}`}>
        {client}
      </div>
      <div className="font-mono text-[11px] text-white/15 mb-2.5">
        {num}
      </div>
      <h3 className="font-display text-xl font-semibold text-[#f0ede6] tracking-[-0.5px] mb-2">
        {title}
      </h3>
      <p className="font-serif text-[13px] font-light text-white/40 leading-[1.7] mb-4">
        {desc}
      </p>

      {metrics.length > 0 && (
        <div className="flex gap-4 mb-3.5">
          {metrics.map((m) => (
            <div key={m.label} className="font-mono text-[10px]">
              <span className="text-white/25">{m.label} </span>
              <span className={`font-medium ${a.text}`}>{m.value}</span>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className={`font-mono text-[9px] px-2.5 py-1 rounded ${a.text} ${a.border} ${a.bg} tracking-[0.5px]`}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

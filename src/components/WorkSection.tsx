"use client";

import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projects, sideProject } from "@/data/content";

export default function WorkSection() {
  return (
    <section id="work" className="bg-[#0e0e10] px-10 py-14">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="flex justify-between items-baseline mb-9">
          <h2 className="font-display text-[13px] font-semibold text-white/35 uppercase tracking-[3px]">
            Client work
          </h2>
          <span className="font-mono text-[11px] text-white/20">
            Publicis Sapient
          </span>
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.num}
              {...project}
              accent={project.accent as "warm" | "ocean" | "violet" | "mint"}
              index={i}
            />
          ))}
        </div>

        {/* Side project */}
        <div className="flex justify-between items-baseline mt-8 mb-4">
          <h2 className="font-display text-[13px] font-semibold text-white/35 uppercase tracking-[3px]">
            Personal project
          </h2>
          <span className="font-mono text-[11px] text-white/20">
            Open source
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border border-white/[0.06] rounded-[10px] p-7 bg-white/[0.02] grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div>
            <span className="inline-block font-mono text-[9px] px-2.5 py-1 rounded-full bg-gold/10 text-gold border border-gold/20 mb-2.5">
              Side project
            </span>
            <h3 className="font-display text-lg font-semibold text-[#f0ede6] tracking-[-0.5px] mb-2">
              {sideProject.title}
            </h3>
            <p className="font-serif text-[13px] font-light text-white/40 leading-[1.7] mb-3.5">
              {sideProject.desc}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {sideProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[9px] px-2.5 py-1 rounded text-gold border border-gold/20 bg-gold/[0.06] tracking-[0.5px]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center gap-3">
            {sideProject.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex justify-between items-baseline pb-2 border-b border-white/[0.06]"
              >
                <span className="font-mono text-[10px] text-white/30 uppercase tracking-[1px]">
                  {stat.label}
                </span>
                <span className="font-display text-base font-semibold text-gold">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/content";

export default function AboutSection() {
  return (
    <section id="about" className="bg-cream-100 px-10 py-14">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left - Quote & text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <blockquote className="font-serif text-2xl font-light italic text-ink-800 leading-[1.5] mb-6">
            Photography taught me patience and composition. Sketching taught me
            to see the bones beneath the surface. Engineering taught me to build
            what I see.
          </blockquote>

          <p className="font-serif text-sm font-light text-ink-600/70 leading-[1.8] mb-4">
            I think in component trees, debug in fiber nodes, and optimize in
            milliseconds. I&apos;ve spent 11 years building frontend systems for
            enterprise clients — from fintech banking portals to luxury
            ecommerce platforms.
          </p>

          <p className="font-serif text-sm font-light text-ink-600/70 leading-[1.8]">
            When I&apos;m not writing code, I&apos;m chasing butterflies with a
            macro lens or studying faces with a graphite pencil. These
            aren&apos;t separate from my engineering — they&apos;re what make it
            better.
          </p>
        </motion.div>

        {/* Right - Experience */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col gap-4"
        >
          {experience.map((exp, i) => (
            <div
              key={i}
              className={`flex gap-4 items-start pb-4 ${
                i < experience.length - 1
                  ? "border-b border-black/[0.06]"
                  : ""
              }`}
            >
              <span className="font-mono text-[11px] text-cream-400 w-20 flex-shrink-0 tracking-[0.5px]">
                {exp.year}
              </span>
              <div>
                <div className="font-display text-sm font-semibold text-ink-800 mb-0.5">
                  {exp.role}
                </div>
                <div className="font-mono text-[11px] text-cream-500">
                  {exp.company}
                </div>
                {exp.clients && (
                  <div className="font-mono text-[10px] text-cream-400 mt-1">
                    {exp.clients}
                  </div>
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

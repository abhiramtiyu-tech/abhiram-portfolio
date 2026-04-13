"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { butterflyPhotos, portraitSketches } from "@/data/content";

type GalleryTab = "butterflies" | "portraits" | "all";

interface GalleryItem {
  type: string;
  label: string;
  wide: boolean;
  bg: string;
}

function GalleryCell({ item, index }: { item: GalleryItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`rounded-lg overflow-hidden cursor-pointer relative group
        transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
        hover:scale-[1.02] ${item.wide ? "col-span-2" : ""} ${item.bg}`}
    >
      <div className="w-full h-full flex items-end p-3.5 min-h-[150px]">
        <div>
          <div className="font-mono text-[8px] text-cream-400 uppercase tracking-[1.5px] mb-0.5">
            {item.type}
          </div>
          <div className="font-mono text-[10px] text-warm-dark tracking-[0.5px]">
            {item.label}
          </div>
        </div>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-ink-900/55 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
        <span className="font-serif text-sm italic text-cream-50">
          {item.wide ? "View series" : "View"}
        </span>
      </div>
    </motion.div>
  );
}

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState<GalleryTab>("butterflies");

  const tabs: { key: GalleryTab; label: string }[] = [
    { key: "butterflies", label: "Butterflies" },
    { key: "portraits", label: "Portrait sketches" },
    { key: "all", label: "All work" },
  ];

  const getItems = (): GalleryItem[] => {
    if (activeTab === "butterflies") return butterflyPhotos;
    if (activeTab === "portraits") return portraitSketches;
    // Mix for "all"
    return [
      butterflyPhotos[0],
      portraitSketches[0],
      butterflyPhotos[2],
      portraitSketches[2],
      butterflyPhotos[4],
      portraitSketches[3],
    ];
  };

  return (
    <section id="gallery" className="bg-cream-50 px-10 py-14">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-baseline mb-4">
          <h2 className="font-display text-[13px] font-semibold text-cream-500 uppercase tracking-[3px]">
            Gallery
          </h2>
          <span className="font-mono text-[11px] text-cream-400">
            Beyond code
          </span>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`font-mono text-[10px] px-4 py-1.5 rounded-full border transition-all duration-300 tracking-[0.5px]
                ${
                  activeTab === tab.key
                    ? "bg-ink-900 text-cream-50 border-ink-900"
                    : "bg-transparent text-cream-500 border-cream-300 hover:border-cream-500"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-4 grid-rows-[150px_150px] gap-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className="contents"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {getItems().map((item, i) => (
                <GalleryCell key={`${activeTab}-${i}`} item={item} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

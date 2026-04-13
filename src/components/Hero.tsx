"use client";

import Navbar from "./Navbar";

export default function Hero() {
  return (
    <section className="bg-cream-50 px-10 pt-12 pb-14 relative overflow-hidden">
      <div className="grain-overlay" />
      <div className="max-w-6xl mx-auto">
        <Navbar />

        <div className="relative z-10 flex justify-between items-center">
          <div className="max-w-[620px]">
            <p className="font-mono text-[11px] text-cream-400 uppercase tracking-[2px] mb-5 opacity-0 animate-[fadeUp_0.8s_ease_0.4s_forwards]">
              Senior frontend architect
            </p>

            <h1 className="font-display text-[56px] font-[800] text-ink-900 leading-[1.05] tracking-[-2px] mb-5 opacity-0 animate-[fadeUp_0.8s_ease_0.5s_forwards]">
              Abhiram
              <br />
              Tiyu
            </h1>

            <p className="font-serif text-lg font-light text-ink-600 leading-[1.7] max-w-[500px] opacity-0 animate-[fadeUp_0.8s_ease_0.7s_forwards]">
              I build interfaces that people remember. 11 years of engineering
              large-scale web applications, with an eye shaped by{" "}
              <em className="italic text-warm-dark">butterfly photography</em>{" "}
              and{" "}
              <em className="italic text-warm-dark">portrait sketching</em>.
            </p>

            <div className="flex gap-10 mt-9 opacity-0 animate-[fadeUp_0.8s_ease_0.9s_forwards]">
              {[
                { num: "11+", label: "Years experience" },
                { num: "2M+", label: "Users served" },
                { num: "4", label: "Fortune 500 clients" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-[32px] font-bold text-ink-900 leading-none">
                    {stat.num}
                  </div>
                  <div className="font-mono text-[10px] text-cream-500 uppercase tracking-[1px] mt-1.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Photo placeholder - replace with your actual photo */}
          <div className="w-[220px] h-[280px] rounded-lg overflow-hidden opacity-0 animate-[fadeUp_1s_ease_0.6s_forwards] flex-shrink-0 hidden lg:block">
            <div className="w-full h-full bg-gradient-to-br from-cream-200 to-cream-300 flex items-center justify-center">
              <span className="font-serif text-sm italic text-cream-500">
                your photo here
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

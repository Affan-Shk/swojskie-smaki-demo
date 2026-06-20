"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/data";
import Reveal from "./Reveal";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    const t = setInterval(next, 7000);
    return () => clearInterval(t);
  }, [next]);

  const current = TESTIMONIALS[index];

  return (
    <section className="relative bg-paper text-ink py-28 md:py-40">
      <div className="mx-auto max-w-[1100px] px-6 md:px-12 text-center">
        <Reveal>
          <span className="eyebrow text-gold-dim">In Their Words</span>
        </Reveal>

        <div className="relative min-h-[280px] flex items-center justify-center mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-display italic text-3xl md:text-5xl leading-[1.25] text-ink/90">
                "{current.text}"
              </p>
              <div className="mt-10 flex items-center justify-center gap-3">
                <span className="eyebrow text-ink/80">{current.name}</span>
                <span className="w-1 h-1 rounded-full bg-gold" />
                <span className="eyebrow text-ink/45">{current.context}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-3 mt-14">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setIndex(i)}
              aria-label={`View review ${i + 1}`}
              className={`h-px transition-all duration-500 ${
                i === index ? "w-10 bg-gold" : "w-5 bg-ink/20 hover:bg-ink/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { RESTAURANT } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink">
      {/* Cinematic background image */}
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <img
          src="https://images.unsplash.com/photo-1432139509613-5c4255815697?q=80&w=2400&auto=format&fit=crop"
          alt="Kotlet Schabowy, plated"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-ink/30" />
      </motion.div>

      {/* Top hairline + eyebrow */}
      <div className="relative h-full flex flex-col justify-between mx-auto max-w-[1600px] px-6 md:px-12 pt-32 pb-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="flex items-center gap-4"
        >
          <span className="eyebrow text-gold">{RESTAURANT.established}</span>
          <span className="hairline-solid flex-1 max-w-24" />
          <span className="eyebrow text-paper/60">Wrocław, Poland</span>
        </motion.div>

        {/* Main title block, editorial-left aligned */}
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow text-gold mb-6"
          >
            {RESTAURANT.tagline}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[15vw] sm:text-7xl md:text-8xl lg:text-9xl leading-[0.92] text-paper text-shadow-soft"
          >
            Swojskie
            <br />
            <span className="italic text-gold-soft">Smaki</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.9 }}
            className="mt-8 max-w-md text-paper/75 text-base md:text-lg font-light leading-relaxed"
          >
            {RESTAURANT.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <a
              href="#reservation"
              className="group relative overflow-hidden eyebrow bg-gold text-ink px-9 py-4 inline-flex items-center"
            >
              <span className="relative z-10">Reserve a Table</span>
            </a>
            <a
              href="#menu"
              className="eyebrow text-paper border-b border-paper/40 hover:border-gold hover:text-gold transition-colors duration-300 pb-1"
            >
              View the Menu
            </a>
          </motion.div>
        </div>

        {/* Bottom row: rating + scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="flex items-end justify-between"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-display italic text-2xl text-gold">{RESTAURANT.rating}</span>
            <span className="eyebrow text-paper/55">{RESTAURANT.reviewCount}+ Guest Reviews</span>
          </div>

          <div className="hidden sm:flex flex-col items-center gap-3">
            <span className="eyebrow text-paper/45">Scroll</span>
            <motion.span
              animate={{ scaleY: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-px h-12 bg-gold/60 origin-top"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { GALLERY_IMAGES } from "@/lib/data";
import Reveal from "./Reveal";
import GoldLine from "./GoldLine";

export default function Gallery() {
  return (
    <section id="gallery" className="relative bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Reveal className="mb-16 md:mb-20 flex items-end justify-between flex-wrap gap-6">
          <div>
            <span className="eyebrow text-gold">Gallery</span>
            <h2 className="font-display text-4xl md:text-6xl text-paper mt-6 leading-[1.05]">
              An Evening, in Frames
            </h2>
          </div>
          <GoldLine className="w-32 hidden md:block" />
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 md:gap-4">
          {GALLERY_IMAGES.map((img, i) => {
            const large = i === 0 || i === 3;
            return (
              <Reveal
                key={img.src}
                delay={(i % 3) * 0.1}
                className={large ? "col-span-2 md:col-span-4" : "col-span-1 md:col-span-2"}
              >
                <motion.div
                  className="relative overflow-hidden group cursor-default"
                  style={{ aspectRatio: large ? "16/10" : "4/5" }}
                >
                  <img
                    src={img.src}
                    alt={img.caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <p className="absolute bottom-4 left-4 right-4 eyebrow text-paper/0 group-hover:text-paper/90 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                    {img.caption}
                  </p>
                  <div className="absolute inset-0 ring-1 ring-inset ring-gold/0 group-hover:ring-gold/25 transition-all duration-500" />
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

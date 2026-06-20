"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, RESTAURANT } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass py-4" : "py-7 bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-[1600px] px-6 md:px-12 flex items-center justify-between">
        <a href="#top" className="flex flex-col leading-none group">
          <span className="font-display text-xl md:text-2xl tracking-wide text-paper">
            Swojskie Smaki
          </span>
          <span className="eyebrow text-gold/70 mt-1 hidden sm:block">
            {RESTAURANT.established}
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="eyebrow text-paper/65 hover:text-gold transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-6">
          <a href={RESTAURANT.phoneHref} className="eyebrow text-paper/65 hover:text-gold transition-colors">
            {RESTAURANT.phone}
          </a>
          <a
            href="#reservation"
            className="eyebrow border border-gold/50 text-gold px-6 py-3 hover:bg-gold hover:text-ink transition-all duration-300"
          >
            Reserve
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden flex flex-col gap-1.5 w-7"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <motion.span
            animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="h-px w-full bg-paper origin-center"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="h-px w-full bg-paper"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="h-px w-full bg-paper origin-center"
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-ink/98 backdrop-blur-xl border border-gold/10 mt-4 mx-6"
          >
            <div className="flex flex-col px-8 py-8 gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="py-3.5 font-display text-2xl text-paper border-b border-hairline last:border-0"
                >
                  {link.label}
                </motion.a>
              ))}
              <a href={RESTAURANT.phoneHref} className="eyebrow text-paper/60 py-4">
                {RESTAURANT.phone}
              </a>
              <a
                href="#reservation"
                onClick={() => setOpen(false)}
                className="mt-2 text-center eyebrow border border-gold text-gold px-6 py-4"
              >
                Reserve a Table
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

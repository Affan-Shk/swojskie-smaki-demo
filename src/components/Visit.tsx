"use client";

import { RESTAURANT } from "@/lib/data";
import Reveal from "./Reveal";
import GoldLine from "./GoldLine";

export default function Visit() {
  return (
    <section id="visit" className="relative bg-ink">
      <div className="grid lg:grid-cols-2">
        <div className="relative h-[420px] lg:h-auto lg:min-h-[640px]">
          <iframe
            title="Swojskie Smaki location"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              RESTAURANT.mapsEmbedQuery
            )}&output=embed`}
            className="w-full h-full grayscale contrast-125 opacity-80"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-gold/10" />
        </div>

        <div className="flex items-center bg-ink-soft py-20 px-6 md:px-16 lg:px-20">
          <div className="max-w-md">
            <Reveal>
              <span className="eyebrow text-gold">Visit</span>
              <h2 className="font-display text-4xl md:text-5xl text-paper mt-6 mb-10 leading-[1.05]">
                Find Our Table
              </h2>
              <GoldLine className="w-20 mb-10" />
            </Reveal>

            <div className="flex flex-col gap-8">
              <Reveal delay={0.1}>
                <p className="eyebrow text-paper/40 mb-2">Address</p>
                <p className="font-display text-xl text-paper">
                  {RESTAURANT.address.line1}
                  <br />
                  {RESTAURANT.address.line2}
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <p className="eyebrow text-paper/40 mb-2">Reservations</p>
                <a
                  href={RESTAURANT.phoneHref}
                  className="font-display text-xl text-paper hover:text-gold transition-colors"
                >
                  {RESTAURANT.phone}
                </a>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="eyebrow text-paper/40 mb-2">Hours</p>
                <p className="font-display text-xl text-paper">{RESTAURANT.hours}</p>
              </Reveal>
            </div>

            <Reveal delay={0.3}>
              <a
                href={RESTAURANT.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-12 eyebrow border border-gold/50 text-gold px-9 py-4 hover:bg-gold hover:text-ink transition-all duration-300"
              >
                Get Directions
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

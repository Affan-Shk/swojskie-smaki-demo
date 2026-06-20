"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import GoldLine from "./GoldLine";

const inputClass =
  "w-full bg-transparent border-b border-paper/25 pb-3 text-paper placeholder:text-paper/35 focus:border-gold outline-none transition-colors duration-300 font-light";

export default function Reservation() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 900);
  }

  return (
    <section id="reservation" className="relative py-28 md:py-40 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2200&auto=format&fit=crop"
          alt="The dining room at dusk"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/80" />
      </div>

      <div className="relative mx-auto max-w-[640px] px-6 md:px-12">
        <Reveal className="text-center mb-14">
          <span className="eyebrow text-gold">Reservations</span>
          <h2 className="font-display text-4xl md:text-5xl text-paper mt-6 mb-8 leading-[1.05]">
            Reserve Your Table
          </h2>
          <GoldLine className="w-20 mx-auto" align="center" />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass p-8 md:p-14">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-10"
              >
                <span className="folio text-5xl block mb-6">✓</span>
                <h3 className="font-display text-2xl text-paper mb-3">Request Received</h3>
                <p className="text-paper/60 font-light">
                  We will confirm your reservation by phone or email shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 eyebrow text-gold border-b border-gold/40 hover:border-gold pb-1"
                >
                  Make Another Reservation
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
                <div className="sm:col-span-2">
                  <input required type="text" placeholder="Full Name" className={inputClass} />
                </div>
                <input required type="email" placeholder="Email Address" className={inputClass} />
                <input required type="tel" placeholder="Phone Number" className={inputClass} />
                <div>
                  <label className="eyebrow text-paper/40 block mb-2">Date</label>
                  <input required type="date" className={inputClass} />
                </div>
                <div>
                  <label className="eyebrow text-paper/40 block mb-2">Time</label>
                  <input required type="time" className={inputClass} />
                </div>
                <div className="sm:col-span-2">
                  <label className="eyebrow text-paper/40 block mb-2">Guests</label>
                  <select required defaultValue="" className={`${inputClass} appearance-none`}>
                    <option value="" disabled className="bg-ink">
                      Select party size
                    </option>
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n} className="bg-ink">
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                    <option value="10+" className="bg-ink">
                      10+ Guests
                    </option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="sm:col-span-2 mt-4 eyebrow bg-gold text-ink py-4 hover:bg-gold-soft transition-colors duration-300 disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Confirm Reservation"}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { PHILOSOPHY_POINTS } from "@/lib/data";
import Reveal from "./Reveal";
import GoldLine from "./GoldLine";

export default function Philosophy() {
  return (
    <section id="philosophy" className="relative bg-ink py-28 md:py-40 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Editorial image, off-grid */}
          <Reveal className="lg:col-span-5 lg:col-start-1" y={40}>
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1400&auto=format&fit=crop"
                alt="The dining room at Swojskie Smaki"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-gold/15" />
            </div>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7 flex flex-col justify-center">
            <Reveal>
              <span className="eyebrow text-gold">Our Philosophy</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-paper mt-6 mb-10">
                The family table,
                <br />
                <span className="italic text-gold-soft">held to a higher standard.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.15}>
              <GoldLine className="w-20 mb-10" />
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-paper/70 text-lg leading-relaxed font-light mb-14 max-w-lg">
                Swojskie Smaki began as a single recipe book, passed between three generations.
                Today it is a dining room — one that treats Polish cooking not as something to
                modernise, but something worth doing properly.
              </p>
            </Reveal>

            <div className="flex flex-col gap-0">
              {PHILOSOPHY_POINTS.map((point, i) => (
                <Reveal key={point.title} delay={0.1 * i}>
                  <div className="grid grid-cols-[auto_1fr] gap-6 py-7 border-t border-hairline last:border-b">
                    <span className="folio text-3xl">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-display text-xl text-paper mb-2">{point.title}</h3>
                      <p className="text-paper/60 font-light leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

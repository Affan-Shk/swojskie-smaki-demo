import { SIGNATURE_DISHES } from "@/lib/data";
import Reveal from "./Reveal";
import GoldLine from "./GoldLine";

export default function SignatureDishes() {
  return (
    <section className="relative bg-ink">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 pt-28 md:pt-40 pb-16">
        <Reveal className="max-w-2xl">
          <span className="eyebrow text-gold">Signature Dishes</span>
          <h2 className="font-display text-4xl md:text-6xl text-paper mt-6 leading-[1.05]">
            Four plates worth
            <br />
            <span className="italic text-gold-soft">crossing the city for.</span>
          </h2>
          <GoldLine className="w-20 mt-10" />
        </Reveal>
      </div>

      <div className="flex flex-col">
        {SIGNATURE_DISHES.map((dish, i) => {
          const reversed = i % 2 === 1;
          return (
            <div key={dish.id} className="border-t border-hairline">
              <div className="mx-auto max-w-[1600px] px-6 md:px-12">
                <div
                  className={`grid lg:grid-cols-12 gap-10 lg:gap-16 py-16 md:py-24 items-center ${
                    reversed ? "" : ""
                  }`}
                >
                  <Reveal
                    className={`lg:col-span-7 ${reversed ? "lg:order-2 lg:col-start-6" : "lg:col-start-1"}`}
                    y={40}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden group">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 ring-1 ring-inset ring-gold/15" />
                    </div>
                  </Reveal>

                  <div
                    className={`lg:col-span-4 ${
                      reversed ? "lg:order-1 lg:col-start-1" : "lg:col-start-9"
                    }`}
                  >
                    <Reveal delay={0.1}>
                      <span className="folio text-2xl block mb-4">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-3xl md:text-4xl text-paper mb-5 leading-tight">
                        {dish.name}
                      </h3>
                      <p className="text-paper/60 font-light leading-relaxed mb-7">
                        {dish.description}
                      </p>
                      <span className="eyebrow text-gold">{dish.price}</span>
                    </Reveal>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

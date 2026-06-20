import { MENU } from "@/lib/data";
import Reveal from "./Reveal";
import GoldLine from "./GoldLine";

export default function MenuSection() {
  return (
    <section id="menu" className="relative bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-[1000px] px-6 md:px-12">
        <Reveal className="text-center mb-20 md:mb-28">
          <span className="eyebrow text-gold">The Menu</span>
          <h2 className="font-display text-4xl md:text-6xl text-paper mt-6 leading-[1.05]">
            A Table, Set Properly
          </h2>
          <GoldLine className="w-20 mx-auto mt-10" align="center" />
        </Reveal>

        <div className="flex flex-col gap-20 md:gap-24">
          {MENU.map((category, ci) => (
            <Reveal key={category.id} delay={0.05 * ci}>
              <div className="flex items-baseline justify-between gap-6 mb-10">
                <h3 className="font-display italic text-2xl md:text-3xl text-gold-soft">
                  {category.title}
                </h3>
                {category.note && (
                  <span className="eyebrow text-paper/35 whitespace-nowrap">{category.note}</span>
                )}
              </div>

              <div className="flex flex-col">
                {category.items.map((item, ii) => (
                  <div
                    key={item.name}
                    className="grid grid-cols-[1fr_auto] gap-6 py-5 border-t border-hairline last:border-b items-baseline"
                  >
                    <div>
                      <p className="font-display text-lg md:text-xl text-paper">{item.name}</p>
                      {item.description && (
                        <p className="text-paper/45 text-sm font-light mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <span className="font-display italic text-gold text-lg whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="text-center mt-20">
          <p className="text-paper/40 text-sm font-light italic">
            A discretionary service charge of 10% is added to all tables.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

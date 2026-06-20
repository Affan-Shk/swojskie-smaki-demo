import { RESTAURANT, NAV_LINKS } from "@/lib/data";

function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-hairline pt-20 pb-10">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-5">
            <p className="font-display text-3xl text-paper mb-4">Swojskie Smaki</p>
            <p className="text-paper/50 font-light leading-relaxed max-w-xs">
              Polish heritage, refined. A modern dining room built around the family table, in
              the heart of Wrocław.
            </p>
            <a
              href={RESTAURANT.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-10 h-10 border border-paper/15 text-paper/60 hover:border-gold hover:text-gold transition-colors mt-8"
              aria-label="Visit our Facebook page"
            >
              <FacebookIcon size={16} />
            </a>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="eyebrow text-paper/40 mb-6">Navigate</p>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-display text-lg text-paper/75 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-paper/40 mb-6">Contact</p>
            <div className="flex flex-col gap-3 font-light text-paper/75">
              <p>
                {RESTAURANT.address.line1}
                <br />
                {RESTAURANT.address.line2}
              </p>
              <a href={RESTAURANT.phoneHref} className="hover:text-gold transition-colors">
                {RESTAURANT.phone}
              </a>
              <p className="text-paper/50">{RESTAURANT.hours}</p>
            </div>
          </div>
        </div>

        <div className="hairline-solid mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-paper/35 text-sm font-light">
            © {new Date().getFullYear()} Swojskie Smaki. All rights reserved.
          </p>
          <p className="eyebrow text-paper/30">Wrocław, Poland</p>
        </div>
      </div>
    </footer>
  );
}

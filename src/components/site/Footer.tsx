import { Instagram, Facebook, Mail } from "lucide-react";
import logo from "@/assets/logo.png.asset.json";

export function Footer() {
  return (
    <footer className="border-t border-border bg-blush">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={logo.url}
              alt="Lee's Whim"
              width={44}
              height={44}
              loading="lazy"
              className="h-11 w-11 rounded-full object-cover ring-1 ring-rose/40"
            />
            <span className="font-display text-xl text-ink">Lee&apos;s Whim</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Handpicked jewelry of exceptional quality &amp; top brands. Unique pieces curated to
            make you shine.
          </p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Facebook, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid h-9 w-9 place-items-center rounded-full border border-rose/30 text-rose-deep transition-colors hover:bg-rose hover:text-primary-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {[
          { t: "Shop", l: ["New In", "Earrings", "Necklaces", "Bangles", "Anklets"] },
          { t: "Support", l: ["Shipping", "Returns", "Size Guide", "Jewelry Care", "Contact"] },
          { t: "House", l: ["Our Story", "Reviews", "Gift Cards", "Journal"] },
        ].map((col) => (
          <div key={col.t}>
            <h3 className="text-[0.65rem] tracking-[0.28em] text-ink uppercase">{col.t}</h3>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {col.l.map((li) => (
                <li key={li}>
                  <a href="#" className="transition-colors hover:text-rose-deep">
                    {li}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-[0.7rem] tracking-wider text-muted-foreground sm:flex-row lg:px-8">
          <span>© {new Date().getFullYear()} Lee&apos;s Whim. All rights reserved.</span>
          <span>1,936 posts · 1,711 followers · Stand out with Lee&apos;s Whim</span>
        </div>
      </div>
    </footer>
  );
}

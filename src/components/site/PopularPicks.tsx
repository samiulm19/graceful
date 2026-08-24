import { ArrowRight, Eye, Heart, ShoppingCart } from "lucide-react";
import p1 from "@/assets/p1.jpg.asset.json";
import p2 from "@/assets/p2.jpg.asset.json";
import p3 from "@/assets/p3.jpg.asset.json";
import p4 from "@/assets/p4.jpg.asset.json";
import p5 from "@/assets/p5.jpg.asset.json";
import p6 from "@/assets/p6.jpg.asset.json";

const picks = [
  { brand: "Milan Shijia", name: "Petal Drop Hoop Earrings 18K Plated", price: "৳ 1,890", img: p1.url },
  { brand: "Lod Lod", name: "Butterfly Crystal Pendant Necklace", price: "৳ 1,450", img: p2.url },
  { brand: "Lee's Whim", name: "Pavé Gold Cuff Bangle — Adjustable", price: "৳ 2,350", img: p3.url },
  { brand: "Rosebud", name: "Crystal Necklace & Earring Gift Set", price: "৳ 1,690", img: p4.url },
  { brand: "Lee's Whim", name: "Lilac Bloom Enamel Studs 12mm", price: "৳ 1,180", img: p5.url },
  { brand: "Fashion Jewelry", name: "Halo Zircon Stud Earrings Silver", price: "৳ 1,290", img: p6.url },
];

export function PopularPicks() {
  return (
    <section id="popular" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 sm:flex sm:flex-wrap sm:justify-between">
        <div className="min-w-0">
          <p className="eyebrow">Ready to Ship</p>
          <h2 className="mt-3 font-display text-4xl text-ink rule-under">Popular Picks</h2>
        </div>
        <a
          href="#collections"
          className="inline-flex shrink-0 items-center gap-2 text-[0.65rem] tracking-[0.22em] text-rose-deep uppercase"
        >
          View all <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-3">
        {picks.map((p) => (
          <article
            key={p.name}
            className="group flex flex-col overflow-hidden rounded-sm border border-border bg-background transition-shadow hover:shadow-[0_24px_50px_-32px_var(--rose)]"
          >
            <div className="relative overflow-hidden bg-blush">
              <span className="absolute top-3 left-3 z-10 rounded-full border border-rose/30 bg-background/90 px-3 py-1 text-[0.55rem] tracking-[0.18em] text-rose-deep uppercase">
                In stock
              </span>
              <img
                src={p.img}
                alt={p.name}
                width={900}
                height={900}
                loading="lazy"
                className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col p-5">
              <p className="text-[0.6rem] tracking-[0.2em] text-rose uppercase">{p.brand}</p>
              <h3 className="mt-2 text-sm leading-snug text-ink">{p.name}</h3>
              <p className="mt-3 font-display text-xl text-rose-deep">{p.price}</p>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
                <button type="button" className="btn-rose px-4 py-2 text-[0.6rem]">
                  Order Now
                </button>
                <div className="flex shrink-0 items-center gap-1">
                  {[Eye, Heart, ShoppingCart].map((Icon, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={["Quick view", "Add to wishlist", "Add to cart"][i]}
                      className="grid h-8 w-8 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-rose/40 hover:text-rose"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 rounded-sm border border-border bg-blush p-6 sm:flex sm:justify-between sm:p-8">
        <div className="min-w-0">
          <p className="font-display text-2xl text-ink">6 pieces ready in your cart</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Free nationwide delivery on orders over ৳ 3,000 · Cash on delivery available
          </p>
        </div>
        <button type="button" className="btn-rose shrink-0 justify-center">
          Proceed to Checkout <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}

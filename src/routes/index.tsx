import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Heart, ShoppingBag, Star, Gem, ShieldCheck, Gift, Truck, RefreshCw } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PopularPicks } from "@/components/site/PopularPicks";
import { Reveal } from "@/components/site/Reveal";

import heroBg from "@/assets/hero-bg.jpg";
import atelierImg from "@/assets/atelier.jpg";
import p1 from "@/assets/p1.jpg.asset.json";
import p2 from "@/assets/p2.jpg.asset.json";
import p3 from "@/assets/p3.jpg.asset.json";
import p4 from "@/assets/p4.jpg.asset.json";
import p5 from "@/assets/p5.jpg.asset.json";
import p6 from "@/assets/p6.jpg.asset.json";
import c1 from "@/assets/c1.jpg.asset.json";
import c2 from "@/assets/c2.jpg.asset.json";
import c3 from "@/assets/c3.jpg.asset.json";
import c4 from "@/assets/c4.jpg.asset.json";
import c5 from "@/assets/c5.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lee's Whim | Handpicked Fine Jewelry & Top Brands" },
      {
        name: "description",
        content:
          "Lee's Whim curates handpicked jewelry of exceptional quality from top brands — earrings, necklaces, bangles and anklets made to help you shine.",
      },
      { property: "og:title", content: "Lee's Whim | Handpicked Fine Jewelry" },
      {
        property: "og:description",
        content:
          "Unique, exceptional-quality pieces curated to make you shine. Explore earrings, necklaces, bangles and anklets from Lee's Whim.",
      },
    ],
  }),
  component: Home,
});

const categories = [
  { name: "Earrings", img: c1.url },
  { name: "Necklaces", img: c2.url },
  { name: "Studs", img: c3.url },
  { name: "Bangles", img: c4.url },
  { name: "Anklets", img: c5.url },
];

const products = [
  { name: "Milan Shijia Petal Hoops", price: "৳ 1,890", rating: 5, reviews: 128, img: p1.url, tag: "Bestseller" },
  { name: "Lod Lod Butterfly Pendant", price: "৳ 1,450", rating: 5, reviews: 96, img: p2.url },
  { name: "Pavé Gold Cuff Bangle", price: "৳ 2,350", rating: 4, reviews: 74, img: p3.url },
  { name: "Rosebud Crystal Set", price: "৳ 1,690", rating: 5, reviews: 103, img: p4.url, tag: "New" },
  { name: "Lilac Bloom Studs", price: "৳ 1,180", rating: 4, reviews: 58, img: p5.url },
  { name: "Fashion Jewelry Halo Studs", price: "৳ 1,290", rating: 5, reviews: 81, img: p6.url },
];

const promises = [
  { icon: Gem, t: "Exceptional Quality", d: "Every piece inspected before it ships." },
  { icon: ShieldCheck, t: "Secure Payment", d: "Your transactions stay encrypted." },
  { icon: Gift, t: "Signature Packaging", d: "Gift-ready boxes with every order." },
  { icon: Truck, t: "Nationwide Delivery", d: "Insured shipping on all orders." },
  { icon: RefreshCw, t: "Easy Returns", d: "Hassle-free within 7 days." },
];

const reviews = [
  {
    q: "The earrings are even prettier in person. Packaging felt like a gift to myself.",
    a: "Nusrat J.",
  },
  {
    q: "Ordered a pendant for my sister's birthday — she hasn't taken it off since.",
    a: "Rafiul H.",
  },
  {
    q: "Quality, service, delivery — everything was perfect. Lee's Whim is my go-to now.",
    a: "Samira K.",
  },
];

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-[2px]">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3 w-3 ${i < n ? "fill-rose text-rose" : "text-border"}`}
        />
      ))}
    </span>
  );
}

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero */}
        <section className="relative isolate flex min-h-[86vh] items-center overflow-hidden bg-blush">
          <img
            src={heroBg}
            alt="Model wearing rose-gold crystal drop earrings, layered necklaces and a pavé bangle"
            width={1920}
            height={1088}
            fetchPriority="high"
            className="slow-zoom absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center]"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/95 via-background/55 to-transparent" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-blush/50 via-transparent to-transparent" />
          <div className="absolute -top-24 -left-24 -z-10 h-96 w-96 rounded-full bg-rose/15 blur-3xl" />

          <div className="mx-auto w-full max-w-7xl px-4 py-24 lg:px-8">
            <div className="max-w-xl">
              <p className="eyebrow rule-under hero-rise" style={{ animationDelay: "0.05s" }}>
                The Art of Adornment
              </p>
              <h1
                className="hero-rise mt-6 font-display text-5xl leading-[1.03] text-ink sm:text-6xl lg:text-7xl"
                style={{ animationDelay: "0.18s" }}
              >
                Timeless
                <span className="relative block text-rose italic">
                  Brilliance
                  <span className="pointer-events-none absolute inset-0 overflow-hidden">
                    <span
                      className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-background/70 to-transparent"
                      style={{ animation: "shimmer-sweep 4.5s ease-in-out 1.4s infinite" }}
                    />
                  </span>
                </span>
              </h1>
              <p
                className="hero-rise mt-6 max-w-md text-[0.95rem] leading-relaxed text-muted-foreground"
                style={{ animationDelay: "0.32s" }}
              >
                Handpicked jewelry of exceptional quality &amp; top brands. Unique pieces curated
                to make you shine — stand out with Lee&apos;s Whim.
              </p>
              <div
                className="hero-rise mt-9 flex flex-wrap gap-3"
                style={{ animationDelay: "0.44s" }}
              >
                <a href="#bestsellers" className="btn-rose hover-scale">
                  Discover Signature Pieces <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a href="#collections" className="btn-outline-rose">
                  Browse Collections
                </a>
              </div>
              <div
                className="hero-rise mt-12 flex flex-wrap items-center gap-8 border-t border-rose/20 pt-6"
                style={{ animationDelay: "0.56s" }}
              >
                {[
                  ["1,900+", "Curated pieces"],
                  ["4.9★", "Client rating"],
                  ["7 Days", "Easy returns"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <p className="font-display text-2xl text-rose-deep">{k}</p>
                    <p className="mt-1 text-[0.6rem] tracking-[0.2em] text-muted-foreground uppercase">
                      {v}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <a
            href="#collections"
            aria-label="Scroll to collections"
            className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
          >
            <span className="text-[0.55rem] tracking-[0.3em] text-muted-foreground uppercase">
              Scroll
            </span>
            <span className="relative h-10 w-[22px] overflow-hidden rounded-full border border-rose/40">
              <span
                className="absolute left-1/2 h-2 w-[3px] -translate-x-1/2 rounded-full bg-rose"
                style={{ animation: "scroll-cue 2.2s ease-in-out infinite" }}
              />
            </span>
          </a>
        </section>

        {/* Categories */}
        <section id="collections" className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((c, i) => (
              <Reveal key={c.name} delay={i * 90}>
                <a
                  href="#bestsellers"
                  className="group block rounded-sm border border-border bg-blush p-5 text-center transition-all duration-500 hover:-translate-y-1 hover:border-rose/40 hover:shadow-[0_18px_40px_-28px_var(--rose)]"
                >
                  <img
                    src={c.img}
                    alt={c.name}
                    width={600}
                    height={600}
                    loading="lazy"
                    className="mx-auto h-24 w-24 rounded-full object-cover ring-1 ring-rose/20 transition-transform duration-500 group-hover:scale-105"
                  />
                  <p className="mt-4 text-[0.65rem] tracking-[0.24em] text-ink uppercase">
                    {c.name}
                  </p>
                  <ArrowRight className="mx-auto mt-2 h-3.5 w-3.5 text-rose opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </Reveal>
            ))}
          </div>
        </section>


        {/* Editorial tiles */}
        <section className="mx-auto grid max-w-7xl gap-4 px-4 pb-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {[
            { t: "Modern Heirlooms", s: "Timeless pieces for every generation.", img: p3.url },
            { t: "Color of Elegance", s: "Gemstone treasures that speak in color.", img: p4.url },
            { t: "Everyday Essentials", s: "Refined designs for your everyday glow.", img: p6.url },
            { t: "Forever Begins Here", s: "Bridal jewelry for your forever story.", img: p1.url },
          ].map((tile, i) => (
            <Reveal key={tile.t} delay={i * 110}>
              <article className="group relative h-64 overflow-hidden rounded-sm">
                <img
                  src={tile.img}
                  alt={tile.t}
                  width={900}
                  height={1200}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-primary-foreground">
                  <h3 className="font-display text-2xl">{tile.t}</h3>
                  <p className="mt-1 text-xs leading-relaxed opacity-85">{tile.s}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-[0.6rem] tracking-[0.24em] uppercase">
                    Explore <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}

        </section>

        {/* Bestsellers */}
        <section id="bestsellers" className="bg-blush py-20">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Our Signature Selection</p>
                <h2 className="mt-3 font-display text-4xl text-ink rule-under">Loved Most</h2>
              </div>
              <a
                href="#collections"
                className="inline-flex items-center gap-2 text-[0.65rem] tracking-[0.22em] text-rose-deep uppercase"
              >
                View all bestsellers <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
              {products.map((p, i) => (
                <Reveal key={p.name} delay={i * 80}>
                  <article className="group">
                    <div className="relative overflow-hidden rounded-sm bg-background">
                      <img
                        src={p.img}
                        alt={p.name}
                        width={900}
                        height={1200}
                        loading="lazy"
                        className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {p.tag && (
                        <span className="absolute top-3 left-3 rounded-full bg-rose px-3 py-1 text-[0.55rem] tracking-[0.18em] text-primary-foreground uppercase">
                          {p.tag}
                        </span>
                      )}
                      <button className="absolute top-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-background/90 text-ink transition-colors hover:text-rose">
                        <Heart className="h-3.5 w-3.5" />
                      </button>
                      <button className="absolute right-3 bottom-3 grid h-9 w-9 translate-y-3 place-items-center rounded-full bg-rose text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <ShoppingBag className="h-4 w-4" />
                      </button>
                    </div>
                    <h3 className="mt-4 text-sm text-ink">{p.name}</h3>
                    <p className="mt-1 font-display text-lg text-rose-deep">{p.price}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <Stars n={p.rating} />
                      <span className="text-[0.65rem] text-muted-foreground">({p.reviews})</span>
                    </div>
                  </article>
                </Reveal>
              ))}

            </div>
          </div>
        </section>

        <PopularPicks />


        {/* Craft */}
        <section className="mx-auto grid max-w-7xl items-center gap-0 md:grid-cols-2">
          <Reveal className="px-4 py-16 lg:px-8">
            <p className="eyebrow">Crafted to be Cherished</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-ink">
              The Beauty Behind
              <span className="block text-rose italic">Every Detail</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              At Lee&apos;s Whim, every piece is chosen by hand. We work only with trusted brands
              and inspect each design for finish, sparkle and durability — so what arrives at your
              door is something you&apos;ll reach for again and again.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6">
              {[
                ["Handpicked", "Selected piece by piece"],
                ["Top Brands", "Trusted labels only"],
                ["Quality First", "Checked before shipping"],
              ].map(([t, d]) => (
                <div key={t}>
                  <p className="text-[0.65rem] tracking-[0.2em] text-ink uppercase">{t}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{d}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120} className="h-full">
            <img
              src={atelierImg}
              alt="Jeweller setting a crystal into a rose-gold ring"
              width={1408}
              height={912}
              loading="lazy"
              className="h-full max-h-[460px] w-full object-cover"
            />
          </Reveal>

        </section>

        {/* Promises */}
        <section className="border-y border-border bg-background">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-3 lg:grid-cols-5 lg:px-8">
            {promises.map((p, i) => (
              <Reveal key={p.t} delay={i * 80} className="text-center">
                <p.icon className="mx-auto h-6 w-6 text-rose" />
                <p className="mt-3 text-[0.68rem] tracking-[0.18em] text-ink uppercase">{p.t}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{p.d}</p>
              </Reveal>
            ))}

          </div>
        </section>

        {/* Reviews */}
        <section className="bg-blush py-20">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <p className="eyebrow">Kind Words</p>
            <h2 className="mt-3 font-display text-4xl text-ink">Treasured by Our Clients</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {reviews.map((r, i) => (
                <Reveal key={r.a} delay={i * 110}>
                  <figure className="h-full rounded-sm border border-border bg-background p-8 text-left">
                    <Stars n={5} />
                    <blockquote className="mt-4 font-display text-lg leading-relaxed text-ink italic">
                      “{r.q}”
                    </blockquote>
                    <figcaption className="mt-4 text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
                      — {r.a}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}

            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="mx-auto max-w-3xl px-4 py-20 text-center">
          <p className="eyebrow">Join the Whim List</p>
          <h2 className="mt-3 font-display text-4xl text-ink">
            First Look at Every New Arrival
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            New drops, restocks and private offers — straight to your inbox.
          </p>
          <form
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              className="w-full rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none focus:border-rose"
            />
            <button type="submit" className="btn-rose justify-center">
              Subscribe
            </button>
          </form>
        </section>
      </main>

      <Footer />
    </div>
  );
}

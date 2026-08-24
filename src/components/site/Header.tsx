import { Search, User, Heart, ShoppingBag, Menu } from "lucide-react";
import logo from "@/assets/logo.png.asset.json";

const nav = ["New In", "Earrings", "Necklaces", "Bangles", "Anklets", "About"];

export function Header() {
  return (
    <header className="sticky top-0 z-50">
      <div className="bg-ink/95 text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-4 py-2 text-[0.62rem] tracking-[0.2em] uppercase">
          <span>Free insured delivery on all orders</span>
          <span className="hidden text-rose sm:inline">•</span>
          <span className="hidden sm:inline">Handpicked, top-brand jewelry</span>
        </div>
      </div>

      <div className="border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto grid max-w-7xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 lg:px-8">
          <a href="/" className="flex min-w-0 items-center gap-3">
            <img
              src={logo.url}
              alt="Lee's Whim logo"
              width={48}
              height={48}
              className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-rose/40"
            />
            <span className="min-w-0">
              <span className="block font-display text-xl leading-none tracking-wide text-ink">
                Lee&apos;s Whim
              </span>
              <span className="mt-1 block text-[0.55rem] tracking-[0.32em] text-muted-foreground uppercase">
                Fine Jewelry
              </span>
            </span>
          </a>

          <nav className="hidden justify-center gap-8 text-[0.68rem] tracking-[0.18em] uppercase lg:flex">
            {nav.map((item) => (
              <a
                key={item}
                href="#collections"
                className="text-muted-foreground transition-colors hover:text-rose-deep"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-4 text-ink">
            <Search className="h-[18px] w-[18px] cursor-pointer transition-colors hover:text-rose" />
            <User className="hidden h-[18px] w-[18px] cursor-pointer transition-colors hover:text-rose sm:block" />
            <Heart className="hidden h-[18px] w-[18px] cursor-pointer transition-colors hover:text-rose sm:block" />
            <span className="relative cursor-pointer">
              <ShoppingBag className="h-[18px] w-[18px] transition-colors hover:text-rose" />
              <span className="absolute -top-2 -right-2 grid h-4 w-4 place-items-center rounded-full bg-rose text-[0.55rem] text-primary-foreground">
                0
              </span>
            </span>
            <button className="btn-rose ml-2 hidden xl:inline-flex">Shop Now</button>
            <Menu className="h-5 w-5 cursor-pointer lg:hidden" />
          </div>
        </div>
      </div>
    </header>
  );
}

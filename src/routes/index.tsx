import { createFileRoute } from "@tanstack/react-router";
import { Search, MapPin, ShoppingCart, User, Heart, Star, Truck, ShieldCheck, Gift, Sparkles, Zap, ArrowRight } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import flowers from "@/assets/flowers.jpg.asset.json";
import cake from "@/assets/cake.jpg.asset.json";
import personal from "@/assets/personal.jpg.asset.json";
import hamper from "@/assets/hamper.jpg.asset.json";
import electronics from "@/assets/electronics.jpg.asset.json";
import toys from "@/assets/toys.jpg.asset.json";
import decor from "@/assets/decor.jpg.asset.json";
import jewellery from "@/assets/jewellery.jpg.asset.json";
import choco from "@/assets/choco.jpg.asset.json";
import { GiftFinder } from "@/components/GiftFinder";
import { catalogById } from "@/lib/catalog";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "GiftVerse AI — Every Generation. Every Emotion." }] }),
  component: Index,
});

const I = { flowers: flowers.url, cake: cake.url, personal: personal.url, hamper: hamper.url, electronics: electronics.url, toys: toys.url, decor: decor.url, jewellery: jewellery.url, choco: choco.url };

const categories = [
  { n: "Flowers", i: I.flowers }, { n: "Cakes", i: I.cake }, { n: "Electronics", i: I.electronics }, { n: "Toys & Games", i: I.toys },
  { n: "Decorations", i: I.decor }, { n: "Personalised", i: I.personal }, { n: "Jewellery", i: I.jewellery }, { n: "Chocolates", i: I.choco },
  { n: "Hampers", i: I.hamper }, { n: "Plants", i: I.choco }, { n: "Home & Living", i: I.personal }, { n: "Kids Gifts", i: I.toys },
];

const megaCats = [
  { t: "Electronics & Gadgets", s: "Headphones, smartwatches, speakers", i: I.electronics },
  { t: "Toys & Games", s: "Teddy bears, cars, puzzles, blocks", i: I.toys },
  { t: "Party Decorations", s: "Balloons, lights, banners, room decor", i: I.decor },
  { t: "Jewellery & Accessories", s: "Necklaces, rings, watches", i: I.jewellery },
  { t: "Fashion & Lifestyle", s: "Bags, wallets, perfumes", i: I.personal },
  { t: "Gourmet & Chocolates", s: "Truffles, dry fruits, sweets", i: I.choco },
];

type P = { n: string; p: number; o: number; i: string; tag?: string };
const pick = (ids: string[]): P[] => ids.flatMap((id) => { const c = catalogById.get(id); return c ? [{ n: c.name, p: c.price, o: c.mrp, i: c.image, ...(c.tag ? { tag: c.tag } : {}) }] : []; });
const newGifts = pick(["rose-bouquet", "truffle-cake", "frame-mug", "gold-necklace", "luxury-hamper"]);
const techToys = pick(["gadget-combo", "toy-box", "decor-kit", "choco-plant", "audio-set"]);

function Section({ title, sub, action = true, children }: { title: string; sub?: string; action?: boolean; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground md:text-3xl">{title}</h2>
          {sub && <p className="mt-1 text-sm text-muted-foreground">{sub}</p>}
        </div>
        {action && <a href="#" className="flex shrink-0 items-center gap-1 text-sm font-semibold text-primary">View all <ArrowRight className="h-4 w-4" /></a>}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function ProductRow({ items }: { items: P[] }) {
  return (
    <div className="flex gap-5 overflow-x-auto pb-3">
      {items.map((x, k) => (
        <article key={x.n} className="group w-52 shrink-0 overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:w-60">
          <div className="relative overflow-hidden">
            <img src={x.i} alt={x.n} loading="lazy" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110" />
            {x.tag && <span className="absolute left-3 top-3 rounded-full bg-hero px-2.5 py-0.5 text-xs font-bold text-primary-foreground">{x.tag}</span>}
            <button aria-label="Save" className="absolute right-3 top-3 rounded-full bg-background/90 p-2 shadow-sm"><Heart className="h-4 w-4 text-primary" /></button>
          </div>
          <div className="p-4">
            <h3 className="truncate text-sm font-semibold">{x.n}</h3>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-lg font-extrabold">₹{x.p}</span>
              <span className="text-xs text-muted-foreground line-through">₹{x.o}</span>
              <span className="text-xs font-bold text-primary">{Math.round((1 - x.p / x.o) * 100)}% off</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-brand-gold text-brand-gold" />4.{8 - (k % 3)}</span>
              <span className="flex items-center gap-1"><Zap className="h-3 w-3 text-primary" />Today</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-brand-dark py-1.5 text-center text-xs font-medium text-primary-foreground">🎁 Free delivery on orders above ₹999 · Use code <b className="text-brand-gold">GIFT10</b> for 10% off</div>
      <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          <span className="bg-hero bg-clip-text text-2xl font-black tracking-tight text-transparent">GiftVerse</span>
          <button className="hidden items-center gap-1 rounded-full bg-accent px-3 py-1.5 text-sm md:flex"><MapPin className="h-4 w-4 text-primary" />Deliver to India</button>
          <label className="flex min-w-0 flex-1 items-center gap-2 rounded-full border bg-secondary px-4 py-2.5">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input className="w-full bg-transparent text-sm outline-hidden" placeholder="Search electronics, toys, flowers, decorations…" />
          </label>
          <Heart className="h-5 w-5" /><ShoppingCart className="h-5 w-5" /><User className="h-5 w-5" />
        </div>
        <nav className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-4 pb-3 text-sm font-medium">
          {["All Gifts", "Electronics", "Toys", "Decorations", "Flowers", "Cakes", "Jewellery", "Personalised", "Hampers", "Birthday", "Anniversary", "Corporate"].map((c) => (
            <a key={c} href="#" className="shrink-0 text-muted-foreground transition hover:text-primary">{c}</a>
          ))}
        </nav>
      </header>

      <section className="bg-hero">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
          <div className="text-primary-foreground">
            <a href="#gift-finder" className="inline-flex items-center gap-1.5 rounded-full bg-background/15 px-3 py-1 text-xs font-semibold backdrop-blur"><Sparkles className="h-3.5 w-3.5" />AI-powered gift finder</a>
            <h1 className="mt-4 text-4xl font-black leading-tight md:text-6xl">Every Generation.<br />Every Emotion.</h1>
            <p className="mt-4 max-w-md text-primary-foreground/85">From gadgets to flowers, toys to party decor — find the perfect gift for everyone you love.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#cats" className="rounded-full bg-background px-6 py-3 text-sm font-bold text-primary shadow-lg">Explore Categories</a>
              <a href="#trending" className="rounded-full border border-primary-foreground/50 px-6 py-3 text-sm font-bold">Trending Gifts</a>
            </div>
          </div>
          <div className="relative">
            <img src={hero.url} alt="Gifts, flowers and cakes" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl ring-4 ring-background/20" />
            <div className="absolute -bottom-4 -left-4 hidden rounded-2xl bg-background p-3 shadow-xl sm:flex sm:items-center sm:gap-3">
              <img src={I.electronics} alt="" className="h-12 w-12 rounded-xl object-cover" />
              <div><p className="text-xs text-muted-foreground">Flat 30% off</p><p className="text-sm font-bold">Tech Gifts</p></div>
            </div>
          </div>
        </div>
      </section>

      <div id="cats"><Section title="Shop by Category" sub="Everything you need to gift, in one place" action={false}>
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6">
          {categories.map((c) => (
            <a key={c.n} href="#" className="group flex flex-col items-center gap-2 text-center">
              <div className="rounded-full bg-hero p-0.5 transition group-hover:scale-105">
                <img src={c.i} alt={c.n} loading="lazy" className="h-20 w-20 rounded-full border-4 border-background object-cover md:h-24 md:w-24" />
              </div>
              <span className="text-sm font-semibold">{c.n}</span>
            </a>
          ))}
        </div>
      </Section></div>

      <GiftFinder />

      <Section title="Explore Gift Worlds" sub="Electronics, toys, decor and more">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {megaCats.map((m) => (
            <a key={m.t} href="#" className="group relative overflow-hidden rounded-3xl shadow-md">
              <img src={m.i} alt={m.t} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-brand-dark/90 via-brand-dark/30 to-transparent p-5 text-primary-foreground">
                <h3 className="text-xl font-extrabold">{m.t}</h3>
                <p className="text-sm text-primary-foreground/80">{m.s}</p>
                <span className="mt-2 flex items-center gap-1 text-sm font-bold text-brand-gold">Shop now <ArrowRight className="h-4 w-4" /></span>
              </div>
            </a>
          ))}
        </div>
      </Section>

      <Section title="Newly Added Gifts" sub="Fresh picks you'll love"><ProductRow items={newGifts} /></Section>

      <section className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-6 overflow-hidden rounded-3xl bg-brand-dark p-8 text-primary-foreground md:grid-cols-2 md:p-12">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">Party Ready</p>
            <h2 className="mt-2 text-3xl font-black md:text-4xl">Decorate every celebration</h2>
            <p className="mt-2 text-primary-foreground/75">Balloons, fairy lights, banners and room décor setups delivered to your door.</p>
            <a href="#" className="mt-5 inline-block rounded-full bg-brand-gold px-6 py-3 text-sm font-bold text-brand-dark">Shop Decorations</a>
          </div>
          <img src={I.decor} alt="Party decorations" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
        </div>
      </section>

      <div id="trending"><Section title="Trending: Tech, Toys & Decor" sub="What everyone is gifting right now"><ProductRow items={techToys} /></Section></div>

      <Section title="Budget-Friendly Gifts" action={false}>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {["Under ₹499", "Under ₹999", "Under ₹2499", "Premium"].map((b, i) => (
            <a key={b} href="#" className={`rounded-2xl p-8 text-center text-xl font-black shadow-md transition hover:-translate-y-1 ${i === 3 ? "bg-brand-dark text-brand-gold" : "bg-hero text-primary-foreground"}`}>{b}</a>
          ))}
        </div>
      </Section>

      <section className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[[Truck, "Same-day delivery", "400+ cities"], [ShieldCheck, "Secure payments", "100% protected"], [Gift, "10 lakh+ customers", "Happy gifting"]].map(([Ic, a, b]) => {
            const Icon = Ic as typeof Truck;
            return (
              <div key={a as string} className="flex items-center gap-3 rounded-2xl bg-accent p-4">
                <span className="rounded-xl bg-primary p-2.5"><Icon className="h-5 w-5 text-primary-foreground" /></span>
                <div><p className="font-bold">{a as string}</p><p className="text-xs text-muted-foreground">{b as string}</p></div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-12 bg-brand-dark py-12 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-black">Customer Stories</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {["Delivered right on time, my mom loved it!", "Ordered a gadget combo for my brother — superb packing.", "The decoration kit made the birthday magical."].map((q, i) => (
              <figure key={q} className="rounded-2xl bg-background p-6 text-foreground">
                <div className="flex gap-0.5">{[...Array(5)].map((_, s) => <Star key={s} className="h-4 w-4 fill-brand-gold text-brand-gold" />)}</div>
                <blockquote className="mt-3">"{q}"</blockquote>
                <figcaption className="mt-3 text-sm font-semibold text-muted-foreground">— {["Priya S.", "Arjun M.", "Neha K."][i]}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-hero py-10 text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 md:flex-row md:justify-between">
          <h2 className="text-2xl font-black">Get exclusive gift deals!</h2>
          <form className="flex w-full max-w-md gap-2" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your email" className="min-w-0 flex-1 rounded-full bg-background px-4 py-3 text-sm text-foreground outline-hidden" />
            <button className="rounded-full bg-brand-dark px-6 py-3 text-sm font-bold">Subscribe</button>
          </form>
        </div>
      </section>

      <footer className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-3 gap-4 text-center">
          {[["400+", "Cities"], ["100+", "Countries"], ["5M+", "Gifts delivered"]].map(([n, l]) => (
            <div key={l}><p className="bg-hero bg-clip-text text-4xl font-black text-transparent md:text-6xl">{n}</p><p className="text-sm text-muted-foreground">{l}</p></div>
          ))}
        </div>
        <p className="mt-10 text-center text-xs text-muted-foreground">© 2026 GiftVerse AI · Every Generation. Every Emotion. Every Connection.</p>
      </footer>
    </div>
  );
}

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles, Loader2, Wand2 } from "lucide-react";
import { findGifts } from "@/lib/gift-finder.functions";
import { catalogById } from "@/lib/catalog";

const occasions = ["Birthday", "Anniversary", "Valentine's Day", "Diwali", "Wedding", "Thank you", "Just because"];

export function GiftFinder() {
  const run = useServerFn(findGifts);
  const [recipient, setRecipient] = useState("");
  const [occasion, setOccasion] = useState("Birthday");
  const [budget, setBudget] = useState(1500);
  const m = useMutation({ mutationFn: run });
  const result = m.data;

  return (
    <section id="gift-finder" className="mx-auto max-w-7xl px-4 py-10">
      <div className="overflow-hidden rounded-3xl bg-brand-dark p-6 text-primary-foreground md:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-background/15 px-3 py-1 text-xs font-semibold"><Sparkles className="h-3.5 w-3.5 text-brand-gold" />AI Gift Finder</span>
        <h2 className="mt-3 text-3xl font-black md:text-4xl">Tell us who it's for — we'll pick the gift</h2>
        <form
          className="mt-6 grid gap-4 md:grid-cols-[2fr_1fr_1fr_auto] md:items-end"
          onSubmit={(e) => { e.preventDefault(); m.mutate({ data: { recipient, occasion, budget } }); }}
        >
          <label className="grid gap-1.5 text-sm font-semibold">Who is the gift for?
            <input required minLength={2} value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="e.g. My 12-year-old nephew who loves music" className="rounded-xl bg-background px-4 py-3 text-sm font-normal text-foreground outline-hidden" />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">Occasion
            <select value={occasion} onChange={(e) => setOccasion(e.target.value)} className="rounded-xl bg-background px-4 py-3 text-sm font-normal text-foreground">
              {occasions.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">Budget (₹)
            <input type="number" min={100} max={100000} step={50} required value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="rounded-xl bg-background px-4 py-3 text-sm font-normal text-foreground outline-hidden" />
          </label>
          <button disabled={m.isPending} className="flex items-center justify-center gap-2 rounded-xl bg-brand-gold px-6 py-3 text-sm font-bold text-brand-dark disabled:opacity-70">
            {m.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}{m.isPending ? "Finding…" : "Find gifts"}
          </button>
        </form>

        {m.isError && <p className="mt-5 text-sm text-brand-gold">Something went wrong. Please check your details and try again.</p>}
        {result?.error && <p className="mt-5 text-sm text-brand-gold">{result.error}</p>}
        {result && !result.error && (
          <div className="mt-8">
            <p className="text-primary-foreground/85">{result.intro}</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {result.picks.map((p) => {
                const item = catalogById.get(p.id);
                if (!item) return null;
                return (
                  <article key={p.id} data-testid="gift-pick" className="overflow-hidden rounded-2xl bg-background text-foreground">
                    <img src={item.image} alt={item.name} className="aspect-[4/3] w-full object-cover" />
                    <div className="p-4">
                      <h3 className="font-bold">{item.name}</h3>
                      <p className="mt-1 text-lg font-extrabold">₹{item.price} <span className="text-xs font-normal text-muted-foreground line-through">₹{item.mrp}</span></p>
                      <p className="mt-2 text-sm text-muted-foreground">{p.reason}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

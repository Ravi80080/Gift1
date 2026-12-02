import { streamResponse, GatewayError, RateLimitError } from "@lovable.dev/ai-gateway";
import { catalog, catalogById } from "./catalog";

export type GiftPick = { id: string; reason: string };
export type GiftFinderResult = { intro: string; picks: GiftPick[]; error?: string };

const schema = {
  type: "object",
  additionalProperties: false,
  required: ["intro", "picks"],
  properties: {
    intro: { type: "string" },
    picks: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["id", "reason"],
        properties: { id: { type: "string" }, reason: { type: "string" } },
      },
    },
  },
} as const;

export async function recommendGifts(input: { recipient: string; occasion: string; budget: number }): Promise<GiftFinderResult> {
  const list = catalog
    .map((c) => `${c.id} | ${c.name} | ${c.category} | ₹${c.price} | ${c.tags.join(", ")}`)
    .join("\n");
  try {
    const stream = await streamResponse({
      model: "openai/gpt-6-astra",
      instructions:
        "You are GiftVerse's friendly gift advisor. Recommend 3 to 4 gifts ONLY from the catalog provided, using exact ids. Prefer items at or under the budget; never pick items over the budget unless nothing fits, and say so. Each reason is one warm sentence tailored to the recipient and occasion. The intro is one short sentence. Reply in the same language the shopper used.",
      input: `Catalog (id | name | category | price | tags):\n${list}\n\nRecipient: ${input.recipient}\nOccasion: ${input.occasion}\nBudget: ₹${input.budget}`,
      text: { format: { type: "json_schema", name: "gift_picks", schema, strict: true } },
    });
    let text = "";
    for await (const ev of stream) {
      if (ev.type === "response.output_text.delta") text += ev.delta;
    }
    const parsed = JSON.parse(text) as { intro: string; picks: GiftPick[] };
    const picks = parsed.picks.filter((p) => catalogById.has(p.id)).slice(0, 4);
    return { intro: parsed.intro, picks };
  } catch (e) {
    console.error("gift finder failed", e instanceof GatewayError ? { code: e.code, ids: e.ids } : e);
    const msg =
      e instanceof RateLimitError
        ? "Too many requests right now. Please try again in a minute."
        : "Our gift advisor couldn't answer right now. Please try again.";
    return { intro: "", picks: [], error: msg };
  }
}

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { recommendGifts } from "./gift-finder.server";

export const giftFinderInput = z.object({
  recipient: z.string().trim().min(2).max(300),
  occasion: z.string().trim().min(2).max(100),
  budget: z.number().int().min(100).max(100000),
});

export const findGifts = createServerFn({ method: "POST" })
  .inputValidator((d) => giftFinderInput.parse(d))
  .handler(async ({ data }) => recommendGifts(data));

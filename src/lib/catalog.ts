import flowers from "@/assets/flowers.jpg.asset.json";
import cake from "@/assets/cake.jpg.asset.json";
import personal from "@/assets/personal.jpg.asset.json";
import hamper from "@/assets/hamper.jpg.asset.json";
import electronics from "@/assets/electronics.jpg.asset.json";
import toys from "@/assets/toys.jpg.asset.json";
import decor from "@/assets/decor.jpg.asset.json";
import jewellery from "@/assets/jewellery.jpg.asset.json";
import choco from "@/assets/choco.jpg.asset.json";

export type CatalogItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  mrp: number;
  image: string;
  tags: string[];
  tag?: string;
};

// Single source of truth for products: the home page rows and the AI gift finder both read this.
export const catalog: CatalogItem[] = [
  { id: "rose-bouquet", name: "Red Rose Romance Bouquet", category: "Flowers", price: 899, mrp: 1199, image: flowers.url, tags: ["romantic", "anniversary", "valentine", "wife", "girlfriend"], tag: "Bestseller" },
  { id: "truffle-cake", name: "Chocolate Truffle Cake", category: "Cakes", price: 749, mrp: 949, image: cake.url, tags: ["birthday", "celebration", "family", "anyone"] },
  { id: "frame-mug", name: "Memories Frame & Mug Set", category: "Personalised", price: 1099, mrp: 1499, image: personal.url, tags: ["personalised", "friend", "parents", "anniversary", "sentimental"], tag: "New" },
  { id: "gold-necklace", name: "Gold Necklace Gift Box", category: "Jewellery", price: 3499, mrp: 4299, image: jewellery.url, tags: ["luxury", "wife", "mother", "anniversary", "women"] },
  { id: "luxury-hamper", name: "Luxury Celebration Hamper", category: "Hampers", price: 2499, mrp: 2999, image: hamper.url, tags: ["corporate", "diwali", "family", "festive", "boss"] },
  { id: "gadget-combo", name: "Smart Gadget Gift Combo", category: "Electronics", price: 4999, mrp: 6499, image: electronics.url, tags: ["tech", "men", "brother", "husband", "teen", "office"], tag: "Trending" },
  { id: "toy-box", name: "Kids Play Time Toy Box", category: "Toys & Games", price: 1299, mrp: 1699, image: toys.url, tags: ["kids", "children", "birthday", "fun", "toddler"] },
  { id: "decor-kit", name: "Birthday Decoration Kit", category: "Decorations", price: 699, mrp: 999, image: decor.url, tags: ["birthday", "party", "surprise", "balloons", "anniversary"], tag: "Hot" },
  { id: "choco-plant", name: "Chocolate & Plant Duo", category: "Chocolates", price: 849, mrp: 1099, image: choco.url, tags: ["sweet", "green", "friend", "colleague", "thank you"] },
  { id: "audio-set", name: "Wireless Audio Gift Set", category: "Electronics", price: 2999, mrp: 3999, image: electronics.url, tags: ["music", "tech", "teen", "student", "friend"] },
  { id: "mini-roses", name: "Pastel Mini Rose Box", category: "Flowers", price: 499, mrp: 699, image: flowers.url, tags: ["budget", "sorry", "friend", "mother", "thank you"] },
  { id: "teddy-choco", name: "Teddy & Chocolates Combo", category: "Toys & Games", price: 649, mrp: 899, image: toys.url, tags: ["cute", "girlfriend", "kids", "valentine"] },
  { id: "fairy-lights", name: "Fairy Light Room Décor Set", category: "Decorations", price: 449, mrp: 649, image: decor.url, tags: ["home", "budget", "teen", "housewarming", "cozy"] },
  { id: "gourmet-box", name: "Premium Dry Fruit & Sweets Box", category: "Gourmet", price: 1499, mrp: 1899, image: choco.url, tags: ["diwali", "elders", "parents", "festive", "corporate"] },
  { id: "silver-watch", name: "Classic Silver Watch Box", category: "Jewellery", price: 2199, mrp: 2899, image: jewellery.url, tags: ["men", "father", "husband", "graduation", "elegant"] },
];

export const catalogById = new Map(catalog.map((c) => [c.id, c]));

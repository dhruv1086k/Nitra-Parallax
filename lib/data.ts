export const categories = [
  { name: "Necklaces", img: "/images/client/product-03.jpeg" },
  { name: "Jhumkas", img: "/images/client/product-11.jpeg" },
  { name: "Chokers", img: "/images/client/product-16.jpeg" },
  { name: "Bangles", img: "/images/cat-bangles.png" },
  { name: "Rings", img: "/images/cat-rings.png" },
  { name: "Bridal Sets", img: "/images/client/product-04.jpeg" },
  { name: "Fine Jewellery", img: "/images/client/product-15.jpeg" },
];

export type Product = {
  id: number;
  name: string;
  sub: string;
  price: number;
  img: string;
  categories: string[];
  occasions: string[];
  collections: string[];
  isNew?: boolean;
  desc: string;
};

/* Filter groups used by the shop page */
export const shopCategories = ["Necklaces", "Earrings", "Jhumkas", "Chokers", "Bangles", "Rings", "Bridal Sets", "Fine Jewellery"];
export const shopOccasions = ["Weddings", "Festive", "Everyday", "Gifting"];
export const priceBands = [
  { id: "under-10k", label: "Under ₹10,000", min: 0, max: 9999 },
  { id: "10k-15k", label: "₹10,000 – ₹15,000", min: 10000, max: 15000 },
  { id: "15k-20k", label: "₹15,000 – ₹20,000", min: 15001, max: 20000 },
  { id: "above-20k", label: "Above ₹20,000", min: 20001, max: Infinity },
];

export const products: Product[] = [
  { id: 1, name: "Lakshmi Temple Haar", sub: "Necklace & Earrings", price: 18500, img: "/images/client/product-05.jpeg", categories: ["Necklaces", "Bridal Sets"], occasions: ["Weddings", "Festive"], collections: ["Bridal Heirlooms", "Festive Edit"], desc: "A temple-work haar with a Lakshmi pendant, mint drops and matching jhumkas." },
  { id: 2, name: "Gulabi Kundan Jhumkas", sub: "Hand-set Kundan", price: 8900, img: "/images/client/product-18.jpeg", categories: ["Earrings"], occasions: ["Festive", "Gifting"], collections: ["Polki & Kundan"], desc: "Floral kundan studs set with ruby-pink and emerald-green stones." },
  { id: 3, name: "Emerald Heirloom Set", sub: "Necklace & Earrings", price: 21900, img: "/images/client/product-13.jpeg", categories: ["Necklaces", "Fine Jewellery"], occasions: ["Everyday", "Gifting"], collections: ["Everyday Gold"], desc: "A delicate chain with an emerald-and-ruby pendant and matching drops." },
  { id: 4, name: "The Gilded Bangle Pair", sub: "Carved Gold Finish", price: 21900, img: "/images/p4.jpg", categories: ["Bangles"], occasions: ["Festive", "Gifting"], collections: ["Everyday Gold"], desc: "Two hand-carved bangles with a soft rose-gold lustre." },
  { id: 5, name: "Noor Polki Choker", sub: "Pearl & Stones", price: 14200, img: "/images/client/product-17.jpeg", categories: ["Chokers"], occasions: ["Weddings", "Festive"], collections: ["Polki & Kundan"], desc: "A pearl-lined polki choker with a ruby drop and kundan studs." },
  { id: 6, name: "Meera Meenakari Haar", sub: "Enamel Necklace", price: 16800, img: "/images/client/product-09.jpeg", categories: ["Necklaces"], occasions: ["Festive"], collections: ["Meenakari"], desc: "A gold haar on a silk-thread dori, finished with enamel accents." },
  { id: 7, name: "Rani Chandbali Earrings", sub: "Kundan & Pearl", price: 9600, img: "/images/client/product-12.jpeg", categories: ["Earrings", "Necklaces"], occasions: ["Festive", "Weddings"], collections: ["Festive Edit"], desc: "Pearl-fringed jhumkas paired with a long antique-gold chain." },
  { id: 8, name: "Saanjh Gold Choker", sub: "Antique Finish", price: 12400, img: "/images/client/product-01.jpeg", categories: ["Chokers"], occasions: ["Weddings", "Festive"], collections: ["Polki & Kundan"], desc: "An antique-finish choker with a kundan centre and matching studs." },
  { id: 9, name: "Moti Lada Necklace", sub: "Pearl Strands", price: 11200, img: "/images/client/product-02.jpeg", categories: ["Necklaces"], occasions: ["Everyday", "Gifting"], collections: ["Everyday Gold", "Gifting"], desc: "Seed-pearl strands gathered on a yellow silk dori." },
  { id: 10, name: "Kesar Pearl Drop Set", sub: "Necklace & Earrings", price: 13600, img: "/images/client/product-03.jpeg", categories: ["Necklaces"], occasions: ["Festive", "Gifting"], collections: ["Festive Edit"], desc: "A gold chain hung with pearl-tipped drops, with matching earrings." },
  { id: 11, name: "Devi Temple Bridal Set", sub: "Haar, Jhumkas & Tikka", price: 27500, img: "/images/client/product-04.jpeg", categories: ["Bridal Sets", "Necklaces"], occasions: ["Weddings"], collections: ["Bridal Heirlooms"], desc: "A full temple bridal set with mint bead drops and a Devi pendant." },
  { id: 12, name: "Panna Lakshmi Long Haar", sub: "Temple Necklace", price: 24800, img: "/images/client/product-06.jpeg", categories: ["Bridal Sets", "Necklaces"], occasions: ["Weddings"], collections: ["Bridal Heirlooms"], desc: "A long Lakshmi haar with pale-green drops and temple jhumkas." },
  { id: 13, name: "Suvarna Coin Necklace", sub: "Kasu Work", price: 15900, img: "/images/client/product-07.jpeg", categories: ["Necklaces"], occasions: ["Festive"], collections: ["Festive Edit"], desc: "Rows of gold coins on a beaded dori — a festival favourite." },
  { id: 14, name: "Kasu Mala Set", sub: "Necklace & Jhumkas", price: 17400, img: "/images/client/product-08.jpeg", categories: ["Necklaces"], occasions: ["Gifting", "Festive"], collections: ["Gifting"], desc: "A layered coin mala with jhumkas, ready to gift." },
  { id: 15, name: "Mehr Layered Kundan Set", sub: "Three-layer Necklace", price: 26200, img: "/images/client/product-10.jpeg", categories: ["Bridal Sets"], occasions: ["Weddings"], collections: ["Polki & Kundan", "Bridal Heirlooms"], desc: "Three layers of kundan and pearl with matching drop earrings." },
  { id: 16, name: "Mayur Pearl Jhumkas", sub: "Peacock Motif", price: 7800, img: "/images/client/product-11.jpeg", categories: ["Earrings", "Jhumkas"], occasions: ["Festive", "Everyday"], collections: ["Festive Edit"], desc: "Peacock studs above dome jhumkas finished with pearl fringe." },
  { id: 17, name: "Phool Kundan Studs", sub: "Ruby & Emerald", price: 6900, img: "/images/client/product-15.jpeg", categories: ["Earrings", "Fine Jewellery"], occasions: ["Everyday", "Gifting"], collections: ["Polki & Kundan"], desc: "Flower-shaped kundan studs with pearl drops." },
  { id: 18, name: "Ruby Bindu Choker", sub: "Uncut Kundan", price: 15400, img: "/images/client/product-16.jpeg", categories: ["Chokers"], occasions: ["Weddings"], collections: ["Polki & Kundan"], desc: "Three rows of uncut kundan with a single ruby drop." },
  { id: 19, name: "Sita Temple Long Haar", sub: "Antique Gold", price: 23600, img: "/images/p1.jpg", categories: ["Necklaces", "Bridal Sets"], occasions: ["Weddings"], collections: ["Bridal Heirlooms"], desc: "A long temple haar made to sit over a silk saree." },
  { id: 20, name: "Neelam Meenakari Jhumkas", sub: "Blue Enamel", price: 8400, img: "/images/p2.jpg", categories: ["Earrings", "Jhumkas"], occasions: ["Festive"], collections: ["Meenakari"], desc: "Kundan tops over blue meenakari domes and pearl fringe." },
  { id: 21, name: "Harit Pendant Necklace", sub: "Emerald Drop", price: 12900, img: "/images/p3.jpg", categories: ["Necklaces", "Fine Jewellery"], occasions: ["Everyday", "Gifting"], collections: ["Everyday Gold"], desc: "A fine chain with an emerald-centred filigree pendant." },
  { id: 22, name: "Moti Kundan Choker & Ring", sub: "Pearl Choker Set", price: 16200, img: "/images/p5.jpg", categories: ["Chokers", "Rings"], occasions: ["Weddings", "Gifting"], collections: ["Polki & Kundan"], desc: "A pearl-and-kundan choker paired with a matching cocktail ring." },
  { id: 23, name: "Rangoli Meenakari Necklace", sub: "Painted Enamel", price: 14800, img: "/images/p6.jpg", categories: ["Necklaces"], occasions: ["Festive"], collections: ["Meenakari"], desc: "Hand-painted enamel medallions with ruby bead drops." },
  { id: 24, name: "Chandrika Chandbalis", sub: "Kundan & Pearl", price: 9200, img: "/images/p7.jpg", categories: ["Earrings"], occasions: ["Festive", "Weddings"], collections: ["Festive Edit", "Polki & Kundan"], desc: "Crescent chandbalis edged in pearls with a kundan centre." },
  { id: 25, name: "Raj Mahal Temple Choker", sub: "Ruby Accents", price: 19800, img: "/images/p8.jpg", categories: ["Chokers", "Bridal Sets"], occasions: ["Weddings"], collections: ["Bridal Heirlooms"], isNew: true, desc: "A broad temple choker with ruby accents and gold drops." },
  { id: 26, name: "Phoolon Wali Kada Set", sub: "Set of Three", price: 18900, img: "/images/cat-bangles.png", categories: ["Bangles"], occasions: ["Weddings", "Festive"], collections: ["Festive Edit"], isNew: true, desc: "Three carved kadas with floral ruby settings." },
  { id: 27, name: "Maharani Layered Bridal Set", sub: "Necklace & Jhumkas", price: 32500, img: "/images/cat-bridal.png", categories: ["Bridal Sets"], occasions: ["Weddings"], collections: ["Bridal Heirlooms", "Polki & Kundan"], isNew: true, desc: "A cascading layered bridal set in kundan and ruby." },
  { id: 28, name: "Ratna Ruby Choker", sub: "Kundan & Ruby", price: 22400, img: "/images/cat-chokers.png", categories: ["Chokers"], occasions: ["Weddings", "Festive"], collections: ["Polki & Kundan"], isNew: true, desc: "A statement choker with ruby beads and uncut kundan." },
  { id: 29, name: "Ojas Diamond-cut Drops", sub: "Fine Earrings", price: 10800, img: "/images/cat-fine.png", categories: ["Earrings", "Fine Jewellery"], occasions: ["Everyday", "Gifting"], collections: ["Everyday Gold", "Gifting"], isNew: true, desc: "Light, sparkling drops finished with a single pearl." },
  { id: 30, name: "Ruby Bloom Jhumkas", sub: "Floral Jhumkas", price: 8600, img: "/images/cat-jhumkas.png", categories: ["Earrings", "Jhumkas"], occasions: ["Festive", "Gifting"], collections: ["Festive Edit"], isNew: true, desc: "Ruby flower tops over carved gold jhumkas." },
  { id: 31, name: "Lakshmi Kasu Necklace", sub: "Temple Gold", price: 20600, img: "/images/cat-necklaces.png", categories: ["Necklaces"], occasions: ["Festive", "Weddings"], collections: ["Festive Edit", "Bridal Heirlooms"], isNew: true, desc: "A carved temple necklace with a Lakshmi centrepiece." },
  { id: 32, name: "Rajkumari Ruby Ring", sub: "Cocktail Ring", price: 7400, img: "/images/cat-rings.png", categories: ["Rings", "Fine Jewellery"], occasions: ["Gifting", "Everyday"], collections: ["Gifting"], isNew: true, desc: "A round ruby set in a halo of kundan petals." },
];

export const getProduct = (id: number) => products.find((p) => p.id === id);

/* Text search across name, description, categories, occasions and collections.
   Every word typed must match somewhere; simple plurals are handled. */
export function searchProducts(q: string, list: Product[] = products) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean).map((w) => (w.length > 3 ? w.replace(/s$/, "") : w));
  if (!words.length) return list;
  return list.filter((p) => {
    const hay = [p.name, p.sub, p.desc, ...p.categories, ...p.occasions, ...p.collections].join(" ").toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}

/* Builds a /shop link with the given filter */
export const shopHref = (params: Record<string, string> = {}) => {
  const s = new URLSearchParams(params).toString();
  return s ? `/shop?${s}` : "/shop";
};

export const occasions = [
  { name: "Weddings", img: "/images/client/product-06.jpeg" },
  { name: "Festive", img: "/images/client/product-07.jpeg" },
  { name: "Everyday", img: "/images/client/product-02.jpeg" },
  { name: "Gifting", img: "/images/client/product-08.jpeg" },
];

export const heroSlides = [
  { img: "/images/hero-1.jpg", pre: "Jewels that feel", em: "coming home.", sub: "Indian artistry, held close. Discover heirloom pieces inspired by the rituals, colours and stories that stay with us." },
  { img: "/images/hero-2.jpg", pre: "Crafted for the", em: "moments that matter.", sub: "Kundan, polki and meenakari pieces made to be worn, loved and handed down through generations." },
  { img: "/images/hero-3.jpg", pre: "A little gold,", em: "a lot of story.", sub: "From everyday elegance to bridal grandeur, find the piece that carries your story forward." },
];

export const collections = ["Bridal Heirlooms", "Festive Edit", "Everyday Gold", "Polki & Kundan", "Meenakari", "Gifting"];

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

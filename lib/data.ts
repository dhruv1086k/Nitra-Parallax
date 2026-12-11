export const categories = [
  { name: "Necklaces", img: "/images/client/product-03.webp" },
  { name: "Jhumkas", img: "/images/client/product-11.webp" },
  { name: "Chokers", img: "/images/client/product-16.webp" },
  { name: "Bangles", img: "/images/cat-bangles.webp" },
  { name: "Rings", img: "/images/cat-rings.webp" },
  { name: "Bridal Sets", img: "/images/client/product-04.webp" },
  { name: "Fine Jewellery", img: "/images/client/product-15.webp" },
];

export const products = [
  { id: 1, name: "Lakshmi Temple Haar", sub: "Necklace & Earrings", price: 18500, img: "/images/client/product-05.webp" },
  { id: 2, name: "Gulabi Kundan Jhumkas", sub: "Hand-set Kundan", price: 8900, img: "/images/client/product-18.webp" },
  { id: 3, name: "Emerald Heirloom Set", sub: "Necklace & Earrings", price: 21900, img: "/images/client/product-13.webp" },
  { id: 4, name: "The Gilded Bangle Pair", sub: "Carved Gold Finish", price: 21900, img: "/images/p4.webp" },
  { id: 5, name: "Noor Polki Choker", sub: "Pearl & Stones", price: 14200, img: "/images/client/product-17.webp" },
  { id: 6, name: "Meera Meenakari Haar", sub: "Enamel Necklace", price: 16800, img: "/images/client/product-09.webp" },
  { id: 7, name: "Rani Chandbali Earrings", sub: "Kundan & Pearl", price: 9600, img: "/images/client/product-12.webp" },
  { id: 8, name: "Saanjh Gold Choker", sub: "Antique Finish", price: 12400, img: "/images/client/product-01.webp" },
];

export const occasions = [
  { name: "Weddings", img: "/images/client/product-06.webp" },
  { name: "Festive", img: "/images/client/product-07.webp" },
  { name: "Everyday", img: "/images/client/product-02.webp" },
  { name: "Gifting", img: "/images/client/product-08.webp" },
];

export const heroSlides = [
  { img: "/images/hero-1.webp", pre: "Jewels that feel", em: "coming home.", sub: "Indian artistry, held close. Discover heirloom pieces inspired by the rituals, colours and stories that stay with us." },
  { img: "/images/hero-2.webp", pre: "Crafted for the", em: "moments that matter.", sub: "Kundan, polki and meenakari pieces made to be worn, loved and handed down through generations." },
  { img: "/images/hero-3.webp", pre: "A little gold,", em: "a lot of story.", sub: "From everyday elegance to bridal grandeur, find the piece that carries your story forward." },
];

export const collections = ["Bridal Heirlooms", "Festive Edit", "Everyday Gold", "Polki & Kundan", "Meenakari", "Gifting"];

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

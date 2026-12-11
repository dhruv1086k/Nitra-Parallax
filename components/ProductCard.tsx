"use client";
import { motion } from "framer-motion";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { inr, type Product } from "@/lib/data";
import { useStore } from "./Store";
import SafeImg from "./SafeImg";

export default function ProductCard({ p, onQuickView }: { p: Product; onQuickView: (p: Product) => void }) {
  const { wish, toggleWish, addToBag } = useStore();
  const liked = wish.includes(p.id);

  return (
    <article className="group relative overflow-hidden rounded-[10px] bg-[#f4e3d6]">
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-[#e8cdb6] to-[#d3a98a]">
        <button onClick={() => onQuickView(p)} aria-label={`Quick view ${p.name}`} className="block h-full w-full">
          <SafeImg src={p.img} alt={p.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        </button>
        {p.isNew && (
          <span className="font-sans-m pointer-events-none absolute left-2 top-2 bg-[#fbf3ec]/90 px-2 py-0.5 text-[10px] tracking-wider text-[#5b3219]">
            New
          </span>
        )}
        <button
          aria-label={liked ? "Remove from wishlist" : "Save to wishlist"}
          aria-pressed={liked}
          onClick={() => toggleWish(p.id, p.name)}
          className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/60 backdrop-blur transition hover:scale-110 hover:bg-white"
        >
          <motion.span key={String(liked)} initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500 }}>
            <Heart size={15} className={liked ? "fill-[#b03a2a] text-[#b03a2a]" : "text-[#3a2112]"} />
          </motion.span>
        </button>
        <div className="absolute inset-x-2 bottom-2 hidden translate-y-14 gap-1.5 transition-transform duration-500 group-hover:translate-y-0 group-focus-within:translate-y-0 md:flex">
          <button
            onClick={() => addToBag(p.id, p.name)}
            className="font-sans-m flex flex-1 items-center justify-center gap-2 bg-[#3a2112]/90 py-2.5 text-[10.5px] tracking-wider text-white hover:bg-[#3a2112]"
          >
            <ShoppingBag size={13} /> ADD TO BAG
          </button>
          <button onClick={() => onQuickView(p)} aria-label="Quick view" className="grid w-10 place-items-center bg-[#fbf3ec]/90 text-[#3a2112] hover:bg-white">
            <Eye size={15} />
          </button>
        </div>
      </div>
      <div className="px-3 pb-3.5 pt-3 text-center">
        <h3 className="font-heading text-[15px] font-semibold leading-snug text-[#2f1a0d]">
          <button onClick={() => onQuickView(p)} className="hover:text-[#9a5a1e]">{p.name}</button>
        </h3>
        <p className="font-sans-m mt-0.5 text-[11px] text-[#8a6c58]">{p.sub}</p>
        <p className="font-sans-m mt-1.5 text-[13.5px] font-semibold text-[#2f1a0d]">{inr(p.price)}</p>
        <button
          onClick={() => addToBag(p.id, p.name)}
          className="font-sans-m mt-2.5 flex w-full items-center justify-center gap-2 border border-[#3a2112] py-2 text-[10.5px] tracking-wider text-[#3a2112] active:bg-[#3a2112] active:text-white md:hidden"
        >
          <ShoppingBag size={12} /> ADD TO BAG
        </button>
      </div>
    </article>
  );
}

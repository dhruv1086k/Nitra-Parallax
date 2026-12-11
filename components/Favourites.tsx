"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingBag,
} from "lucide-react";
import { inr, products } from "@/lib/data";
import { useStore } from "./Store";
import SafeImg from "./SafeImg";
import Reveal from "./Reveal";
import HeadingLotus from "./HeadingLotus";

export default function Favourites() {
  const row = useRef<HTMLDivElement>(null);
  const { wish, toggleWish, addToBag, toast } = useStore();
  const scroll = (d: number) =>
    row.current?.scrollBy({ left: d * 440, behavior: "smooth" });

  return (
    <section id="favourites" className="mx-auto max-w-[1400px] px-5 pb-14 pt-8">
      <Reveal className="text-center">
        <div className="flex justify-center"><HeadingLotus /></div>
        <div className="mt-3 flex items-center justify-center gap-5">
          <span className="h-px w-16 bg-[#c9a070]" />
          <h2 className="font-heading text-[30px] text-[#2f1a0d]">
            Nitra <em className="text-[#9a5a1e]">Favourites</em>
          </h2>
          <span className="h-px w-16 bg-[#c9a070]" />
        </div>
      </Reveal>

      <div className="relative mt-6 flex items-center gap-4">
        <button
          onClick={() => scroll(-1)}
          aria-label="Previous"
          className="arrow-btn"
        >
          <ChevronLeft size={16} />
        </button>
        <div
          ref={row}
          className="no-scrollbar flex flex-1 touch-pan-x snap-x snap-mandatory gap-[9px] overflow-x-auto overscroll-x-contain scroll-smooth"
        >
          {products.map((p, n) => {
            const liked = wish.includes(p.id);
            return (
              <motion.article
                key={p.id}
                className="group relative w-[194px] shrink-0 snap-start overflow-hidden rounded-[10px] bg-[#f4e3d6] sm:w-[220px]"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: (n % 5) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="relative h-[176px] overflow-hidden bg-gradient-to-br from-[#e8cdb6] to-[#d3a98a] sm:h-[195px]">
                  <SafeImg
                    src={p.img}
                    alt={p.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <button
                    aria-label="Wishlist"
                    onClick={() => toggleWish(p.id, p.name)}
                    className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-white/50 backdrop-blur transition hover:scale-110 hover:bg-white"
                  >
                    <motion.span
                      key={String(liked)}
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500 }}
                    >
                      <Heart
                        size={13}
                        className={
                          liked
                            ? "fill-[#b03a2a] text-[#b03a2a]"
                            : "text-[#3a2112]"
                        }
                      />
                    </motion.span>
                  </button>
                  <button
                    onClick={() => addToBag(p.id, p.name)}
                    className="font-sans-m absolute inset-x-2 bottom-2 flex translate-y-12 items-center justify-center gap-2 bg-[#3a2112]/90 py-2 text-[10px] tracking-wider text-white transition-transform duration-500 group-hover:translate-y-0"
                  >
                    <ShoppingBag size={12} /> ADD TO BAG
                  </button>
                </div>
                <div className="px-2 pb-3 pt-2.5 text-center">
                  <h3 className="font-heading text-[14.5px] font-semibold text-[#2f1a0d]">
                    {p.name}
                  </h3>
                  <p className="font-sans-m mt-0.5 text-[11px] text-[#8a6c58]">
                    {p.sub}
                  </p>
                  <p className="font-sans-m mt-1.5 text-[13px] font-semibold text-[#2f1a0d]">
                    {inr(p.price)}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
        <button
          onClick={() => scroll(1)}
          aria-label="Next"
          className="arrow-btn"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <Reveal className="mt-6 text-center">
        <button
          onClick={() => toast("Full catalogue coming soon")}
          className="btn-outline group"
        >
          View All Jewellery{" "}
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-1"
          />
        </button>
      </Reveal>
    </section>
  );
}

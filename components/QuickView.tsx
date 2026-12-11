"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { Heart, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { inr, shopHref, type Product } from "@/lib/data";
import { useStore } from "./Store";
import SafeImg from "./SafeImg";

export default function QuickView({ p, onClose }: { p: Product | null; onClose: () => void }) {
  const { wish, toggleWish, addToBag } = useStore();
  const [qty, setQty] = useState(1);
  useEffect(() => setQty(1), [p?.id]);
  const lenis = useLenis();
  useEffect(() => {
    if (!p) return;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [p, onClose, lenis]);

  const liked = p ? wish.includes(p.id) : false;

  return (
    <AnimatePresence>
      {p && (
        <motion.div className="fixed inset-0 z-[105] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-[#2b170b]/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog" aria-modal="true" aria-label={p.name}
            initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            className="relative grid max-h-[90vh] w-full max-w-[860px] overflow-y-auto bg-[#fbf3ec] shadow-2xl md:grid-cols-2"
          >
            <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-[#fbf3ec]/90 text-[#3a2112] hover:bg-white">
              <X size={18} />
            </button>
            <div className="aspect-[4/5] bg-gradient-to-br from-[#e8cdb6] to-[#d3a98a] md:aspect-auto md:min-h-[460px]">
              <SafeImg src={p.img} alt={p.name} className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col p-7 md:p-9">
              <p className="font-sans-m text-[11px] tracking-[0.18em] text-[#9a5a1e]">{p.categories[0]}</p>
              <h2 className="font-heading mt-2 text-[28px] leading-tight text-[#2f1a0d]">{p.name}</h2>
              <p className="font-sans-m mt-1 text-[12.5px] text-[#8a6c58]">{p.sub}</p>
              <p className="font-sans-m mt-4 text-[22px] font-semibold text-[#2f1a0d]">{inr(p.price)}</p>
              <p className="font-sans-m mt-4 text-[13.5px] leading-relaxed text-[#5b3b27]">{p.desc}</p>

              <div className="font-sans-m mt-5 flex flex-wrap gap-2 text-[11px]">
                {[...p.occasions.map((o) => ({ label: o, href: shopHref({ occasion: o }) })), ...p.collections.map((c) => ({ label: c, href: shopHref({ collection: c }) }))].map((t) => (
                  <Link key={t.label} href={t.href} onClick={onClose} className="border border-[#d9bfa8] px-2.5 py-1 text-[#6b4a35] transition hover:border-[#9a5a1e] hover:text-[#9a5a1e]">
                    {t.label}
                  </Link>
                ))}
              </div>

              <div className="mt-auto pt-7">
                <div className="flex items-center gap-3">
                  <div className="font-sans-m flex h-11 items-center border border-[#c9a98f] text-[14px]">
                    <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-full w-10 place-items-center hover:bg-[#f4e5d8]"><Minus size={13} /></button>
                    <span className="w-8 text-center">{qty}</span>
                    <button aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(10, q + 1))} className="grid h-full w-10 place-items-center hover:bg-[#f4e5d8]"><Plus size={13} /></button>
                  </div>
                  <button onClick={() => { addToBag(p.id, p.name, qty); onClose(); }} className="btn-solid h-11 flex-1 justify-center">
                    <ShoppingBag size={15} /> Add to bag
                  </button>
                  <button
                    onClick={() => toggleWish(p.id, p.name)}
                    aria-label={liked ? "Remove from wishlist" : "Save to wishlist"} aria-pressed={liked}
                    className="grid h-11 w-11 place-items-center border border-[#c9a98f] transition hover:border-[#3a2112]"
                  >
                    <Heart size={17} className={liked ? "fill-[#b03a2a] text-[#b03a2a]" : "text-[#3a2112]"} />
                  </button>
                </div>
                <p className="font-sans-m mt-4 text-[11.5px] text-[#8a6c58]">Certified &amp; hallmarked · Easy returns within 10 days</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

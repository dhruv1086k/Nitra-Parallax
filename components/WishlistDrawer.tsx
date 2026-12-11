"use client";
import Link from "next/link";
import { Heart, X } from "lucide-react";
import { getProduct, inr } from "@/lib/data";
import { useStore } from "./Store";
import Drawer from "./Drawer";
import SafeImg from "./SafeImg";

export default function WishlistDrawer() {
  const { wish, toggleWish, moveToBag, panel, openPanel } = useStore();
  const close = () => openPanel(null);

  return (
    <Drawer
      open={panel === "wish"} onClose={close} title="Wishlist" count={wish.length}
      footer={wish.length > 0 && (
        <Link href="/shop?view=wishlist" onClick={close} className="btn-outline w-full justify-center">
          View wishlist in shop
        </Link>
      )}
    >
      {wish.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center text-center">
          <Heart size={36} strokeWidth={1.2} className="text-[#bd8739]" />
          <p className="font-heading mt-4 text-[20px] text-[#2f1a0d]">Nothing saved yet</p>
          <p className="font-sans-m mt-1 text-[12.5px] text-[#8a6c58]">Tap the heart on any piece to keep it here.</p>
          <Link href="/shop" onClick={close} className="btn-outline mt-6">Browse the shop</Link>
        </div>
      ) : (
        <ul className="divide-y divide-[#ecd9c8]">
          {wish.map((id) => {
            const p = getProduct(id);
            if (!p) return null;
            return (
              <li key={id} className="flex gap-4 py-4">
                <div className="h-[92px] w-[76px] shrink-0 overflow-hidden rounded-[6px] bg-gradient-to-br from-[#e8cdb6] to-[#d3a98a]">
                  <SafeImg src={p.img} alt={p.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-2">
                    <div>
                      <p className="font-heading text-[15px] font-semibold leading-tight text-[#2f1a0d]">{p.name}</p>
                      <p className="font-sans-m mt-0.5 text-[11px] text-[#8a6c58]">{p.sub}</p>
                      <p className="font-sans-m mt-1 text-[13px] font-semibold text-[#2f1a0d]">{inr(p.price)}</p>
                    </div>
                    <button onClick={() => toggleWish(p.id, p.name)} aria-label={`Remove ${p.name}`} className="icon-btn self-start text-[#8a6c58]">
                      <X size={16} />
                    </button>
                  </div>
                  <button onClick={() => moveToBag(p.id)} className="font-sans-m mt-auto self-start bg-[#3a2112] px-4 py-1.5 text-[11px] tracking-wider text-white transition hover:bg-[#5b3219]">
                    MOVE TO BAG
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Drawer>
  );
}

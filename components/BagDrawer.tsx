"use client";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { getProduct, inr } from "@/lib/data";
import { useStore } from "./Store";
import Drawer from "./Drawer";
import SafeImg from "./SafeImg";

const FREE_DELIVERY = 5000;

export default function BagDrawer() {
  const { bag, bagCount, bagTotal, setQty, removeFromBag, panel, openPanel, toast } = useStore();
  const close = () => openPanel(null);
  const left = FREE_DELIVERY - bagTotal;

  return (
    <Drawer
      open={panel === "bag"} onClose={close} title="Your Bag" count={bagCount}
      footer={bag.length > 0 && (
        <>
          <p className="font-sans-m text-[12px] text-[#6b4a35]">
            {left > 0 ? <>Add {inr(left)} more for complimentary delivery</> : <>Your order ships free</>}
          </p>
          <div className="mt-2 h-[3px] w-full bg-[#ecd9c8]">
            <div className="h-full bg-[#9a5a1e] transition-all duration-500" style={{ width: `${Math.min(100, (bagTotal / FREE_DELIVERY) * 100)}%` }} />
          </div>
          <div className="font-sans-m mt-4 flex items-baseline justify-between text-[#2f1a0d]">
            <span className="text-[13px]">Subtotal</span>
            <span className="text-[18px] font-semibold">{inr(bagTotal)}</span>
          </div>
          <p className="font-sans-m mt-1 text-[11px] text-[#8a6c58]">Taxes included. Shipping calculated at checkout.</p>
          <button onClick={() => toast("Checkout is coming soon")} className="btn-solid mt-4 w-full justify-center">
            Checkout
          </button>
        </>
      )}
    >
      {bag.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center text-center">
          <ShoppingBag size={36} strokeWidth={1.2} className="text-[#bd8739]" />
          <p className="font-heading mt-4 text-[20px] text-[#2f1a0d]">Your bag is empty</p>
          <p className="font-sans-m mt-1 text-[12.5px] text-[#8a6c58]">Pieces you add will wait here for you.</p>
          <Link href="/shop" onClick={close} className="btn-outline mt-6">Browse the shop</Link>
        </div>
      ) : (
        <ul className="divide-y divide-[#ecd9c8]">
          {bag.map((l) => {
            const p = getProduct(l.id);
            if (!p) return null;
            return (
              <li key={l.id} className="flex gap-4 py-4">
                <div className="h-[92px] w-[76px] shrink-0 overflow-hidden rounded-[6px] bg-gradient-to-br from-[#e8cdb6] to-[#d3a98a]">
                  <SafeImg src={p.img} alt={p.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-2">
                    <div>
                      <p className="font-heading text-[15px] font-semibold leading-tight text-[#2f1a0d]">{p.name}</p>
                      <p className="font-sans-m mt-0.5 text-[11px] text-[#8a6c58]">{p.sub}</p>
                    </div>
                    <button onClick={() => removeFromBag(p.id)} aria-label={`Remove ${p.name}`} className="icon-btn self-start text-[#8a6c58]">
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="font-sans-m flex items-center border border-[#c9a98f] text-[13px]">
                      <button aria-label="Decrease quantity" onClick={() => setQty(p.id, l.qty - 1)} className="grid h-7 w-7 place-items-center hover:bg-[#f4e5d8]"><Minus size={12} /></button>
                      <span className="w-7 text-center">{l.qty}</span>
                      <button aria-label="Increase quantity" onClick={() => setQty(p.id, l.qty + 1)} className="grid h-7 w-7 place-items-center hover:bg-[#f4e5d8]"><Plus size={12} /></button>
                    </div>
                    <p className="font-sans-m text-[14px] font-semibold text-[#2f1a0d]">{inr(p.price * l.qty)}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Drawer>
  );
}

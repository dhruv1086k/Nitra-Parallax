"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { getProduct } from "@/lib/data";
import BagDrawer from "./BagDrawer";
import WishlistDrawer from "./WishlistDrawer";

export type BagLine = { id: number; qty: number };
type Panel = "bag" | "wish" | null;

type Ctx = {
  bag: BagLine[];
  bagCount: number;
  bagTotal: number;
  wish: number[];
  addToBag: (id: number, name: string, qty?: number) => void;
  setQty: (id: number, qty: number) => void;
  removeFromBag: (id: number) => void;
  toggleWish: (id: number, name: string) => void;
  moveToBag: (id: number) => void;
  panel: Panel;
  openPanel: (p: Panel) => void;
  toast: (m: string) => void;
};
const S = createContext<Ctx>(null as unknown as Ctx);
export const useStore = () => useContext(S);

/* Older versions saved the bag as a flat list of ids (one entry per unit). */
function readBag(raw: string | null): BagLine[] {
  const v = JSON.parse(raw || "[]");
  if (!Array.isArray(v)) return [];
  const lines: BagLine[] = [];
  for (const x of v) {
    const id = typeof x === "number" ? x : x?.id;
    const qty = typeof x === "number" ? 1 : Number(x?.qty) || 1;
    if (!getProduct(id)) continue;
    const l = lines.find((b) => b.id === id);
    if (l) l.qty += qty;
    else lines.push({ id, qty });
  }
  return lines;
}

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<BagLine[]>([]);
  const [wish, setWish] = useState<number[]>([]);
  const [panel, setPanel] = useState<Panel>(null);
  const [msg, setMsg] = useState<{ text: string; key: number } | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    try {
      setBag(readBag(localStorage.getItem("Nitra-bag")));
      setWish((JSON.parse(localStorage.getItem("Nitra-wish") || "[]") as number[]).filter((id) => getProduct(id)));
    } catch {}
    setHydrated(true);
  }, []);
  useEffect(() => { if (hydrated) localStorage.setItem("Nitra-bag", JSON.stringify(bag)); }, [bag, hydrated]);
  useEffect(() => { if (hydrated) localStorage.setItem("Nitra-wish", JSON.stringify(wish)); }, [wish, hydrated]);

  // Lock page scroll while a drawer is open
  const lenis = useLenis();
  useEffect(() => {
    if (panel) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = panel ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panel, lenis]);

  const toast = useCallback((text: string) => {
    clearTimeout(timer.current);
    setMsg({ text, key: Date.now() });
    timer.current = setTimeout(() => setMsg(null), 2200);
  }, []);

  const addToBag = useCallback((id: number, name: string, qty = 1) => {
    setBag((b) => (b.some((l) => l.id === id) ? b.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l)) : [...b, { id, qty }]));
    toast(`${name} added to bag`);
  }, [toast]);

  const setQty = useCallback((id: number, qty: number) => {
    setBag((b) => (qty <= 0 ? b.filter((l) => l.id !== id) : b.map((l) => (l.id === id ? { ...l, qty: Math.min(qty, 10) } : l))));
  }, []);

  const removeFromBag = useCallback((id: number) => {
    setBag((b) => b.filter((l) => l.id !== id));
    const p = getProduct(id);
    if (p) toast(`${p.name} removed from bag`);
  }, [toast]);

  const toggleWish = useCallback((id: number, name: string) => {
    const has = wish.includes(id);
    setWish((w) => (has ? w.filter((x) => x !== id) : [...w, id]));
    toast(has ? `${name} removed from wishlist` : `${name} saved to wishlist`);
  }, [wish, toast]);

  const moveToBag = useCallback((id: number) => {
    const p = getProduct(id);
    if (!p) return;
    setWish((w) => w.filter((x) => x !== id));
    setBag((b) => (b.some((l) => l.id === id) ? b.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)) : [...b, { id, qty: 1 }]));
    toast(`${p.name} moved to bag`);
  }, [toast]);

  const bagCount = bag.reduce((n, l) => n + l.qty, 0);
  const bagTotal = bag.reduce((n, l) => n + (getProduct(l.id)?.price ?? 0) * l.qty, 0);

  const value = useMemo(
    () => ({ bag, bagCount, bagTotal, wish, addToBag, setQty, removeFromBag, toggleWish, moveToBag, panel, openPanel: setPanel, toast }),
    [bag, bagCount, bagTotal, wish, addToBag, setQty, removeFromBag, toggleWish, moveToBag, panel, toast],
  );

  return (
    <S.Provider value={value}>
      {children}
      <BagDrawer />
      <WishlistDrawer />
      <AnimatePresence>
        {msg && (
          <motion.div
            key={msg.key}
            role="status"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 z-[120] -translate-x-1/2 rounded-sm bg-[#4a2a14] px-5 py-3 text-[13px] text-[#fbefe4] shadow-xl font-sans-m"
          >
            {msg.text}
          </motion.div>
        )}
      </AnimatePresence>
    </S.Provider>
  );
}

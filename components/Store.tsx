"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Ctx = {
  bag: number[]; wish: number[];
  addToBag: (id: number, name: string) => void;
  toggleWish: (id: number, name: string) => void;
  toast: (m: string) => void;
};
const S = createContext<Ctx>(null as unknown as Ctx);
export const useStore = () => useContext(S);

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<number[]>([]);
  const [wish, setWish] = useState<number[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      setBag(JSON.parse(localStorage.getItem("Nitra-bag") || "[]"));
      setWish(JSON.parse(localStorage.getItem("Nitra-wish") || "[]"));
    } catch {}
  }, []);
  useEffect(() => { localStorage.setItem("Nitra-bag", JSON.stringify(bag)); }, [bag]);
  useEffect(() => { localStorage.setItem("Nitra-wish", JSON.stringify(wish)); }, [wish]);

  const toast = useCallback((m: string) => {
    setMsg(m);
    setTimeout(() => setMsg(null), 2200);
  }, []);
  const addToBag = (id: number, name: string) => { setBag((b) => [...b, id]); toast(`${name} added to bag`); };
  const toggleWish = (id: number, name: string) => {
    setWish((w) => {
      const has = w.includes(id);
      toast(has ? `${name} removed from wishlist` : `${name} saved to wishlist`);
      return has ? w.filter((x) => x !== id) : [...w, id];
    });
  };

  return (
    <S.Provider value={{ bag, wish, addToBag, toggleWish, toast }}>
      {children}
      <AnimatePresence>
        {msg && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-sm bg-[#4a2a14] px-5 py-3 text-[13px] text-[#fbefe4] shadow-xl font-sans-m"
          >
            {msg}
          </motion.div>
        )}
      </AnimatePresence>
    </S.Provider>
  );
}

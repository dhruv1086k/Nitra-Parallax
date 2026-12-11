"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  ChevronDown,
  Truck,
  BadgeCheck,
  RotateCcw,
  Menu,
  X,
} from "lucide-react";
import { useStore } from "./Store";
import { collections } from "@/lib/data";

const links = ["New Arrivals", "Necklaces", "Earrings", "Bangles", "Rings"];

export default function Header() {
  const { bag, wish, toast } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <>
      <div className="bg-[#f4e5d8] text-[11.5px] text-[#5b3b27] font-sans-m">
        <div className="mx-auto hidden max-w-[1200px] items-center justify-center gap-14 py-[7px] md:flex">
          <span className="flex items-center gap-2">
            <Truck size={13} />
            Complimentary delivery over ₹5,000
          </span>
          <span className="h-3 w-px bg-[#c9a98f]" />
          <span className="flex items-center gap-2">
            <BadgeCheck size={13} />
            Certified &amp; Hallmarked Jewellery
          </span>
          <span className="h-3 w-px bg-[#c9a98f]" />
          <span className="flex items-center gap-2">
            <RotateCcw size={13} />
            Easy Returns within 10 Days
          </span>
        </div>
        <p className="py-[7px] text-center md:hidden">
          Complimentary delivery over ₹5,000
        </p>
      </div>

      <header
        className={`sticky top-0 z-50 bg-[#fbf3ec]/95 backdrop-blur transition-shadow duration-500 ${scrolled ? "shadow-[0_6px_24px_-12px_rgba(90,50,20,0.35)]" : ""}`}
      >
        <div className="flex h-[58px] w-full items-center justify-between px-[7vw] md:px-[6vw] min-[1101px]:px-[7vw]">
          <button
            className="md:hidden"
            onClick={() => setMenu(true)}
            aria-label="Menu"
          >
            <Menu size={22} />
          </button>

          <a href="#" className="group flex items-center gap-2 leading-none">
            <Image
              src="/images/logo.webp"
              alt=""
              width={34}
              height={40}
              className="h-[40px] w-[34px] object-contain"
            />
            <span className="text-left">
              <span className="font-serif-c block font-bold text-[24px] tracking-[0.15em] text-[#3a2112]">
                NITRA
              </span>
              <span className="font-sans-m mt-1 block text-[7px] tracking-[0.3em] text-[#6b4a35]">
                JEWELS WITH A STORY
              </span>
            </span>
          </a>

          <nav className="font-sans-m hidden items-center gap-8 text-[13px] font-medium text-[#3a2112] md:flex">
            {links.map((l) => (
              <a key={l} href="#" className="link-u">
                {l}
              </a>
            ))}
            <div
              className="relative"
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
            >
              <button className="link-u flex items-center gap-1">
                Collections{" "}
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {open && (
                  <motion.ul
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.25 }}
                    className="absolute left-1/2 top-full w-52 -translate-x-1/2 border border-[#ecd9c8] bg-[#fdf8f3] py-2 shadow-xl"
                  >
                    {collections.map((c) => (
                      <li key={c}>
                        <a
                          href="#"
                          className="font-sans-m block px-5 py-2 text-[13px] transition-all hover:bg-[#f4e5d8] hover:pl-7"
                        >
                          {c}
                        </a>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
            <a href="#story" className="link-u">
              Our Story
            </a>
          </nav>

          <div className="flex items-center gap-4 text-[#3a2112]">
            <button
              className="icon-btn"
              aria-label="Search"
              onClick={() => setSearch(true)}
            >
              <Search size={18} />
            </button>
            <button
              className="icon-btn hidden sm:block"
              aria-label="Account"
              onClick={() => toast("Sign in is coming soon")}
            >
              <User size={18} />
            </button>
            <button
              className="icon-btn relative"
              aria-label="Wishlist"
              onClick={() => toast(`${wish.length} item(s) in your wishlist`)}
            >
              <Heart
                size={18}
                className={wish.length ? "fill-[#9a3a2a] text-[#9a3a2a]" : ""}
              />
            </button>
            <button
              className="icon-btn relative"
              aria-label="Bag"
              onClick={() => toast(`${bag.length} item(s) in your bag`)}
            >
              <ShoppingBag size={18} />
              <motion.span
                key={bag.length}
                initial={{ scale: 1.8 }}
                animate={{ scale: 1 }}
                className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-[#3a2112] text-[9px] text-white"
              >
                {bag.length}
              </motion.span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {search && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-[#2b170b]/60 backdrop-blur-sm"
            onClick={() => setSearch(false)}
          >
            <motion.div
              initial={{ y: -40 }}
              animate={{ y: 0 }}
              exit={{ y: -40 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#fbf3ec] px-6 py-10"
            >
              <form
                className="mx-auto flex max-w-2xl items-center gap-3 border-b border-[#3a2112] pb-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSearch(false);
                  toast(
                    q ? `Searching for “${q}”…` : "Type something to search",
                  );
                }}
              >
                <Search size={20} />
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search jhumkas, chokers, bridal sets…"
                  className="font-sans-m w-full bg-transparent text-xl outline-none placeholder:text-[#a58870]"
                />
                <button type="button" onClick={() => setSearch(false)}>
                  <X size={20} />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
        {menu && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.4 }}
            className="fixed inset-0 z-[95] bg-[#fbf3ec] p-8"
          >
            <button onClick={() => setMenu(false)} className="mb-8">
              <X size={24} />
            </button>
            <ul className="font-sans-m space-y-5 text-xl font-medium text-[#3a2112]">
              {[...links, "Collections", "Our Story"].map((l) => (
                <li key={l}>
                  <a href="#" onClick={() => setMenu(false)}>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

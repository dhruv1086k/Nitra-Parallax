"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLenis } from "lenis/react";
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
import { collections, inr, searchProducts, shopHref } from "@/lib/data";
import SafeImg from "./SafeImg";

const links = [
  { label: "Shop All", href: "/shop" },
  { label: "New Arrivals", href: shopHref({ new: "1" }) },
  { label: "Necklaces", href: shopHref({ category: "Necklaces" }) },
  { label: "Earrings", href: shopHref({ category: "Earrings" }) },
  { label: "Bangles", href: shopHref({ category: "Bangles" }) },
  { label: "Rings", href: shopHref({ category: "Rings" }) },
];
const popular = ["Jhumkas", "Bridal", "Kundan", "Temple", "Pearl"];

export default function Header() {
  const { bagCount, wish, toast, openPanel } = useStore();
  const router = useRouter();
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");

  const suggestions = useMemo(
    () => (q.trim() ? searchProducts(q).slice(0, 5) : []),
    [q],
  );
  const goSearch = (term: string) => {
    setSearch(false);
    router.push(term.trim() ? shopHref({ q: term.trim() }) : "/shop");
  };
  useEffect(() => {
    if (search || menu) lenis?.stop();
    else lenis?.start();
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && (setSearch(false), setMenu(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [search, menu, lenis]);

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

          <Link
            href="/"
            aria-label="Nitra home"
            className="group flex items-center gap-2 leading-none"
          >
            <Image
              src="/images/logo.png"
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
          </Link>

          <nav className="font-sans-m hidden items-center gap-5 text-[13px] lg:gap-8 font-medium text-[#3a2112] md:flex">
            {links.map((l) => (
              <Link key={l.label} href={l.href} className="link-u">
                {l.label}
              </Link>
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
                        <Link
                          href={shopHref({ collection: c })}
                          onClick={() => setOpen(false)}
                          className="font-sans-m block px-5 py-2 text-[13px] transition-all hover:bg-[#f4e5d8] hover:pl-7"
                        >
                          {c}
                        </Link>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
            <Link href="/#story" className="link-u">
              Our Story
            </Link>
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
              onClick={() => openPanel("wish")}
            >
              <Heart
                size={18}
                className={wish.length ? "fill-[#9a3a2a] text-[#9a3a2a]" : ""}
              />
              {wish.length > 0 && (
                <motion.span
                  key={wish.length}
                  initial={{ scale: 1.8 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-[#9a3a2a] text-[9px] text-white"
                >
                  {wish.length}
                </motion.span>
              )}
            </button>
            <button
              className="icon-btn relative"
              aria-label="Bag"
              onClick={() => openPanel("bag")}
            >
              <ShoppingBag size={18} />
              <motion.span
                key={bagCount}
                initial={{ scale: 1.8 }}
                animate={{ scale: 1 }}
                className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-[#3a2112] text-[9px] text-white"
              >
                {bagCount}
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
                  goSearch(q);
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
                <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => setSearch(false)}
                >
                  <X size={20} />
                </button>
              </form>
              <div className="font-sans-m mx-auto mt-5 max-w-2xl">
                {!q.trim() ? (
                  <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#6b4a35]">
                    <span className="mr-1">Popular:</span>
                    {popular.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => goSearch(t)}
                        className="rounded-full border border-[#d9bfa8] px-3 py-1 text-[#3a2112] transition hover:border-[#3a2112]"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                ) : suggestions.length ? (
                  <>
                    <ul className="divide-y divide-[#ecd9c8]">
                      {suggestions.map((p) => (
                        <li key={p.id}>
                          <button
                            type="button"
                            onClick={() => goSearch(p.name)}
                            className="flex w-full items-center gap-4 py-2.5 text-left transition hover:bg-[#f4e5d8]"
                          >
                            <span className="h-12 w-10 shrink-0 overflow-hidden rounded-[4px] bg-[#e8cdb6]">
                              <SafeImg
                                src={p.img}
                                alt=""
                                className="h-full w-full object-cover"
                              />
                            </span>
                            <span className="flex-1">
                              <span className="font-heading block text-[15px] text-[#2f1a0d]">
                                {p.name}
                              </span>
                              <span className="block text-[11.5px] text-[#8a6c58]">
                                {p.sub}
                              </span>
                            </span>
                            <span className="text-[13px] font-semibold text-[#2f1a0d]">
                              {inr(p.price)}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => goSearch(q)}
                      className="link-u mt-4 text-[13px] text-[#9a5a1e]"
                    >
                      See all results for “{q.trim()}”
                    </button>
                  </>
                ) : (
                  <p className="text-[13px] text-[#8a6c58]">
                    No pieces match “{q.trim()}”. Try “jhumkas”, “kundan” or
                    “bridal”.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
        {menu && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.4 }}
            data-lenis-prevent
            className="fixed inset-0 z-[95] overflow-y-auto bg-[#fbf3ec] p-8"
          >
            <button onClick={() => setMenu(false)} className="mb-8">
              <X size={24} />
            </button>
            <ul className="font-sans-m space-y-5 text-xl font-medium text-[#3a2112]">
              {[...links, { label: "Our Story", href: "/#story" }].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} onClick={() => setMenu(false)}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <p className="mb-3 text-[12px] tracking-[0.18em] text-[#8a6c58]">
                  COLLECTIONS
                </p>
                <ul className="space-y-3 text-[16px] font-normal">
                  {collections.map((c) => (
                    <li key={c}>
                      <Link
                        href={shopHref({ collection: c })}
                        onClick={() => setMenu(false)}
                      >
                        {c}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

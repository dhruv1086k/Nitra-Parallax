"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Search, SlidersHorizontal, X } from "lucide-react";
import {
  collections, priceBands, products, searchProducts, shopCategories, shopOccasions, type Product,
} from "@/lib/data";
import { useStore } from "./Store";
import ProductCard from "./ProductCard";
import QuickView from "./QuickView";
import HeadingLotus from "./HeadingLotus";
import Drawer from "./Drawer";

const sorts = [
  { id: "featured", label: "Featured" },
  { id: "new", label: "Newest first" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name: A to Z" },
];

/* Category names coming from the home page / older links */
const alias: Record<string, string> = { "Bridal": "Bridal Sets", "Fine": "Fine Jewellery", "Necklace": "Necklaces", "Earring": "Earrings", "Ring": "Rings", "Bangle": "Bangles", "Choker": "Chokers", "Jhumka": "Jhumkas" };
const ci = (list: string[], v: string | null) => {
  if (!v) return null;
  const n = alias[v] ?? v;
  return list.find((x) => x.toLowerCase() === n.toLowerCase()) ?? null;
};

export default function ShopClient() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { wish } = useStore();

  const category = ci(shopCategories, params.get("category"));
  const occasion = ci(shopOccasions, params.get("occasion"));
  const collection = ci(collections, params.get("collection"));
  const price = priceBands.find((b) => b.id === params.get("price")) ?? null;
  const sort = sorts.some((s) => s.id === params.get("sort")) ? params.get("sort")! : "featured";
  const onlyNew = params.get("new") === "1";
  const wishView = params.get("view") === "wishlist";
  const q = params.get("q") ?? "";

  const [text, setText] = useState(q);
  const [quick, setQuick] = useState<Product | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const closeQuick = useCallback(() => setQuick(null), []);

  // Keep the search box in step with the URL (e.g. a search made from the header)
  useEffect(() => setText((t) => (t.trim() === q ? t : q)), [q]);

  const update = useCallback((changes: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(changes)) {
      if (v === null || v === "") next.delete(k);
      else next.set(k, v);
    }
    const s = next.toString();
    router.replace(s ? `${pathname}?${s}` : pathname, { scroll: false });
  }, [params, pathname, router]);

  // Debounced search-as-you-type
  useEffect(() => {
    if (text.trim() === q) return;
    const t = setTimeout(() => update({ q: text.trim() || null }), 300);
    return () => clearTimeout(t);
  }, [text, q, update]);

  const results = useMemo(() => {
    let list = searchProducts(q);
    if (wishView) list = list.filter((p) => wish.includes(p.id));
    if (category) list = list.filter((p) => p.categories.includes(category));
    if (occasion) list = list.filter((p) => p.occasions.includes(occasion));
    if (collection) list = list.filter((p) => p.collections.includes(collection));
    if (price) list = list.filter((p) => p.price >= price.min && p.price <= price.max);
    if (onlyNew) list = list.filter((p) => p.isNew);
    const out = [...list];
    if (sort === "new") out.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew) || b.id - a.id);
    if (sort === "price-asc") out.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") out.sort((a, b) => b.price - a.price);
    if (sort === "name") out.sort((a, b) => a.name.localeCompare(b.name));
    return out;
  }, [q, wishView, wish, category, occasion, collection, price, onlyNew, sort]);

  const title = wishView ? "Your Wishlist" : onlyNew ? "New Arrivals" : category ?? collection ?? (occasion ? `For ${occasion}` : "All Jewellery");
  const active = [
    q && { key: "q", label: `“${q}”` },
    category && { key: "category", label: category },
    occasion && { key: "occasion", label: occasion },
    collection && { key: "collection", label: collection },
    price && { key: "price", label: price.label },
    onlyNew && { key: "new", label: "New arrivals" },
    wishView && { key: "view", label: "Wishlist" },
  ].filter(Boolean) as { key: string; label: string }[];
  const clearAll = () => { setText(""); router.replace(pathname, { scroll: false }); };

  const filters = (
    <div className="font-sans-m space-y-7 text-[13px] text-[#3a2112]">
      <FilterGroup title="Category" options={shopCategories} value={category} onChange={(v) => update({ category: v })} />
      <FilterGroup title="Occasion" options={shopOccasions} value={occasion} onChange={(v) => update({ occasion: v })} />
      <FilterGroup title="Collection" options={collections} value={collection} onChange={(v) => update({ collection: v })} />
      <FilterGroup
        title="Price" options={priceBands.map((b) => b.label)} value={price?.label ?? null}
        onChange={(v) => update({ price: priceBands.find((b) => b.label === v)?.id ?? null })}
      />
      <div className="space-y-2.5 border-t border-[#ecd9c8] pt-5">
        <Toggle label="New arrivals only" on={onlyNew} onChange={(on) => update({ new: on ? "1" : null })} />
        <Toggle label={`Wishlist only (${wish.length})`} on={wishView} onChange={(on) => update({ view: on ? "wishlist" : null })} />
      </div>
    </div>
  );

  return (
    <>
      {/* Page heading */}
      <section className="border-b border-[#ecd9c8] bg-[#f6e8dc]">
        <div className="mx-auto max-w-[1400px] px-5 pb-9 pt-7 text-center">
          <nav aria-label="Breadcrumb" className="font-sans-m text-left text-[11.5px] text-[#8a6c58]">
            <Link href="/" className="hover:text-[#3a2112]">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/shop" className="hover:text-[#3a2112]">Shop</Link>
            {title !== "All Jewellery" && (<><span className="mx-2">/</span><span className="text-[#3a2112]">{title}</span></>)}
          </nav>
          <div className="mt-3 flex justify-center"><HeadingLotus /></div>
          <div className="flex items-center justify-center gap-5">
            <span className="h-px w-10 bg-[#c9a070] sm:w-16" />
            <h1 className="font-heading text-[30px] text-[#2f1a0d] sm:text-[38px]">
              {wishView ? <>Your <em className="text-[#9a5a1e]">Wishlist</em></> : title === "All Jewellery" ? <>The Nitra <em className="text-[#9a5a1e]">Shop</em></> : title}
            </h1>
            <span className="h-px w-10 bg-[#c9a070] sm:w-16" />
          </div>
          <p className="font-heading-italic mt-2 text-[17px] text-[#8a6c58] sm:text-[19px]">
            Heirloom pieces, made to be worn and handed down.
          </p>
        </div>
      </section>

      {/* Category chips */}
      <div className="no-scrollbar mx-auto flex max-w-[1400px] gap-2 overflow-x-auto px-5 py-5">
        {[null, ...shopCategories].map((c) => {
          const on = c === category;
          return (
            <button
              key={c ?? "all"}
              onClick={() => update({ category: c })}
              className={`font-sans-m shrink-0 rounded-full border px-4 py-1.5 text-[12.5px] transition ${on ? "border-[#3a2112] bg-[#3a2112] text-[#fff4e8]" : "border-[#d9bfa8] text-[#3a2112] hover:border-[#3a2112]"}`}
            >
              {c ?? "All"}
            </button>
          );
        })}
      </div>

      <section className="mx-auto grid max-w-[1400px] gap-8 px-5 pb-20 lg:grid-cols-[230px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-[80px]">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-heading text-[18px] text-[#2f1a0d]">Filter</h2>
              {active.length > 0 && <button onClick={clearAll} className="font-sans-m text-[12px] text-[#9a5a1e] underline underline-offset-2">Clear all</button>}
            </div>
            {filters}
          </div>
        </aside>

        <div>
          {/* Toolbar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="flex flex-1 items-center gap-2 border-b border-[#a88c76] pb-2">
              <Search size={16} className="text-[#6b4a35]" />
              <span className="sr-only">Search products</span>
              <input
                type="search" value={text} onChange={(e) => setText(e.target.value)}
                placeholder="Search jhumkas, chokers, bridal sets…"
                className="font-sans-m w-full bg-transparent text-[14px] outline-none placeholder:text-[#a58870] [&::-webkit-search-cancel-button]:hidden"
              />
              {text && <button type="button" aria-label="Clear search" onClick={() => setText("")}><X size={15} /></button>}
            </label>
            <div className="flex items-center gap-3">
              <button onClick={() => setFiltersOpen(true)} className="font-sans-m flex items-center gap-2 border border-[#a88c76] px-3 py-2 text-[12.5px] lg:hidden">
                <SlidersHorizontal size={14} /> Filters{active.length ? ` (${active.length})` : ""}
              </button>
              <label className="font-sans-m flex items-center gap-2 text-[12.5px] text-[#6b4a35]">
                <span className="hidden sm:inline">Sort</span>
                <select
                  value={sort} onChange={(e) => update({ sort: e.target.value === "featured" ? null : e.target.value })}
                  className="border border-[#a88c76] bg-[#fbf3ec] px-2 py-2 text-[12.5px] text-[#3a2112] outline-none"
                >
                  {sorts.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
              </label>
            </div>
          </div>

          <div className="font-sans-m mt-4 flex flex-wrap items-center gap-2 text-[12px] text-[#6b4a35]">
            <span>{results.length} {results.length === 1 ? "piece" : "pieces"}</span>
            {active.map((a) => (
              <button
                key={a.key}
                onClick={() => { if (a.key === "q") setText(""); update({ [a.key]: null }); }}
                className="flex items-center gap-1 rounded-full bg-[#f4e5d8] px-3 py-1 text-[#3a2112] hover:bg-[#ecd9c8]"
              >
                {a.label} <X size={11} />
              </button>
            ))}
          </div>

          {results.length ? (
            <motion.div layout className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {results.map((p) => (
                  <motion.div
                    key={p.id} layout
                    initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ProductCard p={p} onQuickView={setQuick} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-16 flex flex-col items-center text-center">
              {wishView ? <Heart size={34} strokeWidth={1.2} className="text-[#bd8739]" /> : <Search size={34} strokeWidth={1.2} className="text-[#bd8739]" />}
              <p className="font-heading mt-4 text-[22px] text-[#2f1a0d]">
                {wishView && wish.length === 0 ? "Your wishlist is empty" : "No pieces match these filters"}
              </p>
              <p className="font-sans-m mt-1 max-w-sm text-[13px] text-[#8a6c58]">
                {wishView && wish.length === 0 ? "Tap the heart on any piece to save it here." : "Try a different word, or clear the filters to see the full collection."}
              </p>
              <button onClick={clearAll} className="btn-outline mt-6">Show all jewellery</button>
            </div>
          )}
        </div>
      </section>

      <Drawer
        open={filtersOpen} onClose={() => setFiltersOpen(false)} title="Filters" count={active.length}
        footer={
          <div className="flex gap-3">
            <button onClick={clearAll} className="btn-outline flex-1 justify-center">Clear all</button>
            <button onClick={() => setFiltersOpen(false)} className="btn-solid flex-1 justify-center">Show {results.length}</button>
          </div>
        }
      >
        {filters}
      </Drawer>

      <QuickView p={quick} onClose={closeQuick} />
    </>
  );
}

function FilterGroup({ title, options, value, onChange }: { title: string; options: string[]; value: string | null; onChange: (v: string | null) => void }) {
  return (
    <fieldset>
      <legend className="font-heading mb-3 text-[15px] text-[#2f1a0d]">{title}</legend>
      <ul className="space-y-2">
        {options.map((o) => {
          const on = o === value;
          return (
            <li key={o}>
              <button onClick={() => onChange(on ? null : o)} aria-pressed={on} className="group flex w-full items-center gap-2.5 text-left">
                <span className={`grid h-[15px] w-[15px] place-items-center rounded-full border transition ${on ? "border-[#3a2112]" : "border-[#b89a82] group-hover:border-[#3a2112]"}`}>
                  {on && <span className="h-[7px] w-[7px] rounded-full bg-[#3a2112]" />}
                </span>
                <span className={on ? "font-medium text-[#2f1a0d]" : "text-[#5b3b27] group-hover:text-[#2f1a0d]"}>{o}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}

function Toggle({ label, on, onChange }: { label: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button onClick={() => onChange(!on)} role="switch" aria-checked={on} className="flex w-full items-center justify-between">
      <span>{label}</span>
      <span className={`relative h-[18px] w-8 rounded-full transition ${on ? "bg-[#8a4b1c]" : "bg-[#d9bfa8]"}`}>
        <span className={`absolute top-[2px] h-[14px] w-[14px] rounded-full bg-white transition-all ${on ? "left-[16px]" : "left-[2px]"}`} />
      </span>
    </button>
  );
}

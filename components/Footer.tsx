"use client";
import {
  Instagram,
  Facebook,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import Reveal from "./Reveal";
import { shopHref } from "@/lib/data";

const hrefs: Record<string, string> = {
  "Shop All": "/shop",
  "New Arrivals": shopHref({ new: "1" }),
  Necklaces: shopHref({ category: "Necklaces" }),
  Earrings: shopHref({ category: "Earrings" }),
  Bangles: shopHref({ category: "Bangles" }),
  Rings: shopHref({ category: "Rings" }),
  "Bridal Sets": shopHref({ category: "Bridal Sets" }),
  "Our Story": "/#story",
};

const cols = [
  {
    h: "Shop",
    l: [
      "Shop All",
      "New Arrivals",
      "Necklaces",
      "Earrings",
      "Bangles",
      "Rings",
      "Bridal Sets",
    ],
  },
  {
    h: "Help",
    l: [
      "Track Order",
      "Shipping & Delivery",
      "Returns & Exchange",
      "Jewellery Care",
      "FAQs",
    ],
  },
  {
    h: "Nitra",
    l: ["Our Story", "Craftsmanship", "Hallmark & Certification", "Contact Us"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#2b170b] text-[#e9d3bd]">
      <Reveal className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr]">
        <div>
          <p className="font-serif-c text-[26px] tracking-[0.32em] text-[#fbefe4]">
            NITRA
          </p>
          <p className="font-sans-m mt-1 text-[8px] tracking-[0.3em] text-[#c9a98f]">
            JEWELS WITH A STORY
          </p>
          <p className="font-sans-m mt-5 max-w-[250px] text-[12px] leading-relaxed text-[#cdb199]">
            Indian artistry, held close. Heirloom-inspired jewellery made to be
            worn, loved and passed on.
          </p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Facebook, Youtube].map((I, n) => (
              <a
                key={n}
                href="#"
                aria-label="Social"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#6b4a35] transition hover:-translate-y-1 hover:border-[#e9c79c] hover:bg-[#e9c79c] hover:text-[#2b170b]"
              >
                <I size={15} />
              </a>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <h4 className="font-heading mb-4 text-[12px] tracking-[0.22em] text-[#fbefe4]">
              {c.h.toUpperCase()}
            </h4>
            <ul className="font-sans-m space-y-2.5 text-[12.5px]">
              {c.l.map((x) => (
                <li key={x}>
                  <Link
                    href={hrefs[x] ?? "#"}
                    className="inline-block transition-all hover:translate-x-1 hover:text-white"
                  >
                    {x}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="font-sans-m space-y-3 text-[12.5px]">
          <h4 className="font-heading mb-4 text-[12px] tracking-[0.22em] text-[#fbefe4]">
            VISIT & CONNECT
          </h4>
          <p className="flex gap-3">
            <MapPin size={15} className="mt-0.5 shrink-0" />
            Jewellery House, Mall Road, Kanpur, Uttar Pradesh
          </p>
          <p className="flex gap-3">
            <Phone size={15} />
            +91 98765 43210
          </p>
          <p className="flex gap-3">
            <Mail size={15} />
            care@Nitra.in
          </p>
        </div>
      </Reveal>
      <div className="border-t border-[#47291a]">
        <div className="font-sans-m mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 px-6 py-5 text-[11px] text-[#a78b74] md:flex-row">
          <p>© {new Date().getFullYear()} Nitra Jewels. All rights reserved.</p>
          <p className="flex gap-5">
            <a href="#" className="hover:text-white">
              Privacy
            </a>
            <a href="#" className="hover:text-white">
              Terms
            </a>
            <a href="#" className="hover:text-white">
              Shipping Policy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

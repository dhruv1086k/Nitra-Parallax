"use client";
import Image from "next/image";
import Reveal from "./Reveal";

const items = [
  {
    img: "/images/trust-quality.webp",
    t: "Certified Quality",
    s: "Hallmarked & trusted",
  },
  {
    img: "/images/trust-artistry.webp",
    t: "Indian Artistry",
    s: "Inspired by tradition",
  },
  {
    img: "/images/trust-delivery.webp",
    t: "Thoughtful Delivery",
    s: "Carefully packed, with love",
  },
  { img: "/images/trust-returns.webp", t: "Easy Returns", s: "Within 10 days" },
];

export default function TrustBar() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-10 md:py-12">
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-6 lg:grid-cols-4 lg:gap-0">
        {items.map(({ img, t, s }, n) => (
          <Reveal
            key={t}
            delay={n * 0.1}
            className={`group flex flex-col items-center gap-3 px-1 text-center sm:min-h-[88px] sm:flex-row sm:justify-start sm:gap-4 sm:px-5 sm:text-left lg:justify-center lg:px-6 ${n < 3 ? "lg:border-r lg:border-[#e2cdb9]" : ""}`}
          >
            <Image
              src={img}
              alt=""
              width={76}
              height={76}
              className="h-[64px] w-[64px] shrink-0 object-contain sm:h-[72px] sm:w-[72px] transition-transform duration-500 group-hover:-translate-y-1"
            />
            <div className="min-w-0">
              <p className="font-sans-m text-[12.5px] font-semibold text-[#2f1a0d]">
                {t}
              </p>
              <p className="font-sans-m mt-1 text-[10.5px] leading-snug text-[#8a6c58]">
                {s}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

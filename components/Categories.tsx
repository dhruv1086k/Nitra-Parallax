"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { categories, shopHref } from "@/lib/data";

const MotionLink = motion.create(Link);
import SafeImg from "./SafeImg";

const pts = Array.from({ length: 160 }, (_, k) => {
  const a = (k / 160) * Math.PI * 2;
  const r = 46 + 3.2 * Math.cos(a * 10);
  return `${(50 + r * Math.cos(a)).toFixed(2)}% ${(50 + r * Math.sin(a)).toFixed(2)}%`;
}).join(",");
const clip = `polygon(${pts})`;

export default function Categories() {
  return (
    <section
      id="categories"
      className="mx-auto max-w-[1400px] px-5 pb-12 pt-10"
    >
      <div className="grid grid-cols-3 gap-y-8 sm:grid-cols-4 lg:grid-cols-7">
        {categories.map((c, n) => (
          <MotionLink
            key={c.name}
            href={shopHref({ category: c.name })}
            className="group flex flex-col items-center"
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.7,
              delay: n * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="relative h-[112px] w-[112px] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-[4deg] sm:h-[136px] sm:w-[136px] lg:h-[160px] lg:w-[160px]">
              <div
                className="absolute inset-0 bg-gradient-to-br from-[#f3dccb] to-[#efd2bd] shadow-lg"
                style={{ clipPath: clip }}
              />
              <div
                className="absolute inset-[9px] overflow-hidden bg-[#fbeee3]"
                style={{ clipPath: clip }}
              >
                <SafeImg
                  src={c.img}
                  alt={c.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>
            <span className="font-sans-m mt-4 text-[16px] font-medium text-[#3a2112] sm:text-[17px]">
              {c.name}
            </span>
          </MotionLink>
        ))}
      </div>
    </section>
  );
}

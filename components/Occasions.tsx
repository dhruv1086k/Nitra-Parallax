"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Flower2 } from "lucide-react";
import { occasions, shopHref } from "@/lib/data";

const MotionLink = motion.create(Link);
import SafeImg from "./SafeImg";
import Reveal from "./Reveal";
import HeadingLotus from "./HeadingLotus";

export default function Occasions() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-14">
      <Reveal className="mb-9 flex flex-col items-center text-center">
        <HeadingLotus />
        {/* <Flower2 size={34} strokeWidth={1.1} className="mb-3 text-[#bd8739]" /> */}
        <div className="flex items-center justify-center gap-5 sm:gap-8">
          <span className="h-px w-12 bg-[#bd8739] sm:w-24" />
          <h2 className="font-heading text-[22px] tracking-[0.2em] text-[#3a2112] sm:text-[28px]">
            SHOP BY OCCASION
          </h2>
          <span className="h-px w-12 bg-[#bd8739] sm:w-24" />
        </div>
        <p className="font-heading-italic mt-3 text-[17px] text-[#8a6c58] sm:text-[20px]">
          Find the perfect piece for life’s most beautiful moments.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {occasions.map((o, n) => (
          <MotionLink
            key={o.name}
            href={shopHref({ occasion: o.name })}
            className="group relative block h-[340px] overflow-hidden border border-[#bd8739] bg-gradient-to-br from-[#f1d9c6] to-[#e4bf9f] p-[3px] shadow-[0_8px_24px_rgba(71,39,14,0.08)] sm:h-[370px]"
            style={{ borderRadius: "48% 48% 14px 14px / 24% 24% 14px 14px" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: n * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -4 }}
          >
            <div
              className="relative h-full w-full overflow-hidden border border-[#f3dfbd]/80"
              style={{ borderRadius: "inherit" }}
            >
              <SafeImg
                src={o.img}
                alt={o.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#32170b]/85 via-[#32170b]/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 pb-5 pt-12 sm:px-6 sm:pb-6">
                <p className="font-heading text-[22px] text-[#fff8ef] sm:text-[25px]">
                  {o.name}
                </p>
                <span className="grid h-11 w-11 place-items-center rounded-full border border-[#fff2de]/85 text-[#fff8ef] transition-all duration-300 group-hover:bg-[#fff2de] group-hover:text-[#5b3219]">
                  <ArrowRight size={18} strokeWidth={1.4} />
                </span>
              </div>
            </div>
          </MotionLink>
        ))}
      </div>
    </section>
  );
}

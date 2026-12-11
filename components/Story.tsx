"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SafeImg from "./SafeImg";

export default function Story() {
  return (
    <section
      id="story"
      className="relative h-[320px] overflow-hidden bg-gradient-to-r from-[#8a6a4a] to-[#e8c79c] md:h-[310px]"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <SafeImg
          src="/images/story.webp"
          alt="Our story"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#6b4a2c]/85 via-[#6b4a2c]/40 to-transparent" />
      <div className="relative mx-auto flex h-full max-w-[1200px] items-center px-6 py-8 lg:pl-[122px]">
        <motion.div
          className="max-w-[300px] text-[#fff4e8]"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-sans-m text-[9px] tracking-[0.3em]">OUR STORY</p>
          <h2 className="font-heading-italic mt-3 text-[32px] leading-[1.1]">
            A Legacy in
            <br />
            &nbsp;Every Detail.
          </h2>
          <p className="font-sans-m mt-3 text-[11.5px] leading-[1.6] text-[#f6e3cf]">
            Rooted in Indian craftsmanship, every Nitra piece carries forward a
            heritage of artistry, patience and meaning.
          </p>
          <a
            href="#"
            className="font-sans-m group mt-4 inline-flex items-center gap-2 border border-[#fff4e8]/80 px-5 py-2 text-[12px] transition hover:bg-[#fff4e8] hover:text-[#4a2a14]"
          >
            Our Story{" "}
            <ArrowRight
              size={13}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

"use client";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "./Reveal";
import { useStore } from "./Store";
import HeadingLotus from "./HeadingLotus";

/* The one extra section: the Nitra Circle newsletter / early access */
export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const { toast } = useStore();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email))
      return toast("Please enter a valid email address");
    setDone(true);
    toast("Welcome to the Nitra Circle ✨");
  };

  return (
    <section className="bg-gradient-to-b from-[#f6e6d9] to-[#f1dccb] px-5 py-14">
      <Reveal className="mx-auto max-w-[560px] text-center">
        <div className="flex justify-center">
          <HeadingLotus />
        </div>
        <p className="font-sans-m text-[9.5px] tracking-[0.3em] text-[#4a2e1c]">
          THE NITRA CIRCLE
        </p>
        <h2 className="font-heading mt-3 text-[34px] leading-tight text-[#2f1a0d]">
          Stories, <em className="text-[#9a5a1e]">delivered softly.</em>
        </h2>
        <p className="font-sans-m mt-3 text-[12.5px] leading-relaxed text-[#5b3b27]">
          Be the first to see new heirloom collections, festive edits and
          private previews. Plus 10% off your first piece.
        </p>
        <form
          onSubmit={submit}
          className="mx-auto mt-7 flex max-w-[460px] border border-[#8a5a35] bg-[#fdf6ef] transition focus-within:shadow-[0_0_0_4px_rgba(154,90,30,0.15)]"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={done}
            placeholder="Your email address"
            className="font-sans-m w-full bg-transparent px-4 py-3 text-[13px] outline-none placeholder:text-[#a58870]"
          />
          <button className="group flex items-center gap-2 bg-[#8a4b1c] px-5 text-[12px] tracking-wider text-white transition hover:bg-[#6d3912] font-sans-m">
            {done ? (
              <>
                <Check size={14} /> JOINED
              </>
            ) : (
              <>
                JOIN{" "}
                <ArrowRight
                  size={13}
                  className="transition-transform group-hover:translate-x-1"
                />
              </>
            )}
          </button>
        </form>
      </Reveal>
    </section>
  );
}

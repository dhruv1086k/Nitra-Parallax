"use client";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

/* Right-hand slide-in panel shared by the bag and the wishlist. */
export default function Drawer({
  open, onClose, title, count, children, footer,
}: {
  open: boolean; onClose: () => void; title: string; count: number;
  children: React.ReactNode; footer?: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[110]"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-[#2b170b]/55 backdrop-blur-[2px]" onClick={onClose} />
          <motion.aside
            role="dialog" aria-modal="true" aria-label={title}
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[420px] flex-col bg-[#fbf3ec] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#ecd9c8] px-6 py-5">
              <h2 className="font-heading text-[22px] text-[#2f1a0d]">
                {title} <span className="font-sans-m text-[13px] text-[#8a6c58]">({count})</span>
              </h2>
              <button onClick={onClose} aria-label="Close" className="icon-btn text-[#3a2112]"><X size={20} /></button>
            </div>
            <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-6 py-4">{children}</div>
            {footer && <div className="border-t border-[#ecd9c8] bg-[#f6e8dc] px-6 py-5">{footer}</div>}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

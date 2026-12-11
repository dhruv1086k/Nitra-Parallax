import { Suspense } from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ShopClient from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Shop — Nitra",
  description: "Shop necklaces, jhumkas, chokers, bangles, rings and bridal sets from Nitra.",
};

export default function ShopPage() {
  return (
    <main>
      <Header />
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <ShopClient />
      </Suspense>
      <Footer />
    </main>
  );
}

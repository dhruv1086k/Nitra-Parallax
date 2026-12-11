import type { Metadata } from "next";
import { Cormorant_Garamond, Fraunces, Poppins } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";
import StoreProvider from "@/components/Store";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-serif" });
const sans = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-sans" });
const heading = Fraunces({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-heading" });
const headingItalic = localFont({
  src: "../public/fonts/Mileast Italic.otf",
  weight: "400",
  style: "italic",
  variable: "--font-heading-italic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nitra — Jewels with a Story",
  description: "Indian heirloom-inspired jewellery. Certified, hallmarked and made with love.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${heading.variable} ${headingItalic.variable}`}>
      <body>
        <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
          <StoreProvider>{children}</StoreProvider>
        </ReactLenis>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Gochi_Hand, Marcellus, Newsreader, Schibsted_Grotesk } from "next/font/google";
import "lenis/dist/lenis.css";
import "swiper/css";
import "swiper/css/effect-fade";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollMotion from "@/components/ScrollMotion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const body = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-body" });
const classic = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-classic-fallback" });
const accent = Newsreader({ subsets: ["latin"], style: "italic", variable: "--font-accent" });
const hand = Gochi_Hand({ subsets: ["latin"], weight: "400", variable: "--font-hand" });

export const metadata: Metadata = {
  title: "Donat Bahagia: Semua Wajib Bahagia",
  description: "Donat khas Indonesia dengan 70 varian rasa, dibuat dari hati para pengrajin bahagia.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${body.variable} ${classic.variable} ${accent.variable} ${hand.variable} antialiased`}>
        <SmoothScroll />
        <Header />
        {children}
        <Footer />
        <ScrollMotion />
      </body>
    </html>
  );
}

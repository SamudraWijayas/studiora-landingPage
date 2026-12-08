import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Pricing from "@/components/Pricing";
import { CTA, Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Paket & Harga | Studiora",
  description:
    "Paket langganan Studiora: Free trial 30 hari, Starter Rp199.000, Standard Rp399.000, Premium Rp699.000 per 30 hari. Tanpa biaya tersembunyi.",
};

export default function PaketPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Features from "@/components/Features";
import { CTA, Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Fitur | Studiora",
  description:
    "Absensi QR/RFID, penagihan SPP, ujian online (CBT), kantin cashless, rapor digital, portal orang tua, dan integrasi Dapodik — semua dalam satu sistem.",
};

export default function FiturPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">

        <Features />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

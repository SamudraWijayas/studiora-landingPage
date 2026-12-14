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
        <section className="border-b border-slate-100 bg-gradient-to-b from-primary-50 to-white py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary-600">
              Fitur
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Semua modul yang dibutuhkan sekolah
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Dari bangku kelas hingga kantin dan kantor yayasan — satu sistem,
              satu data, tanpa aplikasi tambahan.
            </p>
          </div>
        </section>

        <Features showCategories />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

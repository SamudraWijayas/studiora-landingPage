"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import Reveal from "./Reveal";
import { WHATSAPP_URL } from "@/lib/site";

const tiers = [
  {
    name: "Free (Trial)",
    tagline: "Uji coba gratis 30 hari",
    monthly: "Rp0",
    yearly: "Rp0",
    yearlyNote: "/30 hari",
    duration: "Maksimal 50 siswa • 30 hari",
    features: [
      "Limit hingga 50 siswa",
      "Manajemen Siswa & Kelas",
      "Manajemen Jadwal",
      "Sistem Absensi & QR",
    ],
    cta: "Mulai Gratis",
    highlighted: false,
    free: true,
  },
  {
    name: "Starter Plan",
    tagline: "Untuk sekolah yang baru mulai",
    monthly: "Rp199.000",
    yearly: "Rp1.990.000",
    yearlyNote: "/tahun",
    duration: "Maksimal 100 siswa • 30 hari",
    features: [
      "Limit hingga 100 siswa",
      "Manajemen Siswa, Kelas & Jadwal",
      "Sistem Absensi (Manual)",
      "Pembayaran Manual",
      "Jurnal Mengajar",
      "Perangkat Ajar (RPP)",
    ],
    cta: "Pilih Starter",
    highlighted: false,
    free: false,
  },
  {
    name: "Standard Plan",
    tagline: "Paling populer untuk yayasan berkembang",
    monthly: "Rp399.000",
    yearly: "Rp2.500.000",
    yearlyNote: "/tahun",
    duration: "Maksimal 200 siswa • 30 hari",
    features: [
      "Limit hingga 200 siswa",
      "Semua fitur Starter Plan",
      "Sistem Absensi (QR + Manual)",
      "Rapor Akademik Digital",
      "Sistem Penagihan (SPP)",
      "Manajemen Kantin (Merchant)",
      "Acara Kalender Sekolah",
    ],
    cta: "Pilih Standard",
    highlighted: true,
    free: false,
  },
  {
    name: "Premium Plan",
    tagline: "Fitur lengkap tanpa batas siswa",
    monthly: "Rp699.000",
    yearly: "Rp5.500.000",
    yearlyNote: "/tahun",
    duration: "Siswa Unlimited • 30 hari",
    features: [
      "Siswa Unlimited (tanpa batas)",
      "Semua fitur Standard Plan",
      "Sistem Absensi (Advanced)",
      "Sistem Tugas",
      "Sistem Ujian (CBT & Kertas)",
      "Pembayaran Online (Midtrans/Xendit)",
      "Wallet Siswa",
    ],
    cta: "Pilih Premium",
    highlighted: false,
    free: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="harga" className="scroll-mt-20 bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary-600">
            Harga
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Harga jujur, tanpa biaya tersembunyi
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Mulai gratis 30 hari tanpa kartu kredit. Upgrade kapan saja saat
            yayasan siap bertumbuh.
          </p>

          <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${!yearly
                ? "bg-primary-600 text-white shadow-[0_2px_8px_rgba(1,70,79,0.3)]"
                : "text-slate-600 hover:text-slate-900"
                }`}
              aria-pressed={!yearly}
            >
              Bulanan
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${yearly
                ? "bg-primary-600 text-white shadow-[0_2px_8px_rgba(1,70,79,0.3)]"
                : "text-slate-600 hover:text-slate-900"
                }`}
              aria-pressed={yearly}
            >
              Tahunan
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${yearly ? "bg-accent-500 text-primary-950" : "bg-accent-100 text-accent-700"
                  }`}
              >
                −20%
              </span>
            </button>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 80}>
              <div
                className={`relative flex h-full flex-col rounded-2xl border bg-white p-6 ${tier.highlighted
                  ? "border-primary-500 shadow-[0_16px_48px_-16px_rgba(1,70,79,0.35)] lg:-translate-y-2"
                  : "border-slate-200"
                  }`}
              >
                {tier.highlighted && (
                  <span className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-accent-500 px-4 py-1.5 text-xs font-bold text-primary-950 shadow-[0_4px_12px_rgba(253,153,2,0.35)]">
                    <Sparkles className="h-3 w-3" /> Direkomendasikan
                  </span>
                )}

                <h3 className="text-lg font-bold text-slate-900">{tier.name}</h3>
                <p className="mt-1 min-h-10 text-sm text-slate-500">
                  {tier.tagline}
                </p>

                <div className="mt-4">
                  <span className="text-3xl font-extrabold tracking-tight text-slate-900">
                    {tier.free ? tier.monthly : yearly ? tier.yearly : tier.monthly}
                  </span>
                  {!tier.free && (
                    <span className="text-sm font-medium text-slate-500">
                      {yearly ? tier.yearlyNote : "/bulan"}
                    </span>
                  )}
                </div>
                <p className="mt-2 rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
                  {tier.duration}
                </p>

                <ul className="mt-5 flex-1 space-y-2.5">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 block rounded-xl px-4 py-3 text-center text-sm font-bold transition-all ${tier.highlighted
                    ? "bg-primary-600 text-white shadow-[0_4px_16px_rgba(1,70,79,0.35)] hover:bg-primary-700"
                    : tier.free
                      ? "border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                      : "border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                >
                  {tier.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center text-sm text-slate-500">
          Semua paket sudah termasuk portal orang tua, laporan Excel, dan
          integrasi Dapodik. Harga belum termasuk PPN.
          <a href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer" className="ml-1 font-semibold text-primary-600 hover:underline">
            Hubungi tim kami
          </a>{" "}
          untuk kapasitas di atas 5.000 siswa.
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "./Reveal";
import { WHATSAPP_URL } from "@/lib/site";

const faqs = [
  {
    q: "Apakah Studiora terintegrasi dengan Dapodik?",
    a: "Ya. Setiap unit sekolah bisa dihubungkan ke Dapodik lewat API key. Data siswa, rombel, dan peserta didik dapat disinkronkan dengan satu klik, jadi kamu tidak perlu input data dua kali.",
  },
  {
    q: "Bagaimana portal orang tua bekerja?",
    a: "Setiap siswa memiliki akses portal yang bisa dibuka dari HP. Orang tua dapat melihat nilai, riwayat absensi, jadwal, dan tagihan SPP — plus notifikasi saat ada info penting dari sekolah.",
  },
  {
    q: "Apakah data yayasan kami aman?",
    a: "Data dienkripsi saat transit dan saat disimpan, dilengkapi backup harian. Hak akses dipisah per peran — guru, bendahara, dan admin hanya melihat data yang menjadi tanggung jawabnya.",
  },
  {
    q: "Bisakah mengelola banyak unit sekolah?",
    a: "Bisa. Satu akun pengurus yayasan dapat mengelola seluruh unit (SD, SMP, SMA, kampus) sekaligus, dengan data dan hak akses yang terpisah per unit.",
  },
  {
    q: "Berapa lama masa uji coba gratis?",
    a: "30 hari penuh, tanpa kartu kredit. Semua fitur paket terbuka selama masa uji coba — kalau cocok, tinggal pilih paket; kalau tidak, tidak ada tagihan apa pun.",
  },
  {
    q: "Kalau butuh bantuan, menghubungi siapa?",
    a: "Tim support kami bisa dihubungi lewat WhatsApp dan email pada jam kerja. Untuk paket Yayasan, tersedia pendamping onboarding khusus sampai sistem berjalan penuh.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 bg-white py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary-600 dark:text-primary-400">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Pertanyaan yang sering diajukan
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
              Belum menemukan jawabannya? Tim kami siap membantu.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-bold text-primary-600 hover:underline dark:text-primary-400"
            >
              Hubungi kami →
            </a>
          </Reveal>

          <Reveal delay={100}>
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
              {faqs.map((faq, i) => {
                const open = openIndex === i;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
                      aria-expanded={open}
                      onClick={() => setOpenIndex(open ? null : i)}
                    >
                      <span className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ${
                          open ? "rotate-180 text-primary-600 dark:text-primary-400" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-300 ${
                        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

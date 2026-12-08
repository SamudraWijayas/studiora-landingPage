import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { Target, ShieldCheck, HeartHandshake } from "lucide-react";

export const metadata: Metadata = {
  title: "Tentang Kami | Studiora",
  description:
    "Studiora adalah sistem manajemen yayasan sekolah modern untuk Indonesia — absensi, keuangan SPP, CBT, kantin cashless, dan portal orang tua dalam satu tempat.",
};

const values = [
  {
    icon: Target,
    title: "Sederhana untuk Guru",
    description:
      "Guru bukan operator komputer. Setiap alur di Studiora dirancang selesai dalam beberapa klik — dari absensi pagi hingga input rapor.",
  },
  {
    icon: ShieldCheck,
    title: "Aman & Patuh",
    description:
      "Data sekolah dan siswa dilindungi enkripsi, dipisah per peran, dan dikelola sesuai UU Pelindungan Data Pribadi (UU No. 27 Tahun 2022).",
  },
  {
    icon: HeartHandshake,
    title: "Dukungan Lokal",
    description:
      "Tim kami berbahasa Indonesia, paham kondisi yayasan di lapangan, dan siap membantu lewat WhatsApp — bukan tiket yang menggantung berminggu-minggu.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-primary-50 to-white py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary-600">
              Tentang Studiora
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Teknologi yang <span className="text-primary-600">melayani</span>{" "}
              pendidikan
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Studiora lahir dari keresahan nyata: pengurus yayasan yang
              bekerja keras, tapi terjebak di antara spreadsheet, grup WhatsApp,
              dan pembukuan manual.
            </p>
          </div>
        </section>

        {/* Cerita */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Cerita Kami
              </h2>
              <div className="mt-5 space-y-4 leading-relaxed text-slate-600">
                <p>
                  Kami mulai dari mendampingi beberapa yayasan sekolah di
                  Indonesia yang mengelola puluhan hingga ribuan siswa lintas
                  unit — SD, SMP, SMA, hingga perguruan tinggi. Pola
                  keterangannya selalu sama: data tersebar di banyak tempat,
                  guru menghabiskan waktu untuk administrasi, dan pengurus
                  kesulitan memantau keuangan serta kehadiran secara real-time.
                </p>
                <p>
                  Dari sanalah Studiora dibangun — sistem manajemen yayasan
                  yang menyatukan operasional harian sekolah dalam satu tempat:
                  absensi, penagihan SPP, rapor, ujian online, kantin cashless,
                  hingga portal orang tua. Semuanya terhubung ke satu data,
                  terintegrasi dengan Dapodik, dan siap dipakai tanpa tim IT
                  khusus.
                </p>
                <p>
                  Hari ini, Studiora melayani yayasan dengan berbagai skala —
                  dari sekolah kecil yang baru merintis hingga yayasan
                  multi-unit yang membutuhkan kontrol terpusat. Perjalanan kami
                  baru dimulai.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Misi */}
        <section className="bg-slate-50 py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Misi Kami
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                Memberdayakan yayasan sekolah di Indonesia dengan teknologi yang
                sederhana, aman, dan terjangkau — agar pengurus, guru, dan
                orang tua bisa fokus pada hal yang paling penting:{" "}
                <strong className="text-slate-900">mutu pendidikan</strong>.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Nilai */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Nilai yang kami pegang
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {values.map((value, i) => (
                <Reveal key={value.title} delay={i * 100}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-white p-6">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                      <value.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-slate-900">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary-600 py-16 text-center text-white">
          <div className="mx-auto max-w-2xl px-4 sm:px-6">
            <Reveal>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Ingin tahu Studiora lebih dekat?
              </h2>
              <p className="mt-3 text-primary-100">
                Coba gratis 30 hari, atau jadwalkan demo dengan tim kami.
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="/#harga"
                  className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-primary-800 shadow-[0_4px_16px_rgba(0,0,0,0.2)] transition-colors hover:bg-primary-50"
                >
                  Mulai Gratis 30 Hari
                </a>
                <a
                  href="mailto:halo@studiora.id"
                  className="rounded-xl border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Hubungi Kami
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

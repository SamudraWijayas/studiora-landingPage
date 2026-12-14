import { Star } from "lucide-react";
import Reveal from "./Reveal";

const testimonials = [
  {
    quote:
      "Rekap rapor dulu makan waktu dua minggu penuh. Sekarang guru input nilai, rapor langsung jadi — saya tinggal tanda tangan.",
    name: "Rina Kurniawati",
    role: "Kepala SMP",
    org: "SMP Cendekia Nusantara",
    initials: "RK",
  },
  {
    quote:
      "Tagihan SPP otomatis terkirim tiap tanggal 1, dan tunggakan menurun drastis. Laporan keuangan ke pengurus yayasan tinggal ekspor.",
    name: "Agus Setiawan",
    role: "Bendahara",
    org: "Yayasan Al-Hikmah",
    initials: "AS",
  },
  {
    quote:
      "Presensi tinggal scan, wali kelas tidak lagi mengisi daftar hadir manual. Orang tua juga senang karena bisa pantau lewat HP.",
    name: "Sari Dewi",
    role: "Wali Kelas VIII",
    org: "SMA Insan Cendekia",
    initials: "SD",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary-600 dark:text-primary-400">
            Testimoni
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Dipakai penuh percaya oleh kepala sekolah &amp; bendahara
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex gap-0.5" aria-label="5 dari 5 bintang">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-sm font-bold text-white">
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{t.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {t.role} · {t.org}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

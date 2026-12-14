"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import Reveal from "./Reveal";

type ShowcaseSlide = {
  id: string;
  badge: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
};

const slides: ShowcaseSlide[] = [
  {
    id: "attendance",
    badge: "Modul Presensi",
    title: "Sistem Presensi Sekolah Terpadu",
    description:
      "Pantau kehadiran siswa, guru, dan tendik secara realtime lewat QR, RFID, maupun aplikasi web dengan validasi radius lokasi sekolah.",
    imageUrl:
      "https://res.cloudinary.com/ppphwrqf/image/upload/v1797261356/Studiora_Attendance_Platform_Poster.png",
    imageAlt: "Studiora Attendance Platform",
  },
  {
    id: "platform",
    badge: "Ekosistem Sekolah",
    title: "Kelola Operasional Sekolah Lebih Mudah",
    description:
      "Seluruh aktivitas akademik, keuangan SPP, ujian CBT, rapor digital, hingga komunikasi dengan wali murid terhubung dalam satu platform.",
    imageUrl:
      "https://res.cloudinary.com/ppphwrqf/image/upload/v1797263397/Studiora_Smart_Education_Platform_Banner.png",
    imageAlt: "Studiora Sekolah Lebih Mudah",
  },
  {
    id: "ortu",
    badge: "Modul Sistem",
    title: "Orang Tua Terhubung dengan Aktivitas Anak",
    description:
      "Pantau kehadiran, aktivitas belajar mengajar, dan informasi sekolah secara langsung melalui aplikasi DiSekolahKu.",
    imageUrl:
      "https://res.cloudinary.com/ppphwrqf/image/upload/v1797261307/Orang_Tua_Pantau_Belajar_Real-Time.png",
    imageAlt: "Studiora Sekolah Lebih Mudah",
  },
  {
    id: "fitur",
    badge: "Modul Sistem",
    title: "Fitur Lengkap dalam Satu Aplikasi",
    description:
      "Mulai dari absensi, notifikasi, jadwal pelajaran, laporan pelanggaran hingga rekapan `kehadiran tersedia dalam satu platform.",
    imageUrl:
      "https://res.cloudinary.com/ppphwrqf/image/upload/v1797263952/Studiora_Smart_School_Attendance_Infographic.png",
    imageAlt: "Studiora Sekolah Lebih Mudah",
  },
];

export default function AppShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const activeSlide = slides[activeIndex];

  return (
    <section className="bg-slate-50/70 py-24 dark:bg-slate-900/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary-50 px-4 py-1 text-xs font-semibold text-primary-700 dark:bg-primary-950/80 dark:text-primary-300">
            Antarmuka
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Tampilan Aplikasi yang{" "}
            <span className="bg-linear-to-r from-[#025964] via-[#136f7d] to-amber-500 bg-clip-text text-transparent dark:from-primary-400 dark:via-primary-300 dark:to-amber-400">
              Modern &amp; Intuitif
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            Intip tampilan menu dashboard dan antarmuka Studiora yang dirancang
            untuk kemudahan operasional sekolah Anda.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.18)] dark:border-slate-800 dark:bg-slate-900">
            {/* Browser Top Bar */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-1 text-xs font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                app.mystudiora.com
              </div>
              <div className="w-12" />
            </div>

            {/* Slide Image & Responsive Caption */}
            <div className="group relative">
              <div className="aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeSlide.imageUrl}
                  alt={activeSlide.imageAlt}
                  className="h-full w-full object-cover object-center transition-opacity duration-300"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 bg-white px-5 py-4 transition-opacity duration-300 dark:border-slate-800 dark:bg-slate-900 md:absolute md:inset-x-4 md:bottom-4 md:rounded-2xl md:border md:border-white/60 md:bg-white/80 md:shadow-lg md:backdrop-blur-md md:dark:border-slate-700/70 md:dark:bg-slate-900/80 md:group-hover:opacity-0 md:hover:!opacity-100">
                <div className="max-w-2xl">
                  <span className="inline-block rounded-full bg-amber-100/90 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950/80 dark:text-amber-300">
                    {activeSlide.badge}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                    {activeSlide.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                    {activeSlide.description}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? "Putar slide" : "Jeda slide"}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/80 bg-white/70 text-slate-700 transition hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                  >
                    {paused ? (
                      <Play className="h-3.5 w-3.5" />
                    ) : (
                      <Pause className="h-3.5 w-3.5" />
                    )}
                  </button>

                  <div className="flex items-center gap-1.5">
                    {slides.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${idx === activeIndex
                          ? "w-6 bg-[#025964] dark:bg-primary-400"
                          : "w-2 bg-slate-400/70 hover:bg-slate-500 dark:bg-slate-600 dark:hover:bg-slate-500"
                          }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

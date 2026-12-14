import {
  ArrowRight,
  QrCode,
  Receipt,
  GraduationCap,
  RefreshCw,
  BellRing,
  Wallet,
  UserCheck,
} from "lucide-react";
import Reveal from "./Reveal";
import { WHATSAPP_URL } from "@/lib/site";

const trustedBy = [
  "Yayasan Al-Hikmah",
  "SMP Cendekia Nusantara",
  "SMA Insan Cendekia",
  "Yayasan Bina Bangsa",
  "SD Tunas Harapan",
];

const bars = [42, 55, 48, 63, 58, 72, 66, 78, 71, 84, 79, 92];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-slate-950">
      <div className="grid-pattern hero-glow absolute inset-0" aria-hidden="true" />

      {/* Main viewport-centered hero area (referensi Yapp.Ink) */}
      <div className="relative mx-auto flex min-h-[82svh] max-w-7xl flex-col items-center justify-center px-4 py-20 sm:px-6 lg:py-24">
        {/* Floating UI Cards (kiri, kanan, bawah) */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          aria-hidden="true"
        >
          {/* Kiri Atas: Kartu Kehadiran Siswa */}
          <div className="absolute -left-28 top-10 rotate-6 scale-75 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-[0_16px_40px_-12px_rgba(1,70,79,0.18)] backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95 sm:block md:-left-16 lg:left-4 lg:top-16 lg:scale-95 xl:left-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white">
                <UserCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Nadia Putri</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">XI IPA 2 · RFID Scan</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between gap-4 rounded-xl bg-primary-50 px-3 py-1.5 dark:bg-primary-950/70">
              <span className="text-[11px] font-semibold text-primary-700 dark:text-primary-300">
                Hadir Tepat Waktu
              </span>
              <span className="text-[11px] font-bold text-accent-600 dark:text-accent-400">07:12</span>
            </div>
          </div>

          {/* Kiri Tengah: Mini Stat Kehadiran */}
          <div className="absolute -left-24 top-[44%] -rotate-12 scale-75 rounded-2xl border border-primary-100 bg-white/95 p-3.5 shadow-[0_16px_36px_-12px_rgba(1,70,79,0.16)] backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95 lg:left-10 lg:block lg:scale-95 xl:left-16">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Kehadiran Hari Ini
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-primary-600 dark:text-primary-400">96%</span>
              <span className="rounded-full bg-accent-100 px-2 py-0.5 text-[10px] font-bold text-accent-700 dark:bg-accent-950/70 dark:text-accent-300">
                +1,2%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-32 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full w-[96%] rounded-full bg-linear-to-r from-primary-600 to-accent-500" />
            </div>
          </div>

          {/* Kiri Bawah: Notifikasi Transaksi SPP & Wallet */}
          <div className="absolute -bottom-8 -left-24 hidden rotate-3 scale-75 space-y-2 rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 shadow-[0_20px_44px_-14px_rgba(1,70,79,0.2)] backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95 md:-left-10 md:block lg:bottom-4 lg:left-4 lg:scale-90 xl:left-10">
            <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-800/80">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-600 text-white">
                <Receipt className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
                  SPP Lunas · Rp350.000
                </p>
                <p className="text-[10px] text-slate-400">Virtual Account · 2m lalu</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl bg-accent-50/70 px-3 py-2 dark:bg-amber-950/40">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-500 text-primary-950">
                <Wallet className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
                  Kantin Cashless +Rp50rb
                </p>
                <p className="text-[10px] text-slate-400">Top-up Orang Tua</p>
              </div>
            </div>
          </div>

          {/* Tengah Bawah: Mini Chart Penerimaan SPP (menyembul dari bawah) */}
          <div className="absolute -bottom-16 left-1/2 w-80 -translate-x-1/2 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-[0_20px_50px_-12px_rgba(1,70,79,0.18)] backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95 lg:block">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                Penerimaan SPP 12 Bulan
              </p>
              <span className="rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-bold text-primary-700 dark:bg-primary-950/70 dark:text-primary-300">
                87% Terkumpul
              </span>
            </div>
            <div className="mt-3 flex h-16 items-end gap-1">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t-sm bg-linear-to-t ${
                    i === bars.length - 1
                      ? "from-accent-500 to-accent-400"
                      : "from-primary-600 to-primary-400"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          {/* Kanan Atas: Rapor Digital Card */}
          <div className="absolute -right-18 top-12 rotate-6 scale-75 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-[0_16px_40px_-12px_rgba(1,70,79,0.18)] backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95 sm:block md:-right-16 lg:right-6 lg:top-16 lg:scale-95 xl:right-10">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-500 text-primary-950">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Rapor Digital</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Semester Ganjil</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between gap-4 border-t border-slate-100 pt-2.5 dark:border-slate-800">
              <span className="text-[11px] text-slate-500 dark:text-slate-400">Rata-rata</span>
              <span className="text-sm font-extrabold text-primary-600 dark:text-primary-400">91,4</span>
            </div>
          </div>

          {/* Kanan Tengah: QR Code Absensi */}
          <div className="absolute -right-24 top-[44%] hidden rotate-[-5deg] scale-75 rounded-2xl border border-primary-100 bg-white/95 p-3.5 shadow-[0_16px_36px_-12px_rgba(1,70,79,0.16)] backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95 lg:right-12 lg:block lg:scale-95 xl:right-20">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white">
                <QrCode className="h-7 w-7" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">QR &amp; RFID</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Scan 1 detik</p>
              </div>
            </div>
          </div>

          {/* Kanan Bawah: Dapodik & Portal Orang Tua */}
          <div className="absolute -bottom-8 -right-24 hidden -rotate-3 scale-75 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-[0_20px_44px_-14px_rgba(1,70,79,0.2)] backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95 md:-right-10 md:block lg:bottom-4 lg:right-4 lg:scale-90 xl:right-10">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-600 dark:bg-primary-950/80 dark:text-primary-400">
                <RefreshCw className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  Dapodik Tersinkron
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">1.248 siswa · 36 rombel</p>
              </div>
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-semibold text-primary-700 dark:text-primary-300">
              <BellRing className="h-3.5 w-3.5 text-accent-500" />
              Notifikasi terkirim ke orang tua
            </div>
          </div>
        </div>

        {/* Center Hero Content */}
        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
          <Reveal>
            <div className="rounded-full bg-linear-to-r from-primary-600 via-primary-400 to-accent-500 p-px shadow-[0_4px_12px_rgba(1,70,79,0.12)]">
              <div className="flex items-center gap-2 rounded-full bg-white px-4 py-1.5 dark:bg-slate-900">
                <span className="text-xs text-accent-500" aria-hidden="true">
                  ✦
                </span>
                <span className="bg-linear-to-r from-primary-600 to-accent-600 bg-clip-text text-xs font-semibold text-transparent dark:from-primary-300 dark:to-accent-400 sm:text-sm">
                  Terintegrasi Dapodik · All-in-One Yayasan
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              Satu sistem untuk seluruh{" "}
              <span className="bg-linear-to-r from-primary-600 via-primary-500 to-accent-500 bg-clip-text text-transparent dark:from-primary-400 dark:via-primary-300 dark:to-accent-400">
                yayasan sekolah
              </span>{" "}
              Anda
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base lg:text-lg">
              Absensi QR/RFID, penagihan SPP online, ujian CBT, kantin
              cashless, rapor digital, hingga portal orang tua — semuanya
              terhubung dalam satu tempat.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center gap-2 rounded-xl bg-primary-600 px-7 text-sm font-semibold text-white shadow-[0_4px_16px_rgba(1,70,79,0.3)] transition-all hover:bg-primary-700 hover:shadow-[0_6px_24px_rgba(1,70,79,0.4)]"
              >
                Konsultasi Gratis
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="/paket"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-7 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:border-primary-300 hover:bg-primary-50/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-primary-500 dark:hover:bg-slate-800"
              >
                Lihat Paket &amp; Harga
              </a>
            </div>
            {/* <p className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-500 sm:text-sm">
              <Check className="h-4 w-4 text-primary-600" /> Tanpa kartu kredit
              <span aria-hidden="true">·</span>
              <Check className="h-4 w-4 text-primary-600" /> Setup 10 menit
            </p> */}
          </Reveal>
        </div>
      </div>

      {/* Trusted by strip */}
      {/* <div className="relative border-t border-slate-100 bg-white/80 py-10 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <p className="text-center text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
              Dipercaya yayasan di seluruh Indonesia
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
              {trustedBy.map((name) => (
                <span
                  key={name}
                  className="text-sm font-bold text-slate-400 sm:text-base"
                >
                  {name}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div> */}
    </section>
  );
}

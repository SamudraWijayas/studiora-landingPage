"use client";

import { useState } from "react";
import Link from "next/link";
import {
  QrCode,
  Receipt,
  ClipboardCheck,
  GraduationCap,
  Smartphone,
  CalendarDays,
  BookOpen,
  RefreshCw,
  Building2,
  BarChart3,
  Monitor,
  ShieldAlert,
  Megaphone,
  ArrowRight,
  UserPlus,
  Check,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";

type FeatureCategory =
  | "Presensi & Monitoring"
  | "Akademik & Ujian"
  | "Keuangan & Kantin"
  | "Kesiswaan & SPMB"
  | "Yayasan & Integrasi";

type Feature = {
  icon: LucideIcon;
  category: FeatureCategory;
  title: string;
  description: string;
  highlights: string[];
};

const CATEGORIES: Array<"Semua" | FeatureCategory> = [
  "Semua",
  "Presensi & Monitoring",
  "Akademik & Ujian",
  "Keuangan & Kantin",
  "Kesiswaan & SPMB",
  "Yayasan & Integrasi",
];

const features: Feature[] = [
  {
    icon: QrCode,
    category: "Presensi & Monitoring",
    title: "Absensi QR, RFID & Radius GPS",
    description:
      "Absensi siswa, guru, dan tendik lewat QR code, mesin RFID, atau aplikasi web dengan validasi radius lokasi sekolah.",
    highlights: ["QR & RFID Realtime", "Geofencing Radius GPS", "Mode RFID / Web per Sekolah"],
  },
  {
    icon: Monitor,
    category: "Presensi & Monitoring",
    title: "Monitoring KBM & TV Koridor",
    description:
      "Pantau guru dan kelas yang sedang aktif mengajar secara realtime serta bagikan tampilan ke layar TV koridor.",
    highlights: ["Live Status KBM", "Link Khusus TV Koridor", "Auto-Refresh 15 Detik"],
  },
  {
    icon: ClipboardCheck,
    category: "Akademik & Ujian",
    title: "Ujian Online (CBT) & Cetak Soal",
    description:
      "Susun bank soal dengan AI Chat berbasis TP/RPP atau manual, acak soal CBT, dan ekspor naskah .docx siap cetak.",
    highlights: ["AI Chat Pembuat Soal", "Mode CBT & Kertas", "Ekspor .docx + Kunci"],
  },
  {
    icon: GraduationCap,
    category: "Akademik & Ujian",
    title: "Rapor Akademik Digital (A4 & F4)",
    description:
      "Rapor semester Kurikulum Merdeka, capaian kompetensi, kokurikuler, dan ekstrakurikuler siap cetak PDF.",
    highlights: ["Ukuran Kertas A4 & F4", "Margin & Tanggal Custom", "Kehadiran Sesi / Manual"],
  },
  {
    icon: Receipt,
    category: "Keuangan & Kantin",
    title: "SPP, Payment Gateway & Kantin Cashless",
    description:
      "Tagihan SPP otomatis per siswa, pembayaran online Midtrans, wallet siswa, serta pencairan saldo merchant.",
    highlights: ["Pembayaran Midtrans", "Wallet Siswa & Kantin", "Payout Merchant & Bukti"],
  },
  {
    icon: Smartphone,
    category: "Kesiswaan & SPMB",
    title: "Portal Orang Tua & Merchant",
    description:
      "Wali murid pantau nilai, absensi, pengumuman, dan bayar SPP; merchant kelola transaksi kantin & penarikan saldo.",
    highlights: ["Pantau Nilai & Absensi", "Bayar SPP Online", "Portal Merchant Terpisah"],
  },
  {
    icon: BookOpen,
    category: "Akademik & Ujian",
    title: "Jurnal Mengajar & Perangkat Ajar",
    description:
      "Penyusunan CP, TP, RPP/Modul Ajar berbantuan AI serta jurnal mengajar harian manual maupun otomatis.",
    highlights: ["Input Manual & dari RPP", "Cetak PDF Standar", "Refleksi & Tindak Lanjut"],
  },
  {
    icon: BarChart3,
    category: "Presensi & Monitoring",
    title: "Laporan Harian, Bulanan & Pelajaran",
    description:
      "Perhitungan otomatis persentase kehadiran siswa, guru, dan tendik serta ekspor laporan ke Excel & PDF.",
    highlights: ["Rekap % Siswa, Guru, Tendik", "Laporan per Mata Pelajaran", "Ekspor Excel & PDF"],
  },
  {
    icon: UserPlus,
    category: "Kesiswaan & SPMB",
    title: "SPMB (Penerimaan Murid Baru)",
    description:
      "Tautan pendaftaran khusus per sekolah, verifikasi berkas, seleksi nilai, pengumuman kelulusan, hingga daftar siswa.",
    highlights: ["Link Khusus per Sekolah", "Cek Kelulusan Online", "Enroll Otomatis ke Siswa"],
  },
  {
    icon: ShieldAlert,
    category: "Kesiswaan & SPMB",
    title: "Kedisiplinan Siswa & Verifikasi BK",
    description:
      "Kelola poin pelanggaran & prestasi siswa; laporan guru diteruskan ke Guru BK untuk diverifikasi sebelum poin diproses.",
    highlights: ["Master Pelanggaran & Poin", "Antrean Verifikasi BK", "Riwayat Poin Transparan"],
  },
  {
    icon: Megaphone,
    category: "Kesiswaan & SPMB",
    title: "Pengumuman Sekolah & Info Pembaruan",
    description:
      "Publikasikan pengumuman internal langsung ke dashboard Guru dan Portal Wali Murid serta pantau update sistem pusat.",
    highlights: ["Target Guru & Wali Murid", "Pin Pengumuman Penting", "Notifikasi Update Pusat"],
  },
  {
    icon: CalendarDays,
    category: "Akademik & Ujian",
    title: "Jadwal, Tugas & Kalender Akademik",
    description:
      "Kelola jadwal pelajaran per rombel, penugasan siswa, kelompok kokurikuler, ekstrakurikuler, dan agenda sekolah.",
    highlights: ["Jadwal per Rombel & Guru", "Tugas & Penilaian", "Kalender Akademik"],
  },
  {
    icon: RefreshCw,
    category: "Yayasan & Integrasi",
    title: "Integrasi Dapodik",
    description:
      "Tarik data siswa, rombel, dan peserta didik dari Dapodik menggunakan API key tanpa input data dua kali.",
    highlights: ["Sinkronisasi API Key", "Data Siswa & Rombel", "Riwayat Sync Terpantau"],
  },
  {
    icon: Building2,
    category: "Yayasan & Integrasi",
    title: "Multi Unit, Lintas Yayasan & Analitik",
    description:
      "Kelola banyak jenjang sekolah, dukung 1 akun guru lintas sekolah/yayasan dengan switcher cepat serta analitik operasional.",
    highlights: ["Switch Sekolah / Yayasan", "RBAC Multi Peran", "Dashboard Analitik"],
  },
];

interface FeaturesProps {
  limit?: number;
  showViewAllButton?: boolean;
  showCategories?: boolean;
}

export default function Features({
  limit,
  showViewAllButton = false,
  showCategories = false,
}: FeaturesProps) {
  const [activeCategory, setActiveCategory] = useState<"Semua" | FeatureCategory>(
    "Semua",
  );

  const filtered =
    showCategories && activeCategory !== "Semua"
      ? features.filter((f) => f.category === activeCategory)
      : features;

  const visibleFeatures = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section id="fitur" className="scroll-mt-20 bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary-600">
            Fitur
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Semua yang dibutuhkan sekolah modern
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Dari bangku kelas hingga kantin dan kantor yayasan — satu sistem,
            satu data.
          </p>
        </Reveal>

        {showCategories && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                    isActive
                      ? "bg-primary-600 text-white shadow-sm"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleFeatures.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 3) * 80}>
              <div className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-[0_16px_40px_-16px_rgba(1,70,79,0.25)]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                      <feature.icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                      {feature.category}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>

                {showCategories && (
                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                    {feature.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-xs text-slate-600"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-primary-600" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {showViewAllButton && (
          <div className="mt-12 text-center">
            <Link
              href="/fitur"
              className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700"
            >
              Lihat Semua Fitur ({features.length})
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

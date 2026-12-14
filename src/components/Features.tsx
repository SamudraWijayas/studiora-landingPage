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
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";

type Feature = {
  icon: LucideIcon;
  iconBg: string;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: QrCode,
    iconBg: "bg-emerald-500",
    title: "Absensi QR, RFID & Radius GPS",
    description:
      "Absensi siswa, guru, dan tendik lewat QR code, mesin RFID, atau aplikasi web dengan validasi radius lokasi sekolah secara realtime.",
  },
  {
    icon: Monitor,
    iconBg: "bg-purple-500",
    title: "Monitoring KBM & TV Koridor",
    description:
      "Pantau guru pengampu dan kelas yang sedang aktif belajar secara realtime di dashboard serta bagikan ke layar TV koridor.",
  },
  {
    icon: ClipboardCheck,
    iconBg: "bg-[#025964]",
    title: "Ujian Online (CBT) & Cetak Soal",
    description:
      "Susun bank soal dengan AI Chat berbasis TP/RPP atau manual, acak soal CBT, dan ekspor naskah .docx siap cetak.",
  },
  {
    icon: GraduationCap,
    iconBg: "bg-amber-500",
    title: "Rapor Akademik Digital (A4 & F4)",
    description:
      "Rapor semester Kurikulum Merdeka, capaian kompetensi, kokurikuler, dan ekstrakurikuler siap cetak PDF ukuran A4 maupun F4.",
  },
  {
    icon: Receipt,
    iconBg: "bg-emerald-500",
    title: "SPP, Payment Gateway & Kantin Cashless",
    description:
      "Buat tagihan SPP otomatis, terima pembayaran online Midtrans, kelola wallet siswa & merchant kantin hingga penarikan saldo.",
  },
  {
    icon: Smartphone,
    iconBg: "bg-[#025964]",
    title: "Portal Orang Tua & Merchant",
    description:
      "Wali murid pantau nilai, absensi, pengumuman, dan tagihan SPP; merchant kantin kelola transaksi serta riwayat pencairan dana.",
  },
  {
    icon: BookOpen,
    iconBg: "bg-purple-500",
    title: "Jurnal Mengajar & Perangkat Ajar",
    description:
      "Penyusunan CP, TP, RPP/Modul Ajar berbantuan AI serta jurnal mengajar harian manual maupun otomatis lengkap cetak PDF.",
  },
  {
    icon: BarChart3,
    iconBg: "bg-amber-500",
    title: "Laporan Harian, Bulanan & Pelajaran",
    description:
      "Perhitungan otomatis persentase kehadiran siswa, guru, dan tendik serta ekspor laporan harian dan per mapel ke Excel & PDF.",
  },
  {
    icon: UserPlus,
    iconBg: "bg-emerald-500",
    title: "SPMB (Penerimaan Murid Baru)",
    description:
      "Tautan pendaftaran khusus per sekolah, verifikasi berkas, seleksi nilai, cek pengumuman kelulusan, hingga masuk daftar siswa.",
  },
  {
    icon: ShieldAlert,
    iconBg: "bg-rose-500",
    title: "Kedisiplinan Siswa & Verifikasi BK",
    description:
      "Input jenis pelanggaran dan monitoring poin siswa; laporan guru diteruskan ke Guru BK untuk diverifikasi sebelum poin diproses.",
  },
  {
    icon: Megaphone,
    iconBg: "bg-[#025964]",
    title: "Pengumuman Sekolah & Info Pembaruan",
    description:
      "Publikasikan pengumuman internal langsung ke dashboard Guru dan Portal Wali Murid serta pantau notifikasi update sistem pusat.",
  },
  {
    icon: CalendarDays,
    iconBg: "bg-purple-500",
    title: "Jadwal, Tugas & Kalender Akademik",
    description:
      "Kelola jadwal pelajaran per rombel, penugasan siswa, kelompok kokurikuler, ekstrakurikuler, serta agenda kalender sekolah.",
  },
  {
    icon: RefreshCw,
    iconBg: "bg-amber-500",
    title: "Integrasi Dapodik",
    description:
      "Tarik data siswa, rombel, dan peserta didik dari Dapodik menggunakan API key tanpa perlu input data berulang.",
  },
  {
    icon: Building2,
    iconBg: "bg-[#025964]",
    title: "Multi Unit, Lintas Yayasan & Analitik",
    description:
      "Kelola banyak jenjang sekolah, dukung 1 akun guru lintas sekolah/yayasan dengan switcher cepat serta dashboard analitik.",
  },
];

interface FeaturesProps {
  limit?: number;
  showViewAllButton?: boolean;
}

export default function Features({
  limit,
  showViewAllButton = false,
}: FeaturesProps) {
  const visibleFeatures = limit ? features.slice(0, limit) : features;

  return (
    <section id="fitur" className="scroll-mt-20 bg-slate-50/60 py-24 dark:bg-slate-900/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary-50 px-4 py-1 text-xs font-semibold text-primary-700 dark:bg-primary-950/80 dark:text-primary-300">
            Fitur Utama
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Semua yang dibutuhkan sekolah{" "}
            <span className="bg-linear-to-r from-[#025964] via-[#136f7d] to-amber-500 bg-clip-text text-transparent dark:from-primary-400 dark:via-primary-300 dark:to-amber-400">
              dalam satu aplikasi
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            Dirancang khusus untuk kebutuhan sekolah Indonesia. Mudah dipakai,
            kuat untuk diandalkan.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleFeatures.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 3) * 80}>
              <div className="group h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-[0_16px_40px_-16px_rgba(1,70,79,0.2)] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-primary-700">
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-xs ${feature.iconBg}`}
                >
                  <feature.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {feature.description}
                </p>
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

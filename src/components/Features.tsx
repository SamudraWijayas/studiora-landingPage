import {
  QrCode,
  Receipt,
  ClipboardCheck,
  Store,
  GraduationCap,
  Smartphone,
  CalendarDays,
  ListChecks,
  BookOpen,
  RefreshCw,
  Building2,
  BarChart3,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: QrCode,
    title: "Sistem Absensi QR & RFID",
    description:
      "Absensi harian lewat QR code, kartu RFID, atau perangkat absensi yang selalu terhubung — data hadir terekam real-time.",
  },
  {
    icon: Receipt,
    title: "Penagihan SPP & Pembayaran",
    description:
      "Buat tagihan SPP per siswa, terima pembayaran manual atau online lewat payment gateway, dan pantau tunggakan otomatis.",
  },
  {
    icon: ClipboardCheck,
    title: "Ujian Online (CBT)",
    description:
      "Susun bank soal, acak soal & pilihan jawaban, kerjakan ujian di perangkat siswa, lalu nilai otomatis — lengkap dengan analisis butir.",
  },
  {
    icon: Store,
    title: "Kantin & Wallet Siswa",
    description:
      "Kantin cashless: siswa beli pakai saldo wallet, dana masuk ke wallet merchant, dan merchant bisa menarik dana (payout) kapan saja.",
  },
  {
    icon: GraduationCap,
    title: "Rapor Akademik Digital",
    description:
      "Rapor per semester dengan nilai, deskripsi, dan ekstrakurikuler — siap cetak PDF dan terhubung ke laporan akademik yayasan.",
  },
  {
    icon: Smartphone,
    title: "Portal Orang Tua",
    description:
      "Orang tua pantau nilai, absensi, jadwal, dan tagihan SPP dari HP — lengkap dengan notifikasi saat ada info penting dari sekolah.",
  },
  {
    icon: CalendarDays,
    title: "Jadwal & Acara Sekolah",
    description:
      "Kelola jadwal pelajaran per rombel serta kalender acara sekolah — libur, ujian, dan agenda yayasan terjadwal rapi.",
  },
  {
    icon: ListChecks,
    title: "Sistem Tugas",
    description:
      "Guru memberi tugas, siswa mengumpulkan, dan penilaian terekam langsung ke nilai rapor — tanpa file berserakan di grup chat.",
  },
  {
    icon: BookOpen,
    title: "Jurnal & Perangkat Ajar",
    description:
      "Jurnal mengajar harian, modul ajar, dan rencana semester — aktivitas mengajar terdokumentasi rapi untuk akreditasi.",
  },
  {
    icon: RefreshCw,
    title: "Integrasi Dapodik",
    description:
      "Tarik data siswa, rombel, dan peserta didik dari Dapodik dengan API key — tanpa input data dua kali.",
  },
  {
    icon: Building2,
    title: "Multi Unit & Multi Peran",
    description:
      "Satu yayasan mengelola SD, SMP, SMA, hingga kampus dengan hak akses terpisah: admin, guru, bendahara, hingga kepala sekolah.",
  },
  {
    icon: BarChart3,
    title: "Laporan & Analitik",
    description:
      "Dashboard kehadiran, tren pembayaran SPP, dan laporan siswa — ekspor ke Excel kapan pun dibutuhkan pengurus yayasan.",
  },
];

export default function Features() {
  return (
    <section id="fitur" className="scroll-mt-20 bg-white py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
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

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 3) * 80}>
              <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-[0_16px_40px_-16px_rgba(22,163,74,0.25)]">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                  <feature.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import {
  Building2,
  CheckCircle2,
  Clock,
  Target,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";

type Advantage = {
  icon: LucideIcon;
  iconBg: string;
  tagColor: string;
  title: string;
  tag: string;
  description: string;
};

const advantages: Advantage[] = [
  {
    icon: Clock,
    iconBg: "bg-[#025964]",
    tagColor: "text-amber-600",
    title: "Pangkas Beban Administrasi",
    tag: "Hemat 90% Waktu",
    description:
      "Proses absensi harian & kelas, pencatatan pelanggaran, serta rekap laporan bulanan rampung otomatis dalam hitungan detik. Guru bebas dari berkas administrasi manual.",
  },
  {
    icon: Target,
    iconBg: "bg-amber-500",
    tagColor: "text-amber-600",
    title: "Data Presisi & Real-Time",
    tag: "Zero Human Error",
    description:
      "Sistem terverifikasi untuk mencegah rekayasa data kehadiran. Orang tua menerima notifikasi instan begitu siswa tiba di sekolah demi keamanan maksimal.",
  },
  {
    icon: Zap,
    iconBg: "bg-emerald-500",
    tagColor: "text-amber-600",
    title: "Adopsi Instan & Ramah Pengguna",
    tag: "Siap Pakai Langsung",
    description:
      "Didesain dengan antarmuka yang sangat sederhana dan modern. Guru, murid, hingga orang tua sekalipun bisa langsung menggunakannya tanpa kendala.",
  },
  {
    icon: Building2,
    iconBg: "bg-purple-500",
    tagColor: "text-amber-600",
    title: "Satu Akun, Multi Sekolah",
    tag: "Kelola Banyak Unit",
    description:
      "Yayasan atau pengelola unit pendidikan dapat dengan mudah mengawasi dan mengelola beberapa sekolah sekaligus. Beralih antar dashboard sekolah secara instan hanya dengan satu akun tunggal.",
  },
];

export default function WhyStudiora() {
  return (
    <section className="relative overflow-hidden bg-white py-24 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12">
        {/* LEFT: Phone Mockup + Floating Cards */}
        <Reveal className="relative hidden items-center justify-center py-8 lg:col-span-5 lg:flex">
          {/* Soft warm glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-80 w-80 rounded-full bg-amber-200/35 blur-3xl dark:bg-amber-500/15"
          />

          <div className="relative">
            {/* Top-left floating card */}
            <div className="absolute -left-14 top-10 z-20 flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-lg dark:border-slate-800 dark:bg-slate-900 sm:-left-20">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[10px] font-medium text-slate-400">
                  Notifikasi
                </p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  Anak Anda hadir
                </p>
              </div>
            </div>

            {/* Phone Frame */}
            <div className="relative z-10 w-64 -rotate-3 rounded-[2.25rem] border-[6px] border-[#025964] bg-white p-3 shadow-2xl dark:border-primary-700 dark:bg-slate-900">
              <div className="mx-auto mb-2.5 h-1.5 w-14 rounded-full bg-slate-200 dark:bg-slate-700" />

              {/* App Header */}
              <div className="rounded-2xl bg-linear-to-br from-[#025964] to-[#0a7a88] p-3.5 text-white">
                <p className="text-[10px] font-medium text-teal-100">
                  Portal Sekolah
                </p>
                <p className="text-sm font-bold">Studiora Attendance</p>
                <div className="mt-2 inline-flex items-center rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold">
                  07:15 WIB • Tepat Waktu
                </div>
              </div>

              {/* Sample Cards */}
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-amber-50/70 p-2.5 dark:border-slate-800 dark:bg-amber-950/40">
                  <div>
                    <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
                      Kelas X IPA 1
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      Matematika • Sedang KBM
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300">
                    32/32
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-800/80">
                  <div>
                    <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
                      SPP Oktober
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      Terbayar via QRIS
                    </p>
                  </div>
                  <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-bold text-[#025964] dark:bg-primary-950/80 dark:text-primary-300">
                    Lunas
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-800/80">
                  <div>
                    <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
                      Rapor Semester
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      Siap diunduh (PDF)
                    </p>
                  </div>
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950/80 dark:text-amber-300">
                    Baru
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom-right floating card */}
            <div className="absolute -right-12 bottom-10 z-20 flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-lg dark:border-slate-800 dark:bg-slate-900 sm:-right-16">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500 text-white">
                <TrendingUp className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[10px] font-medium text-slate-400">
                  Kehadiran
                </p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  +12.4% bulan ini
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* RIGHT: Content */}
        <div className="lg:col-span-7">
          <Reveal>
            <span className="inline-block rounded-full bg-primary-50 px-3.5 py-1 text-xs font-semibold text-primary-700 dark:bg-primary-950/80 dark:text-primary-300">
              Kenapa Studiora?
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Platform{" "}
              <span className="text-[#025964] dark:text-primary-400">Digitalisasi</span>{" "}
              <span className="text-amber-500">Sekolah</span> Terlengkap
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Kami menghadirkan ekosistem digitalisasi sekolah terlengkap untuk
              memangkas birokrasi, menghemat waktu guru, dan meningkatkan
              prestise sekolah di mata orang tua.
            </p>
          </Reveal>

          <div className="mt-7 space-y-3.5">
            {advantages.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 70}>
                <div className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-primary-200 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-primary-700">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white ${item.iconBg}`}
                  >
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <span
                        className={`rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold dark:bg-amber-950/70 dark:text-amber-300 ${item.tagColor}`}
                      >
                        {item.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

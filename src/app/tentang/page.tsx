import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { CTA, Footer } from "@/components/Footer";
import Reveal from "@/components/Reveal";
import {
  Target,
  ShieldCheck,
  HeartHandshake,
  ArrowUpRight,
  GraduationCap,
  Layers3,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Tentang Kami | Studiora",
  description:
    "Studiora adalah sistem manajemen yayasan sekolah modern untuk Indonesia — absensi, keuangan SPP, CBT, kantin cashless, dan portal orang tua dalam satu tempat.",
};

const values = [
  {
    icon: Target,
    number: "01",
    title: "Mudah Digunakan",
    description:
      "Teknologi seharusnya mempermudah pekerjaan, bukan menambah beban. Setiap fitur dirancang intuitif agar guru dan pengurus dapat bekerja lebih efisien.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Keamanan Terpercaya",
    description:
      "Data sekolah dan siswa merupakan aset penting. Karena itu, keamanan, pengelolaan akses, dan perlindungan data menjadi prioritas kami.",
  },
  {
    icon: HeartHandshake,
    number: "03",
    title: "Dukungan Nyata",
    description:
      "Kami memahami kebutuhan pendidikan di Indonesia. Tim kami siap membantu dengan komunikasi yang mudah, responsif, dan relevan.",
  },
];

const capabilities = [
  {
    icon: GraduationCap,
    title: "Untuk Pendidikan",
    description: "Dibangun dengan memahami kebutuhan sekolah dan yayasan.",
  },
  {
    icon: Layers3,
    title: "Satu Ekosistem",
    description: "Berbagai aktivitas sekolah terhubung dalam satu sistem.",
  },
  {
    icon: Sparkles,
    title: "Terus Berkembang",
    description: "Menghadirkan solusi yang terus mengikuti kebutuhan.",
  },
];

export default function TentangPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 overflow-hidden bg-white">
        {/* Hero */}
        <section className="relative border-b border-slate-100 bg-slate-50/70">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.08),transparent_50%)]" />

          <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
            <Reveal>
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary-100 bg-white px-3.5 py-1.5 text-xs font-semibold text-primary-700 shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
                  MENGENAL STUDIORA
                </div>

                <h1 className="mt-7 text-4xl font-bold leading-[1.15] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                  Membangun masa depan pendidikan melalui{" "}
                  <span className="text-primary-600">teknologi.</span>
                </h1>

                <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                  Kami percaya pengelolaan pendidikan yang baik dimulai dari
                  sistem yang tepat. Studiora hadir untuk membantu yayasan dan
                  sekolah mengelola seluruh operasional secara lebih
                  terintegrasi, efisien, dan terarah.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="#cerita"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-600/15 transition-all hover:-translate-y-0.5 hover:bg-primary-700"
                  >
                    Kenali perjalanan kami
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <span className="text-sm text-slate-500">
                    Teknologi untuk pendidikan Indonesia
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Introduction */}
        <section id="cerita" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">
                  Latar Belakang
                </p>

                <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                  Berawal dari kebutuhan nyata dunia pendidikan.
                </h2>

                <div className="mt-6 h-1 w-14 rounded-full bg-primary-600" />
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="space-y-6 text-[15px] leading-8 text-slate-600 sm:text-base">
                <p>
                  Mengelola sebuah yayasan pendidikan bukanlah pekerjaan
                  sederhana. Ada banyak aktivitas yang harus berjalan bersamaan,
                  mulai dari administrasi siswa, kehadiran guru, pengelolaan
                  keuangan, hingga komunikasi dengan orang tua.
                </p>

                <p>
                  Namun, tidak sedikit institusi pendidikan yang masih
                  mengandalkan proses manual dan berbagai aplikasi yang berjalan
                  secara terpisah. Akibatnya, informasi sulit dikelola,
                  pekerjaan administratif menyita waktu, dan pengawasan
                  operasional menjadi kurang optimal.
                </p>

                <p>
                  Dari kebutuhan inilah Studiora dikembangkan. Sebuah platform
                  manajemen pendidikan yang dirancang untuk menyatukan berbagai
                  kebutuhan operasional sekolah ke dalam satu ekosistem digital
                  yang saling terintegrasi.
                </p>

                <p>
                  Melalui fitur seperti absensi, administrasi keuangan, rapor,
                  ujian online, kantin cashless, dan portal orang tua, kami
                  ingin membantu institusi pendidikan bekerja lebih efektif
                  tanpa harus menghadapi kompleksitas teknologi.
                </p>

                <p className="font-medium text-slate-800">
                  Bagi kami, teknologi bukan tujuan akhir. Teknologi adalah
                  sarana untuk menciptakan pengelolaan pendidikan yang lebih
                  baik.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Capabilities */}
        <section className="border-y border-slate-100 bg-slate-50/70 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">
                  Pendekatan Kami
                </p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  Satu platform. Banyak kemungkinan.
                </h2>
                <p className="mt-4 leading-7 text-slate-600">
                  Studiora dirancang dengan pendekatan yang berfokus pada
                  kebutuhan institusi pendidikan, bukan sekadar menghadirkan
                  banyak fitur.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {capabilities.map((item, i) => (
                <Reveal key={item.title} delay={i * 100}>
                  <div className="group h-full rounded-2xl border border-slate-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-slate-200/50">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                      <item.icon className="h-5 w-5" />
                    </div>

                    <h3 className="mt-6 text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Mission */}

        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl bg-[#092E24] px-7 py-14 sm:px-12 sm:py-16 lg:px-16">
                {/* Background decoration */}
                <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
                <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-green-400/10 blur-3xl" />

                <div className="relative max-w-3xl">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
                    <Target className="h-4 w-4" />
                    Misi Kami
                  </div>

                  <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                    Membantu pendidikan berkembang dengan pengelolaan yang lebih
                    baik.
                  </h2>

                  <p className="mt-7 max-w-2xl text-base leading-8 text-emerald-50/75 sm:text-lg">
                    Memberdayakan yayasan dan institusi pendidikan di Indonesia
                    melalui teknologi yang mudah digunakan, terintegrasi, dan
                    dapat diandalkan. Agar pengurus dapat mengelola lebih baik,
                    guru dapat mengajar dengan fokus, dan orang tua mendapatkan
                    informasi yang dibutuhkan.
                  </p>

                  <div className="mt-9 flex items-center gap-3 text-sm font-semibold text-emerald-300">
                    <span className="h-px w-9 bg-emerald-400" />
                    Berfokus pada mutu pendidikan
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Values */}
        <section className="border-t border-slate-100 bg-slate-50/60 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">
                  Prinsip Kami
                </p>

                <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  Nilai yang menjadi fondasi kami.
                </h2>

                <p className="mt-4 leading-7 text-slate-600">
                  Prinsip yang kami pegang dalam membangun teknologi pendidikan
                  yang bermanfaat dan berkelanjutan.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {values.map((value, i) => (
                <Reveal key={value.title} delay={i * 100}>
                  <div className="group h-full rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-slate-200/50">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                        <value.icon className="h-5 w-5" />
                      </div>

                      <span className="text-sm font-semibold tracking-wider text-slate-300">
                        {value.number}
                      </span>
                    </div>

                    <h3 className="mt-7 text-lg font-bold text-slate-900">
                      {value.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </>
  );
}

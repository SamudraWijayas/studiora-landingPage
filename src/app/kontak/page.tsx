import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Reveal from "@/components/Reveal";
import {
  MessageCircle,
  Mail,
  Clock,
  ArrowUpRight,
  Headset,
  CheckCircle2,
} from "lucide-react";
import { WHATSAPP_URL, EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontak | Studiora",
  description:
    "Hubungi tim Studiora — konsultasi gratis via WhatsApp atau email. Kami balas pada jam kerja.",
};

const channels = [
  {
    icon: MessageCircle,
    number: "01",
    title: "WhatsApp",
    subtitle: "Konsultasi langsung",
    description:
      "Diskusikan kebutuhan yayasan, tanyakan fitur, atau jadwalkan demo Studiora bersama tim kami.",
    action: "Chat Sekarang",
    href: WHATSAPP_URL,
    external: true,
    highlight: true,
  },
  {
    icon: Mail,
    number: "02",
    title: "Email",
    subtitle: "Komunikasi resmi",
    description:
      "Untuk permintaan penawaran, kerja sama, maupun pertanyaan yang membutuhkan komunikasi tertulis.",
    action: "Kirim Email",
    href: `mailto:${EMAIL}`,
    external: false,
    highlight: false,
  },
  {
    icon: Clock,
    number: "03",
    title: "Jam Operasional",
    subtitle: "Waktu layanan",
    description:
      "Tim kami tersedia pada hari kerja. Pesan di luar jam operasional akan ditindaklanjuti pada hari kerja berikutnya.",
    action: null,
    href: null,
    external: false,
    highlight: false,
  },
];

export default function KontakPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 overflow-hidden bg-white">
        {/* Hero */}
        <section className="relative border-b border-slate-100 bg-slate-50/70">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(1,70,79,0.09),transparent_50%)]" />

          <div className="relative mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 sm:py-28">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary-100 bg-white px-3.5 py-1.5 text-xs font-semibold text-primary-700 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
                HUBUNGI KAMI
              </div>

              <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-bold leading-[1.15] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Mari mulai percakapan{" "}
                <span className="text-primary-600">bersama kami.</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Punya pertanyaan atau ingin mengenal Studiora lebih jauh?
                Ceritakan kebutuhan yayasan Anda. Tim kami siap membantu
                menemukan solusi yang tepat.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Contact channels */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">
                    Saluran Komunikasi
                  </p>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    Kami siap mendengarkan.
                  </h2>
                </div>

                <p className="max-w-sm text-sm leading-6 text-slate-500">
                  Pilih cara komunikasi yang paling nyaman untuk Anda.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-3">
              {channels.map((ch, i) => (
                <Reveal key={ch.title} delay={i * 100}>
                  <div
                    className={`group flex h-full flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 ${
                      ch.highlight
                        ? "border-primary-200 bg-primary-50/40 shadow-sm hover:shadow-xl hover:shadow-primary-800/5"
                        : "border-slate-200 bg-white hover:border-primary-200 hover:shadow-xl hover:shadow-slate-200/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                          ch.highlight
                            ? "bg-primary-600 text-white"
                            : "bg-primary-50 text-primary-600 group-hover:bg-primary-600 group-hover:text-white"
                        }`}
                      >
                        <ch.icon className="h-5 w-5" />
                      </div>

                      <span className="text-sm font-semibold tracking-wider text-slate-300">
                        {ch.number}
                      </span>
                    </div>

                    <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-primary-600">
                      {ch.subtitle}
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-slate-950">
                      {ch.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">
                      {ch.description}
                    </p>

                    {ch.action && (
                      <a
                        href={ch.href!}
                        target={ch.external ? "_blank" : undefined}
                        rel={ch.external ? "noopener noreferrer" : undefined}
                        className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                          ch.highlight
                            ? "bg-primary-600 text-white shadow-sm shadow-primary-800/15 hover:bg-primary-700"
                            : "border border-slate-200 bg-white text-slate-700 hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700"
                        }`}
                      >
                        {ch.action}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}

                    {!ch.action && (
                      <div className="mt-7 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
                        <p className="text-sm font-semibold text-slate-800">
                          Senin – Jumat
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          08.00 – 17.00 WIB
                        </p>
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Response information */}
        <section className="border-y border-slate-100 bg-slate-50/70 py-14">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
            <Reveal>
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-700">
                  <Headset className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Dukungan yang mudah dijangkau
                  </h3>
                  <p className="mt-1 max-w-xl text-sm leading-6 text-slate-500">
                    Kami mengutamakan komunikasi yang jelas dan membantu setiap
                    pertanyaan Anda mendapatkan perhatian yang tepat.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="flex shrink-0 items-center gap-2 text-sm font-medium text-primary-700">
                <CheckCircle2 className="h-4 w-4" />
                Siap membantu kebutuhan Anda
              </div>
            </Reveal>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl bg-[#012e34] px-7 py-14 text-center sm:px-12 sm:py-16">
                <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-primary-500/20 blur-3xl" />
                <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-accent-500/15 blur-3xl" />

                <div className="relative mx-auto max-w-2xl">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-400/30 bg-accent-400/10 text-accent-400">
                    <MessageCircle className="h-5 w-5" />
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-accent-400">
                    Mari Berkolaborasi
                  </p>

                  <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                    Saatnya pengelolaan pendidikan menjadi lebih mudah.
                  </h2>

                  <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-primary-50/70 sm:text-base">
                    Ceritakan kebutuhan institusi Anda dan temukan bagaimana
                    Studiora dapat membantu mengelola pendidikan dalam satu
                    ekosistem digital.
                  </p>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-accent-500 px-6 py-3.5 text-sm font-bold text-primary-950 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-accent-400"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Mulai Konsultasi
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

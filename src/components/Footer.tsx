import { Award, Check, ChevronRight, Sparkles } from "lucide-react";
import Logo from "./Logo";
import Reveal from "./Reveal";
import { WHATSAPP_URL, EMAIL } from "@/lib/site";

const eliminatedCosts = [
  "Biaya Pembuatan Aplikasi",
  "Biaya Hosting Tahunan",
  "Biaya Domain Tahunan",
  "Biaya Maintenance",
  "Biaya Rekrut Tim IT",
  "Biaya Pengembangan Fitur Baru",
];

export function CTA() {
  return (
    <section id="cta" className="bg-white px-4 py-16 dark:bg-slate-950 sm:px-6 lg:py-20">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-linear-to-br from-[#01464f] via-[#025964] to-[#0a4a55] px-6 py-12 shadow-xl sm:px-12 sm:py-14">
          <div className="grid-pattern-dark absolute inset-0" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-amber-400/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            {/* LEFT */}
            <div className="text-left lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                Mulai Sekarang
              </span>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Mulai Digitalisasi Sekolah Anda Hari Ini!
              </h2>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-primary-100">
                Dengan Studiora, Anda tidak perlu lagi memikirkan semuanya —
                semua sudah kami tangani.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="/paket"
                  className="group inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-md transition hover:bg-amber-400"
                >
                  Daftar Sekarang
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Konsultasi Gratis
                </a>
              </div>
            </div>

            {/* RIGHT */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-6 text-left backdrop-blur-sm">
                <p className="text-xs font-medium text-primary-100 sm:text-sm">
                  Menggunakan Studiora menghilangkan kebutuhan:
                </p>

                <ul className="mt-4 space-y-2.5">
                  {eliminatedCosts.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm font-medium text-white"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500 text-slate-950">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center gap-2.5 border-t border-white/15 pt-4 text-xs text-primary-100 sm:text-sm">
                  <Award className="h-4 w-4 shrink-0 text-amber-400" />
                  <p>
                    <strong className="font-semibold text-white">
                      Semua sudah kami tangani
                    </strong>{" "}
                    — Anda fokus mendidik.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

const footerLinks = {
  Produk: [
    { label: "Fitur", href: "/fitur" },
    { label: "Cara Kerja", href: "/#cara-kerja" },
    { label: "Paket & Harga", href: "/paket" },
    { label: "FAQ", href: "/#faq" },
  ],
  Perusahaan: [
    { label: "Tentang Kami", href: "/tentang" },
    { label: "Kontak", href: "/kontak" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Sistem manajemen yayasan sekolah modern — absensi, keuangan, rapor,
              dan portal orang tua dalam satu tempat.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {title}
              </h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Kontak
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href="mailto:halo@studiora.id" className="transition-colors hover:text-white">
                  halo@studiora.id
                </a>
              </li>
              <li>
                <a href="tel:+6281200000000" className="transition-colors hover:text-white">
                  +62 812-0000-0000
                </a>
              </li>
              <li className="text-slate-500">Jakarta, Indonesia</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 sm:flex-row">
          <p className="text-xs">
            © 2026 Studiora. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex gap-6 text-xs">
            <a href="/privacy" className="transition-colors hover:text-white">
              Kebijakan Privasi
            </a>
            <a href="/terms" className="transition-colors hover:text-white">
              Syarat &amp; Ketentuan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

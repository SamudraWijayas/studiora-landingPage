import { ArrowRight } from "lucide-react";
import Logo from "./Logo";
import Reveal from "./Reveal";

export function CTA() {
  return (
    <section id="cta" className="bg-white px-4 pb-24 sm:px-6">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 via-primary-800 to-primary-950 px-6 py-16 text-center sm:px-12">
          <div className="grid-pattern-dark absolute inset-0" aria-hidden="true" />
          <div
            className="absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-primary-400/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Siap modernisasi yayasan sekolah Anda?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-primary-100 sm:text-lg">
              Coba gratis 30 hari — tanpa kartu kredit, tanpa komitmen. Tim kami
              bantu setup dari nol.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#harga"
                className="group inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-base font-bold text-primary-800 shadow-[0_4px_16px_rgba(0,0,0,0.2)] transition-all hover:bg-primary-50"
              >
                Mulai Gratis 30 Hari
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10"
              >
                Hubungi Tim Kami
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

const footerLinks = {
  Produk: [
    { label: "Fitur", href: "#fitur" },
    { label: "Cara Kerja", href: "#cara-kerja" },
    { label: "Harga", href: "#harga" },
    { label: "FAQ", href: "#faq" },
  ],
  Perusahaan: [
    { label: "Tentang Kami", href: "/about" },
    { label: "Blog", href: "#" },
    { label: "Karier", href: "#" },
    { label: "Kontak", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-700">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.908a2 2 0 0 0 1.66 0z" />
                  <path d="M22 10v6" />
                  <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                </svg>
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                Studiora
              </span>
            </span>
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

import { ArrowRight } from "lucide-react";
import Logo from "./Logo";
import Reveal from "./Reveal";
import { WHATSAPP_URL, EMAIL } from "@/lib/site";

export function CTA() {
  return (
    <section id="cta" className="bg-white px-4 pb-24 sm:px-6">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 via-primary-800 to-primary-950 px-6 py-16 text-center sm:px-12">
          <div className="grid-pattern-dark absolute inset-0" aria-hidden="true" />
          <div
            className="absolute -top-24 left-1/2 h-64 w-xl -translate-x-1/2 rounded-full bg-primary-400/20 blur-3xl"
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
                href="/paket"
                className="group inline-flex items-center gap-2 rounded-xl bg-accent-500 px-7 py-3.5 text-base font-bold text-primary-950 shadow-[0_4px_16px_rgba(253,153,2,0.3)] transition-all hover:bg-accent-400"
              >
                Lihat Paket &amp; Harga
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10"
              >
                Chat Tim Kami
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

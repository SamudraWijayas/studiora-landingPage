import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ShieldCheck, ChevronRight, FileText, Scale, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan | Studiora",
  description:
    "Syarat dan ketentuan penggunaan layanan Studiora — sistem manajemen yayasan sekolah.",
};

const sections = [
  {
    title: "Penerimaan Syarat",
    body: (
      <>
        Dengan membuat akun, mengakses, atau menggunakan platform Studiora
        (&ldquo;Layanan&rdquo;), Anda (&ldquo;Pengguna&rdquo;) menyatakan telah
        membaca, memahami, dan menyetujui Syarat &amp; Ketentuan ini. Jika Anda
        menggunakan Layanan mewakili yayasan atau lembaga, Anda menjamin bahwa
        Anda berwenang untuk mengikat yayasan tersebut pada syarat ini.
      </>
    ),
  },
  {
    title: "Deskripsi Layanan",
    body: (
      <>
        Studiora adalah platform perangkat lunak sebagai layanan (SaaS) untuk
        pengelolaan yayasan sekolah, yang mencakup antara lain manajemen siswa
        dan kelas, absensi, penagihan dan pembayaran, rapor akademik, ujian
        online, manajemen kantin, serta portal orang tua. Fitur yang tersedia
        dapat berbeda sesuai paket langganan yang dipilih.
      </>
    ),
  },
  {
    title: "Akun dan Keamanan",
    body: (
      <>
        <p>
          Pengguna bertanggung jawab menjaga kerahasiaan kredensial akun dan
          seluruh aktivitas yang terjadi di bawah akunnya. Studiora berhak
          menangguhkan akun yang menunjukkan aktivitas mencurigakan, pelanggaran
          syarat ini, atau aktivitas yang membahayakan keamanan Layanan.
        </p>
        <p className="mt-4">
          Setiap yayasan bertanggung jawab memastikan hanya personel yang
          berwenang yang diberi akses, dan memperbarui hak akses (peran) ketika
          terjadi perubahan kepegawaian.
        </p>
      </>
    ),
  },
  {
    title: "Uji Coba, Paket, dan Pembayaran",
    body: (
      <ul className="list-disc space-y-3 pl-5 marker:text-primary-600">
        <li>
          Setiap yayasan berhak atas uji coba gratis <strong>30 hari</strong>{" "}
          sebanyak satu kali.
        </li>
        <li>
          Paket berbayar berlaku selama <strong>30 hari</strong> sejak langganan
          diaktifkan dan diperpanjang secara otomatis kecuali dibatalkan sebelum
          masa aktif berakhir.
        </li>
        <li>
          Harga yang tercantum belum termasuk pajak pertambahan nilai (PPN) dan
          dapat berubah dengan pemberitahuan paling lambat 30 hari sebelum
          berlaku.
        </li>
        <li>
          Pembayaran diproses melalui penyedia pembayaran pihak ketiga. Studiora
          tidak menyimpan data kartu kredit atau rekening Anda.
        </li>
        <li>
          Pembayaran yang sudah dilakukan tidak dapat dikembalikan, kecuali
          diwajibkan oleh ketentuan peraturan perundang-undangan yang berlaku.
        </li>
      </ul>
    ),
  },
  {
    title: "Penggunaan yang Wajar",
    body: (
      <>
        Anda setuju untuk tidak: (a) menyalin, memodifikasi, atau
        mendistribusikan Layanan; (b) menggunakan Layanan untuk aktivitas
        ilegal, penipuan, atau pelanggaran hak pihak ketiga; (c) mencoba membuka
        akses tanpa izin, melakukan scraping berlebihan, atau mengganggu
        ketersediaan Layanan; serta (d) mengunggah materi yang melanggar hukum
        atau hak orang lain.
      </>
    ),
  },
  {
    title: "Data dan Konten Pengguna",
    body: (
      <>
        Anda tetap memiliki kepemilikan atas data sekolah dan konten yang Anda
        masukkan ke dalam Layanan. Anda memberikan Studiora lisensi untuk
        memproses data tersebut sejauh diperlukan untuk menyediakan Layanan.
        Studiora tidak menjual data Anda kepada pihak ketiga. Ketentuan lebih
        lanjut mengenai pemrosesan data pribadi diatur dalam{" "}
        <Link
          href="/privacy"
          className="font-semibold text-primary-600 underline decoration-primary-300 underline-offset-4 transition hover:text-primary-800"
        >
          Kebijakan Privasi
        </Link>
        .
      </>
    ),
  },
  {
    title: "Keterbatasan Tanggung Jawab",
    body: (
      <>
        Layanan disediakan &ldquo;sebagaimana adanya&rdquo; tanpa jaminan apa
        pun, baik tersurat maupun tersirat, termasuk ketersediaan, akurasi, dan
        kesesuaian untuk tujuan tertentu, sejauh diizinkan hukum. Studiora tidak
        bertanggung jawab atas kerugian tidak langsung, kehilangan keuntungan,
        atau kehilangan data yang timbul dari penggunaan atau ketidakmampuan
        menggunakan Layanan, kecuali disebabkan oleh kelalaian berat dari
        Studiora.
      </>
    ),
  },
  {
    title: "Pengakhiran Layanan",
    body: (
      <>
        Anda dapat berhenti menggunakan Layanan kapan saja. Studiora dapat
        menangguhkan atau mengakhiri akses apabila syarat ini dilanggar, dengan
        pemberitahuan wajar sejauh memungkinkan. Setelah pengakhiran, data Anda
        disimpan sesuai periode retensi yang dijelaskan dalam Kebijakan Privasi,
        lalu dihapus atau dianonimkan.
      </>
    ),
  },
  {
    title: "Perubahan Syarat",
    body: (
      <>
        Studiora dapat memperbarui syarat ini sewaktu-waktu. Perubahan material
        akan diberitahukan melalui email atau pemberitahuan dalam Layanan paling
        lambat 30 hari sebelum berlaku. Penggunaan Layanan setelah perubahan
        berlaku merupakan persetujuan Anda atas versi terbaru.
      </>
    ),
  },
  {
    title: "Hukum yang Berlaku",
    body: (
      <>
        Syarat ini diatur oleh hukum Negara Republik Indonesia. Setiap sengketa
        yang timbul akan diselesaikan secara musyawarah; apabila tidak tercapai,
        diselesaikan melalui pengadilan yang berwenang di wilayah Republik
        Indonesia.
      </>
    ),
  },
  {
    title: "Kontak",
    body: (
      <>
        Pertanyaan mengenai syarat ini dapat disampaikan ke{" "}
        <a
          href="mailto:halo@studiora.id"
          className="font-semibold text-primary-600 underline decoration-primary-300 underline-offset-4 transition hover:text-primary-800"
        >
          halo@studiora.id
        </a>
        .
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 bg-white">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-slate-50">
          <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-primary-100/70 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 left-1/3 h-72 w-72 rounded-full bg-primary-50 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-primary-700 shadow-sm">
                <Scale className="h-3.5 w-3.5" />
                Informasi Legal
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                Syarat &amp; <span className="text-primary-600">Ketentuan</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
                Ketentuan yang mengatur penggunaan platform Studiora. Mohon
                membaca setiap bagian dengan saksama sebelum menggunakan layanan
                kami.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <FileText className="h-4 w-4 text-primary-600" />
                  Dokumen Ketentuan Layanan
                </span>
                <span className="h-1 w-1 rounded-full bg-slate-300" />
                <span>Terakhir diperbarui: 8 Desember 2026</span>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14">
            {/* Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_-18px_rgba(15,23,42,0.18)]">
                  <div className="border-b border-slate-100 px-5 py-5">
                    <div className="flex items-center gap-2.5">
                      <div className="h-5 w-1 rounded-full bg-primary-600" />
                      <p className="text-sm font-bold tracking-tight text-slate-900">
                        Daftar Isi
                      </p>
                    </div>
                    <p className="mt-1.5 pl-3.5 text-xs text-slate-400">
                      Navigasi syarat dan ketentuan
                    </p>
                  </div>

                  <nav className="max-h-[calc(100vh-300px)] space-y-1 overflow-y-auto p-3">
                    {sections.map((section, index) => (
                      <a
                        key={section.title}
                        href={`#pasal-${index + 1}`}
                        className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-200 hover:bg-primary-50/80"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-[11px] font-semibold tabular-nums text-slate-400 transition-colors group-hover:bg-primary-100 group-hover:text-primary-600">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="min-w-0 flex-1 text-[13px] font-medium leading-5 text-slate-600 transition-colors group-hover:text-primary-700">
                          {section.title}
                        </span>

                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-primary-600" />
                      </a>
                    ))}
                  </nav>

                  <div className="mx-4 mb-4 rounded-xl bg-primary-50/70 p-4">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-sm">
                        <ShieldCheck className="h-4 w-4 text-primary-600" />
                      </div>
                      <span className="text-xs font-semibold text-primary-800">
                        Ketentuan Layanan
                      </span>
                    </div>
                    <p className="mt-2.5 text-[11px] leading-[1.7] text-primary-800/65">
                      Panduan penggunaan Studiora bagi seluruh pengguna
                      platform.
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            {/* Article */}
            <article className="min-w-0">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9 lg:p-10">
                <div className="mb-9 rounded-xl border border-primary-100 bg-primary-50/60 p-5">
                  <div className="flex gap-3">
                    <Scale className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
                    <div>
                      <h2 className="text-sm font-bold text-primary-900">
                        Selamat datang di Studiora
                      </h2>
                      <p className="mt-1.5 text-sm leading-6 text-primary-800/75">
                        Syarat &amp; Ketentuan ini berlaku untuk seluruh
                        pengguna platform Studiora. Dengan menggunakan layanan
                        kami, Anda dianggap telah membaca dan menyetujui
                        ketentuan yang tercantum dalam dokumen ini.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-0">
                  {sections.map((section, index) => (
                    <section
                      key={section.title}
                      id={`pasal-${index + 1}`}
                      className="scroll-mt-28 border-b border-slate-100 py-7 first:pt-0 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-start gap-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-xs font-bold tabular-nums text-primary-600">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <div className="min-w-0 flex-1">
                          <h2 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                            {section.title}
                          </h2>
                          <div className="mt-3 text-sm leading-7 text-slate-600 [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-slate-800">
                            {section.body}
                          </div>
                        </div>
                      </div>
                    </section>
                  ))}
                </div>
              </div>

              {/* Contact card */}
              <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                    <Mail className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Masih ada pertanyaan?
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Hubungi tim Studiora untuk pertanyaan seputar ketentuan
                      layanan.
                    </p>
                  </div>
                </div>

                <a
                  href="mailto:halo@studiora.id"
                  className="inline-flex shrink-0 items-center justify-center rounded-xl bg-primary-600 px-5 py-3 text-xs font-semibold text-white transition hover:bg-primary-700"
                >
                  Hubungi Kami
                  <ChevronRight className="ml-2 h-4 w-4" />
                </a>
              </div>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

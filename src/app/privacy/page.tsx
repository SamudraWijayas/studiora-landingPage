import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  ShieldCheck,
  LockKeyhole,
  ChevronRight,
  FileText,
  ArrowUpRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Kebijakan Privasi | Studiora",
  description:
    "Kebijakan privasi Studiora — bagaimana kami mengumpulkan, menggunakan, dan melindungi data yayasan, guru, siswa, dan orang tua.",
};

const sections = [
  {
    title: "Data yang Kami Kumpulkan",
    body: (
      <ul className="list-disc space-y-3 pl-5 marker:text-emerald-600">
        <li>
          <strong className="text-slate-800">Data akun</strong> — nama, email,
          nomor telepon, dan peran pengurus yayasan.
        </li>
        <li>
          <strong className="text-slate-800">Data sekolah</strong> — profil
          yayasan, unit sekolah, tahun ajaran, rombel, jadwal, serta data siswa,
          guru, dan pegawai yang dimasukkan atau disinkronkan (mis. dari
          Dapodik).
        </li>
        <li>
          <strong className="text-slate-800">Data transaksi</strong> — tagihan
          SPP, pembayaran, saldo wallet siswa, dan transaksi kantin.
        </li>
        <li>
          <strong className="text-slate-800">Data aktivitas</strong> — absensi,
          nilai, jurnal mengajar, dan penggunaan Layanan untuk kebutuhan
          operasional serta keamanan.
        </li>
        <li>
          <strong className="text-slate-800">Data teknis</strong> — alamat IP,
          jenis perangkat, dan log akses.
        </li>
      </ul>
    ),
  },
  {
    title: "Tujuan Pemrosesan",
    body: (
      <>
        Kami memproses data untuk: (a) menyediakan dan mengoperasikan Layanan;
        (b) memproses pembayaran dan langganan; (c) mengirim notifikasi terkait
        Layanan (tagihan, absensi, nilai); (d) meningkatkan mutu dan keamanan
        Layanan; serta (e) memenuhi kewajiban hukum yang berlaku.
      </>
    ),
  },
  {
    title: "Dasar Hukum",
    body: (
      <>
        Pemrosesan data pribadi dilakukan berdasarkan persetujuan Anda serta
        sebagaimana diatur dalam{" "}
        <strong className="text-slate-800">
          Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi
        </strong>{" "}
        dan peraturan pelaksananya. Untuk data siswa yang merupakan anak, kami
        memproses atas dasar persetujuan orang tua atau wali.
      </>
    ),
  },
  {
    title: "Berbagi Data dengan Pihak Ketiga",
    body: (
      <>
        Kami hanya membagikan data sejauh diperlukan kepada: penyedia layanan
        pembayaran (payment gateway), sistem Dapodik yang dioperasikan
        pemerintah, penyedia infrastruktur cloud, dan pihak berwenang apabila
        diwajibkan hukum. Kami tidak menjual data pribadi kepada pihak ketiga.
      </>
    ),
  },
  {
    title: "Retensi dan Penghapusan",
    body: (
      <>
        Data dipertahankan selama akun aktif dan selama diperlukan untuk
        penyediaan Layanan. Setelah yayasan berhenti berlangganan, data disimpan
        sementara untuk periode wajar (maksimal 30 hari) agar dapat dikembalikan
        (export), lalu dihapus atau dianonimkan secara aman, kecuali kewajiban
        hukum mensyaratkan penyimpanan lebih lama.
      </>
    ),
  },
  {
    title: "Keamanan Data",
    body: (
      <>
        Kami menerapkan enkripsi saat data dikirim dan disimpan, pembatasan
        akses berdasarkan peran (role-based access), autentikasi dua faktor,
        pencatatan akses, serta pencadangan berkala. Tidak ada sistem yang
        sepenuhnya bebas risiko — jika terjadi insiden yang memengaruhi data
        pribadi, kami akan memberitahukan Anda dan pihak berwenang sesuai
        ketentuan UU PDP.
      </>
    ),
  },
  {
    title: "Hak Anda sebagai Subjek Data",
    body: (
      <>
        Sesuai UU PDP, Anda berhak memperoleh akses, memperbaiki, menghapus,
        menarik persetujuan, dan menolak pemrosesan data Anda. Permintaan dapat
        diajukan ke email kami di bawah; kami akan menindaklanjuti dalam waktu
        paling lambat 30 hari kerja.
      </>
    ),
  },
  {
    title: "Data Siswa dan Anak",
    body: (
      <>
        Sistem ini memproses data anak demi kepentingan pendidikan (absensi,
        nilai, rapor). Penggunaan atas nama siswa harus didasarkan pada
        persetujuan orang tua atau wali, dan yayasan bertanggung jawab
        memastikan data yang dimasukkan adalah data yang benar dan sah.
      </>
    ),
  },
  {
    title: "Cookie",
    body: (
      <>
        Studiora menggunakan cookie yang diperlukan untuk menjaga sesi login dan
        keamanan Layanan. Kami tidak menggunakan cookie periklanan pihak ketiga
        untuk melacak aktivitas Anda di luar Layanan.
      </>
    ),
  },
  {
    title: "Perubahan Kebijakan",
    body: (
      <>
        Kebijakan ini dapat diperbarui sewaktu-waktu. Perubahan material akan
        diberitahukan melalui email atau pemberitahuan dalam Layanan paling
        lambat 30 hari sebelum berlaku.
      </>
    ),
  },
  {
    title: "Kontak",
    body: (
      <>
        Pertanyaan, permintaan data, atau keluhan privasi dapat disampaikan ke{" "}
        <a
          href="mailto:halo@studiora.id"
          className="font-semibold text-emerald-700 underline decoration-emerald-200 underline-offset-4 transition-colors hover:text-emerald-900"
        >
          halo@studiora.id
        </a>{" "}
        — kami menunjuk penanggung jawab perlindungan data pribadi (Data
        Protection Officer) untuk menindaklanjuti permintaan Anda.
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 bg-white">
        {/* Hero */}
        <section className="relative border-b border-slate-100 bg-slate-50/70">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.09),transparent_50%)]" />

          <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm">
                <LockKeyhole className="h-3.5 w-3.5" />
                LEGAL & PRIVASI
              </div>

              <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Kebijakan Privasi
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Komitmen kami dalam menjaga informasi dan melindungi data
                pribadi setiap pengguna ekosistem Studiora.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <FileText className="h-4 w-4 text-emerald-700" />
                  Dokumen Kebijakan
                </span>
                <span className="h-1 w-1 rounded-full bg-slate-300" />
                <span>Terakhir diperbarui: 8 Desember 2026</span>
              </div>
            </div>
          </div>
        </section>

        {/* Privacy highlight */}
        <section className="border-b border-slate-100 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <ShieldCheck className="h-5 w-5" />
              </div>

              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Privasi dan keamanan adalah prioritas kami
                </h2>
                <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-500">
                  Kami berkomitmen mengelola data pribadi secara bertanggung
                  jawab sesuai dengan ketentuan Undang-Undang Pelindungan Data
                  Pribadi yang berlaku di Indonesia.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Document */}
        <section className="bg-slate-50/60 py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
            {/* Table of contents */}

            {/* Table of contents */}

            <aside className="hidden lg:block">
              <div className="sticky top-28 self-start">
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_-18px_rgba(15,23,42,0.18)]">
                  <div className="border-b border-slate-100 px-5 py-5">
                    <div className="flex items-center gap-2.5">
                      <div className="h-5 w-1 rounded-full bg-emerald-600" />
                      <p className="text-sm font-bold tracking-tight text-slate-900">
                        Daftar Isi
                      </p>
                    </div>
                    <p className="mt-1.5 pl-3.5 text-xs text-slate-400">
                      Navigasi kebijakan privasi
                    </p>
                  </div>

                  <nav className="space-y-1 p-3">
                    {sections.map((section, index) => (
                      <a
                        key={section.title}
                        href={`#pasal-${index + 1}`}
                        className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-200 hover:bg-emerald-50/80"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-[11px] font-semibold tabular-nums text-slate-400 transition-colors group-hover:bg-emerald-100 group-hover:text-emerald-700">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="min-w-0 flex-1 text-[13px] font-medium leading-5 text-slate-600 transition-colors group-hover:text-emerald-800">
                          {section.title}
                        </span>

                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-emerald-600" />
                      </a>
                    ))}
                  </nav>

                  <div className="mx-4 mb-4 rounded-xl bg-emerald-50/70 p-4">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-sm">
                        <ShieldCheck className="h-4 w-4 text-emerald-700" />
                      </div>
                      <span className="text-xs font-semibold text-emerald-900">
                        Komitmen Privasi
                      </span>
                    </div>

                    <p className="mt-2.5 text-[11px] leading-[1.7] text-emerald-900/65">
                      Pelindungan data pribadi mengacu pada UU No. 27 Tahun
                      2022.
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main content */}
            <article className="min-w-0">
              <div className="rounded-2xl border border-slate-200 bg-white px-6 py-8 shadow-sm sm:px-9 sm:py-10">
                <div className="border-b border-slate-100 pb-7">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                    Ketentuan Privasi
                  </p>

                  <h2 className="mt-3 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
                    Informasi dan Perlindungan Data Pengguna
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    Kebijakan Privasi ini menjelaskan bagaimana Studiora
                    mengumpulkan, menggunakan, dan melindungi informasi yayasan,
                    guru, siswa, serta orang tua. Kami memproses data pribadi
                    sesuai{" "}
                    <strong className="text-slate-800">
                      UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi
                    </strong>{" "}
                    (UU PDP).
                  </p>
                </div>

                <div className="divide-y divide-slate-100">
                  {sections.map((section, index) => (
                    <section
                      key={section.title}
                      id={`pasal-${index + 1}`}
                      className="scroll-mt-28 py-7 first:pt-8 last:pb-0"
                    >
                      <div className="flex items-start gap-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-xs font-bold text-emerald-800">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <div className="min-w-0 flex-1">
                          <h3 className="text-base font-bold leading-7 text-slate-900">
                            {section.title}
                          </h3>

                          <div className="mt-3 text-sm leading-7 text-slate-600 [&_a]:break-all">
                            {section.body}
                          </div>
                        </div>
                      </div>
                    </section>
                  ))}
                </div>

                {/* Document footer */}
                <div className="mt-9 border-t border-slate-100 pt-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-5 text-slate-400">
                      Kebijakan Privasi Studiora
                      <br />
                      Terakhir diperbarui 8 Desember 2026
                    </p>

                    <a
                      href="mailto:halo@studiora.id"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-900"
                    >
                      Hubungi Kami
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Bottom information */}
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-start gap-3">
                  <LockKeyhole className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />

                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Memiliki pertanyaan mengenai privasi?
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      Jika Anda memiliki pertanyaan atau ingin mengajukan
                      permintaan terkait data pribadi, silakan hubungi tim
                      Studiora melalui email.
                    </p>

                    <a
                      href="mailto:halo@studiora.id"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-900"
                    >
                      halo@studiora.id
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

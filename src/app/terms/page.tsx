import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan | Studiora",
  description:
    "Syarat dan ketentuan penggunaan layanan Studiora — sistem manajemen yayasan sekolah.",
};

const sections = [
  {
    title: "1. Penerimaan Syarat",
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
    title: "2. Deskripsi Layanan",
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
    title: "3. Akun dan Keamanan",
    body: (
      <>
        <p>
          Pengguna bertanggung jawab menjaga kerahasiaan kredensial akun dan
          seluruh aktivitas yang terjadi di bawah akunnya. Studiora berhak
          menangguhkan akun yang menunjukkan aktivitas mencurigakan, pelanggaran
          syarat ini, atau aktivitas yang membahayakan keamanan Layanan.
        </p>
        <p className="mt-3">
          Setiap yayasan bertanggung jawab memastikan hanya personel yang
          berwenang yang diberi akses, dan memperbarui hak akses (peran) ketika
          terjadi perubahan kepegawaian.
        </p>
      </>
    ),
  },
  {
    title: "4. Uji Coba, Paket, dan Pembayaran",
    body: (
      <>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Setiap yayasan berhak atas uji coba gratis <strong>30 hari</strong>{" "}
            sebanyak satu kali.
          </li>
          <li>
            Paket berbayar berlaku selama <strong>30 hari</strong> sejak
            langganan diaktifkan dan diperpanjang secara otomatis kecuali
            dibatalkan sebelum masa aktif berakhir.
          </li>
          <li>
            Harga yang tercantum belum termasuk pajak pertambahan nilai (PPN)
            dan dapat berubah dengan pemberitahuan paling lambat 30 hari sebelum
            berlaku.
          </li>
          <li>
            Pembayaran diproses melalui penyedia pembayaran pihak ketiga.
            Studiora tidak menyimpan data kartu kredit atau rekening Anda.
          </li>
          <li>
            Pembayaran yang sudah dilakukan tidak dapat dikembalikan, kecuali
            diwajibkan oleh ketentuan peraturan perundang-undangan yang berlaku.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "5. Penggunaan yang Wajar",
    body: (
      <>
        Anda setuju untuk tidak: (a) menyalin, memodifikasi, atau mendistribusikan
        Layanan; (b) menggunakan Layanan untuk aktivitas ilegal, penipuan, atau
        pelanggaran hak pihak ketiga; (c) mencoba membuka akses tanpa izin,
        melakukan scraping berlebihan, atau mengganggu ketersediaan Layanan;
        serta (d) mengunggah materi yang melanggar hukum atau hak orang lain.
      </>
    ),
  },
  {
    title: "6. Data dan Konten Pengguna",
    body: (
      <>
        Anda tetap memiliki kepemilikan atas data sekolah dan konten yang Anda
        masukkan ke dalam Layanan. Anda memberikan Studiora lisensi untuk
        memproses data tersebut sejauh diperlukan untuk menyediakan Layanan.
        Studiora tidak menjual data Anda kepada pihak ketiga. Ketentuan lebih
        lanjut mengenai pemrosesan data pribadi diatur dalam{" "}
        <a href="/privacy" className="font-semibold text-primary-600 hover:underline">
          Kebijakan Privasi
        </a>
        .
      </>
    ),
  },
  {
    title: "7. Keterbatasan Tanggung Jawab",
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
    title: "8. Pengakhiran Layanan",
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
    title: "9. Perubahan Syarat",
    body: (
      <>
        Studiora dapat memperbarui syarat ini sewaktu-waktu. Perubahan
        material akan diberitahukan melalui email atau pemberitahuan dalam
        Layanan paling lambat 30 hari sebelum berlaku. Penggunaan Layanan
        setelah perubahan berlaku merupakan persetujuan Anda atas versi terbaru.
      </>
    ),
  },
  {
    title: "10. Hukum yang Berlaku",
    body: (
      <>
        Syarat ini diatur oleh hukum Negara Republik Indonesia. Setiap sengketa
        yang timbul akan diselesaikan secara musyawarah; apabila tidak
            tercapai, diselesaikan melalui pengadilan yang berwenang di wilayah
        Republik Indonesia.
      </>
    ),
  },
  {
    title: "11. Kontak",
    body: (
      <>
        Pertanyaan mengenai syarat ini dapat disampaikan ke{" "}
        <a
          href="mailto:halo@studiora.id"
          className="font-semibold text-primary-600 hover:underline"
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
        <section className="border-b border-slate-200 bg-slate-50 py-14">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary-600">
              Legal
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Syarat &amp; Ketentuan
            </h1>
            <p className="mt-3 text-sm text-slate-500">
              Terakhir diperbarui: 8 Desember 2026
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="mx-auto max-w-3xl space-y-9 px-4 text-sm leading-relaxed text-slate-600 sm:px-6">
            <p>
              Selamat datang di Studiora. Syarat &amp; Ketentuan ini berlaku
              untuk seluruh pengguna platform Studiora. Mohon membacanya
              dengan saksama.
            </p>
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-base font-bold text-slate-900">
                  {section.title}
                </h2>
                <div className="mt-3">{section.body}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

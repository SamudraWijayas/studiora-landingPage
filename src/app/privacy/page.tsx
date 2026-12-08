import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Kebijakan Privasi | Studiora",
  description:
    "Kebijakan privasi Studiora — bagaimana kami mengumpulkan, menggunakan, dan melindungi data yayasan, guru, siswa, dan orang tua.",
};

const sections = [
  {
    title: "1. Data yang Kami Kumpulkan",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Data akun</strong> — nama, email, nomor telepon, dan peran
          pengurus yayasan.
        </li>
        <li>
          <strong>Data sekolah</strong> — profil yayasan, unit sekolah, tahun
          ajaran, rombel, jadwal, serta data siswa, guru, dan pegawai yang
          dimasukkan atau disinkronkan (mis. dari Dapodik).
        </li>
        <li>
          <strong>Data transaksi</strong> — tagihan SPP, pembayaran, saldo
          wallet siswa, dan transaksi kantin.
        </li>
        <li>
          <strong>Data aktivitas</strong> — absensi, nilai, jurnal mengajar,
          dan penggunaan Layanan untuk kebutuhan operasional serta keamanan.
        </li>
        <li>
          <strong>Data teknis</strong> — alamat IP, jenis perangkat, dan log
          akses.
        </li>
      </ul>
    ),
  },
  {
    title: "2. Tujuan Pemrosesan",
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
    title: "3. Dasar Hukum",
    body: (
      <>
        Pemrosesan data pribadi dilakukan berdasarkan persetujuan Anda serta
        sebagaimana diatur dalam{" "}
        <strong>
          Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi
        </strong>{" "}
        dan peraturan pelaksananya. Untuk data siswa yang merupakan anak, kami
        memproses atas dasar persetujuan orang tua atau wali.
      </>
    ),
  },
  {
    title: "4. Berbagi Data dengan Pihak Ketiga",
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
    title: "5. Retensi dan Penghapusan",
    body: (
      <>
        Data dipertahankan selama akun aktif dan selama diperlukan untuk
        penyediaan Layanan. Setelah yayasan berhenti berlangganan, data
        disimpan sementara untuk periode wajar (maksimal 30 hari) agar dapat
        dikembalikan (export), lalu dihapus atau dianonimkan secara aman,
        kecuali kewajiban hukum mensyaratkan penyimpanan lebih lama.
      </>
    ),
  },
  {
    title: "6. Keamanan Data",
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
    title: "7. Hak Anda sebagai Subjek Data",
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
    title: "8. Data Siswa dan Anak",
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
    title: "9. Cookie",
    body: (
      <>
        Studiora menggunakan cookie yang diperlukan untuk menjaga sesi login dan
        keamanan Layanan. Kami tidak menggunakan cookie periklanan pihak ketiga
        untuk melacak aktivitas Anda di luar Layanan.
      </>
    ),
  },
  {
    title: "10. Perubahan Kebijakan",
    body: (
      <>
        Kebijakan ini dapat diperbarui sewaktu-waktu. Perubahan material akan
        diberitahukan melalui email atau pemberitahuan dalam Layanan paling
        lambat 30 hari sebelum berlaku.
      </>
    ),
  },
  {
    title: "11. Kontak",
    body: (
      <>
        Pertanyaan, permintaan data, atau keluhan privasi dapat disampaikan ke{" "}
        <a
          href="mailto:halo@studiora.id"
          className="font-semibold text-primary-600 hover:underline"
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
        <section className="border-b border-slate-200 bg-slate-50 py-14">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary-600">
              Legal
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Kebijakan Privasi
            </h1>
            <p className="mt-3 text-sm text-slate-500">
              Terakhir diperbarui: 8 Desember 2026
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="mx-auto max-w-3xl space-y-9 px-4 text-sm leading-relaxed text-slate-600 sm:px-6">
            <p>
              Kebijakan Privasi ini menjelaskan bagaimana Studiora mengumpulkan,
              menggunakan, dan melindungi informasi yayasan, guru, siswa, serta
              orang tua. Kami memproses data pribadi sesuai{" "}
              <strong>UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi</strong>{" "}
              (UU PDP).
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

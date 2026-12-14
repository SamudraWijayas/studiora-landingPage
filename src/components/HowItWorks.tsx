import {
  MessageCircle,
  MailCheck,
  CreditCard,
  Building2,
  Upload,
} from "lucide-react";
import Reveal from "./Reveal";

const steps = [
  {
    num: "01",
    icon: MessageCircle,
    title: "Chat Admin & Kirim Email",
    description:
      "Hubungi admin via WhatsApp dan kirimkan alamat email yayasan. Admin akan mengirimkan undangan akses ke email Anda.",
  },
  {
    num: "02",
    icon: MailCheck,
    title: "Registrasi via Link Email",
    description:
      "Buka email undangan dari Studiora, klik link registrasi yang dikirimkan, lalu lengkapi pendaftaran akun yayasan.",
  },
  {
    num: "03",
    icon: CreditCard,
    title: "Pilih Paket Langganan",
    description:
      "Pilih paket atau plan berlangganan sesuai kebutuhan sekolah untuk mengaktifkan fitur-fitur yang ingin digunakan.",
  },
  {
    num: "04",
    icon: Building2,
    title: "Tambahkan Unit Sekolah",
    description:
      "Tambahkan unit pendidikan di bawah yayasan (SD, SMP, SMA, atau kampus) beserta pengaturan tahun ajaran aktif.",
  },
  {
    num: "05",
    icon: Upload,
    title: "Impor Data Sekolah",
    description:
      "Unggah data siswa, guru, dan rombel lewat template Excel atau tarik langsung dari Dapodik — sekolah siap beroperasi.",
  },
];

export default function HowItWorks() {
  return (
    <section id="cara-kerja" className="scroll-mt-20 bg-slate-50 py-24 dark:bg-slate-900/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary-600 dark:text-primary-400">
            Cara Kerja
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Mulai dalam lima langkah mudah
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Tidak perlu tim IT atau migrasi berbulan-bulan. Tim kami pandu dari
            undangan hingga data siap jalan.
          </p>
        </Reveal>

        <div className="relative mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Connector line */}
          <div
            className="absolute top-8 left-[calc(10%+2rem)] right-[calc(10%+2rem)] hidden h-px bg-gradient-to-r from-primary-200 via-accent-400 to-primary-200 dark:from-primary-800 dark:via-accent-500/60 dark:to-primary-800 lg:block"
            aria-hidden="true"
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.num} delay={i * 100} className="relative">
                <div className="flex flex-col items-center text-center">
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-primary-200 bg-white shadow-[0_4px_16px_-4px_rgba(1,70,79,0.25)] dark:border-primary-800 dark:bg-slate-900">
                    <Icon className="h-6 w-6 text-primary-600 dark:text-primary-400" strokeWidth={2} />
                    <span className="absolute -top-2.5 -right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-accent-500 text-[11px] font-bold text-primary-950 shadow-sm">
                      {step.num}
                    </span>
                  </span>
                  <h3 className="mt-5 text-base font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

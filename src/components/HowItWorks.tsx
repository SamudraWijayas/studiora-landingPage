import { UserPlus, Upload, Rocket } from "lucide-react";
import Reveal from "./Reveal";

const steps = [
  {
    num: "01",
    icon: UserPlus,
    title: "Daftar & Atur Yayasan",
    description:
      "Buat akun gratis 30 hari, isi profil yayasan, tambahkan unit sekolah (SD, SMP, SMA), dan tentukan tahun ajaran aktif.",
  },
  {
    num: "02",
    icon: Upload,
    title: "Impor Data Sekolah",
    description:
      "Unggah daftar siswa dan guru dari template Excel, atau tarik langsung dari Dapodik — lalu susun rombel dan jadwal.",
  },
  {
    num: "03",
    icon: Rocket,
    title: "Aktifkan Modul",
    description:
      "Nyalakan absensi perangkat/QR, penagihan SPP, kantin cashless, atau CBT sesuai paket — undang orang tua ke portal, sekolah langsung beroperasi.",
  },
];

export default function HowItWorks() {
  return (
    <section id="cara-kerja" className="scroll-mt-20 bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary-600">
            Cara Kerja
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Siap jalan dalam tiga langkah
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Tidak perlu tim IT atau migrasi berbulan-bulan. Rata-rata yayasan
            selesai setup dalam satu hari.
          </p>
        </Reveal>

        <div className="relative mt-16 grid gap-10 md:grid-cols-3">
          {/* Connector line */}
          <div
            className="absolute top-8 left-[calc(16.66%+2rem)] right-[calc(16.66%+2rem)] hidden h-px bg-linear-to-r from-primary-200 via-accent-400 to-primary-200 md:block"
            aria-hidden="true"
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.num} delay={i * 120} className="relative">
                <div className="flex flex-col items-center text-center">
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-primary-200 bg-white shadow-[0_4px_16px_-4px_rgba(1,70,79,0.25)]">
                    <Icon className="h-6 w-6 text-primary-600" strokeWidth={2} />
                    <span className="absolute -top-2.5 -right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-accent-500 text-[11px] font-bold text-primary-950 shadow-sm">
                      {step.num}
                    </span>
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600">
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

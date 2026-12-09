import { ArrowRight, Check } from "lucide-react";
import Reveal from "./Reveal";
import { WHATSAPP_URL } from "@/lib/site";

const trustedBy = [
  "Yayasan Al-Hikmah",
  "SMP Cendekia Nusantara",
  "SMA Insan Cendekia",
  "Yayasan Bina Bangsa",
  "SD Tunas Harapan",
];

const stats = [
  { label: "Siswa Aktif", value: "1.248", delta: "+32" },
  { label: "SPP Terkumpul", value: "87%", delta: "+4%" },
  { label: "Kehadiran", value: "96%", delta: "+1,2%" },
];

const bars = [42, 55, 48, 63, 58, 72, 66, 78, 71, 84, 79, 92];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid-pattern hero-glow absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold text-primary-700">
              <span className="text-accent-500" aria-hidden="true">✦</span> Terintegrasi Dapodik
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15] lg:text-6xl">
              Satu sistem untuk seluruh{" "}
              <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 bg-clip-text text-transparent">
                yayasan sekolah
              </span>{" "}
              Anda
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              Absensi QR/RFID, penagihan SPP &amp; pembayaran online, ujian
              online (CBT), kantin cashless, rapor digital, hingga portal orang
              tua — semuanya terhubung dalam satu tempat. Sudah terintegrasi
              Dapodik siap jalan.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary-600 px-7 py-3.5 text-base font-semibold text-white shadow-[0_4px_16px_rgba(1,70,79,0.35)] transition-all hover:bg-primary-700 hover:shadow-[0_6px_24px_rgba(1,70,79,0.45)]"
              >
                Konsultasi Gratis via WhatsApp
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="/paket"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-base font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                Lihat Paket &amp; Harga
              </a>
            </div>
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-slate-500">
              <Check className="h-4 w-4 text-primary-600" /> Tanpa kartu kredit
              <span aria-hidden="true">·</span>
              <Check className="h-4 w-4 text-primary-600" /> Setup 10 menit
            </p>
          </Reveal>
        </div>

        {/* Dashboard mockup */}
        <Reveal delay={320} className="mt-16">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_64px_-16px_rgba(15,23,42,0.18)]">
            {/* Browser bar */}
            <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-amber-400" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" aria-hidden="true" />
              <div className="ml-3 hidden rounded-md bg-white px-3 py-1 text-xs text-slate-400 sm:block">
                app.studiora.id/dashboard
              </div>
            </div>

            {/* App body */}
            <div className="flex">
              {/* Mini sidebar */}
              <div className="hidden w-44 shrink-0 border-r border-slate-100 bg-slate-50/70 p-4 sm:block">
                <div className="mb-5 flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary-600 text-[10px] font-bold text-white">
                    S
                  </span>
                  <span className="text-sm font-bold text-slate-800">Studiora</span>
                </div>
                <div className="space-y-1.5">
                  {["Dashboard", "Siswa", "Absensi", "Keuangan", "Rapor", "Ekskul"].map(
                    (item, i) => (
                      <div
                        key={item}
                        className={`rounded-md px-3 py-1.5 text-xs ${
                          i === 0
                            ? "bg-primary-600 font-semibold text-white"
                            : "text-slate-500"
                        }`}
                      >
                        {item}
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Main content */}
              <div className="flex-1 p-5">
                <div className="grid grid-cols-3 gap-3">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-slate-100 bg-white p-3"
                    >
                      <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                        {stat.label}
                      </p>
                      <p className="mt-1 text-lg font-bold text-slate-800">
                        {stat.value}
                      </p>
                      <p className="text-[10px] font-semibold text-primary-600">
                        {stat.delta}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Bar chart */}
                <div className="mt-4 rounded-xl border border-slate-100 bg-white p-4">
                  <p className="text-xs font-semibold text-slate-700">
                    Penerimaan SPP 12 bulan
                  </p>
                  <div className="mt-3 flex h-24 items-end gap-1.5">
                    {bars.map((h, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-t-sm bg-gradient-to-t ${
                          i === bars.length - 1
                            ? "from-accent-500 to-accent-400"
                            : "from-primary-600 to-primary-400"
                        }`}
                        style={{ height: `${h}%` }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Trusted by */}
        <Reveal delay={120} className="mt-14">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
            Dipercaya yayasan di seluruh Indonesia
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
            {trustedBy.map((name) => (
              <span
                key={name}
                className="text-sm font-bold text-slate-400 sm:text-base"
              >
                {name}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

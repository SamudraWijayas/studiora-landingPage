import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Studiora | Sistem Manajemen Yayasan Sekolah",
  description:
    "Absensi, keuangan, rapor, ekstrakurikuler, hingga portal orang tua dalam satu sistem. Terintegrasi Dapodik dan siap untuk multi-unit yayasan.",
  keywords: [
    "sistem yayasan sekolah",
    "aplikasi administrasi sekolah",
    "software SPP",
    "absensi sekolah",
    "rapor digital",
    "portal orang tua",
    "Dapodik",
  ],
  openGraph: {
    title: "Studiora — Sistem Manajemen Yayasan Sekolah",
    description:
      "Kelola absensi, keuangan, rapor, dan portal orang tua yayasan Anda dalam satu sistem.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${plusJakarta.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('studiora-theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white font-sans text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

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
    <html lang="id" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Vazirmatn, Markazi_Text } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/shell/app-shell";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-vazir",
  display: "swap",
});

const markazi = Markazi_Text({
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-markazi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "آرام — سامانه مدیریت کلینیک روان",
  description:
    "سامانه مدیریت جلسات، مراجعین و روند درمان برای کلینیک سلامت روان آرام.",
};

export const viewport: Viewport = {
  themeColor: "#ECEEE9",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={`${vazir.variable} ${markazi.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-syne",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Edgar Bonilla G. - UI/UX Designer",
  description:
    "UI/UX case studies in healthcare, wellness, fitness and endurance - Osteoplus, Atlan Performance, and more. Remote-ready, bilingual ES/EN, Costa Rica.",
  icons: {
    icon: "/assets/(ed)-favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" className={`${syne.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}

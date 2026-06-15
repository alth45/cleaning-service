import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "AMR | Jasa Cleaning Professional",
  description:
    "Kiyome menghadirkan standar kebersihan ala Jepang — presisi, detail, dan ketelitian dalam setiap sudut ruangan Anda.",
  keywords: [
    "Kiyome",
    "cleaning service",
    "jasa cleaning",
    "deep cleaning",
    "office cleaning",
    "Jepang",
  ],
  authors: [{ name: "Kiyome Cleaning Service" }],
  openGraph: {
    title: "Kiyome — 清め | Jasa Cleaning Professional",
    description:
      "Standar kebersihan ala Jepang — presisi, detail, dan ketelitian.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${inter.variable} ${notoSansJP.variable} antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

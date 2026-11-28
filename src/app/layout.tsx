import type { Metadata } from "next";
import {
  Inter,
  Noto_Sans_Devanagari,
  Noto_Sans_Gurmukhi,
  Noto_Sans_Telugu,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-telugu",
  display: "swap",
});

const notoGurmukhi = Noto_Sans_Gurmukhi({
  subsets: ["gurmukhi"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-gurmukhi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ZehreenSe Bacho — Voice Pesticide Safety Guard",
  description:
    "Voice-first pesticide safety companion for Indian farmers. Speak a pesticide name to hear dilution, PPE, re-entry wait, and emergency antidote.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${notoDevanagari.variable} ${notoTelugu.variable} ${notoGurmukhi.variable}`}
    >
      <body className="min-h-screen bg-canvas font-sans text-gray-900">
        {children}
      </body>
    </html>
  );
}

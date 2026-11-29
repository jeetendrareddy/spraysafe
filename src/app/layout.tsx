import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <body className="min-h-screen bg-canvas font-sans text-gray-900">
        {children}
      </body>
    </html>
  );
}

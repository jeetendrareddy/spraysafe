import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpraySafe — Voice Pesticide Safety Guard",
  description:
    "Voice-first pesticide safety companion for Indian farmers. Speak a pesticide name to hear dilution, PPE, re-entry wait, and emergency antidote.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#166534",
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

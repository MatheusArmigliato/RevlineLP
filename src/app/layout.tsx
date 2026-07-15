import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Syncopate } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const displayFont = Syncopate({
  weight: ["400", "700"],
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "REVLINE PERFORMANCE",
  description: "ECU Remapping, Dyno Tuning, and Race Preparation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${jetbrainsMono.variable} ${displayFont.variable} antialiased`}
    >
      <body className="min-h-screen bg-bg-900 text-text-hi flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}

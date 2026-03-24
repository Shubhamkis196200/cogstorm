import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CogStorm - AI Agents That Actually Work",
    template: "%s | CogStorm",
  },
  description:
    "Deploy autonomous AI agents for enterprise back-office. Replace 30%+ of knowledge work with AI workers that handle finance, HR, procurement, legal, and customer ops.",
  keywords: [
    "AI agents",
    "enterprise automation",
    "AI workers",
    "back-office automation",
    "autonomous agents",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

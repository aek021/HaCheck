import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"] });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari" });

export const metadata: Metadata = {
  title: {
    default: "HaCheck - AI-Powered Cybersecurity Platform",
    template: "%s | HaCheck",
  },
  description:
    "Protect your digital life with HaCheck. Scan passwords, check email breaches, detect phishing URLs, and get AI-powered security advice.",
  keywords: [
    "cybersecurity",
    "Nepal",
    "password security",
    "phishing detection",
    "email breach checker",
    "AI security advisor",
    "digital safety",
    "HaCheck",
    "cybersecurity Nepal",
  ],
  authors: [{ name: "HaCheck" }],
  creator: "HaCheck",
  openGraph: {
    type: "website",
    locale: "en_NP",
    url: "https://hacheck.com",
    title: "HaCheck - AI-Powered Cybersecurity Platform",
    description:
      "Protect your digital life before attackers do. Scan, analyze, explain, fix, and protect.",
    siteName: "HaCheck",
  },
  twitter: {
    card: "summary_large_image",
    title: "HaCheck",
    description: "AI-Powered Personal Cybersecurity & Digital Safety Platform for Nepal",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.className} ${devanagari.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
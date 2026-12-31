
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import RegulatoryNoticeModal from "@/components/RegulatoryNoticeModal";
import KAYA from "@/components/KAYA";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kardb.com"),

  title: {
    default: "KARDB | Independent Equity Research",
    template: "%s | KARDB",
  },

  description:
    "KARDB Equity Research provides structured analysis of listed companies, business fundamentals, financial performance, valuation, industry context and market behaviour.",

  applicationName: "KARDB",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "KARDB | Independent Equity Research",
    description:
      "Explore structured equity research covering business fundamentals, financial performance, valuation, industry context and market behaviour.",
    url: "https://kardb.com",
    siteName: "KARDB",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "KARDB | Independent Equity Research",
    description:
      "Structured research on listed companies, financial performance, valuation and market behaviour.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col antialiased">
        {children}
        <RegulatoryNoticeModal />
        <KAYA />
      </body>
    </html>
  );
}

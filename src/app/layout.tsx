import type { Metadata } from "next";
import { Manrope, Syne, IBM_Plex_Mono } from "next/font/google";
import { OG_PORTFOLIO_IMAGE } from "@/lib/metadata";
import "./globals.css";

const display = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

const description =
  "Bilingual Business Systems Analyst, 4.5 years on Provista’s ViBE election software: California certification support and Nevada County’s 2026 General Election.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ccampana.dev"),
  title: "Caike Campana",
  description,
  openGraph: {
    title: "Caike Campana · Election software, made dependable",
    description,
    images: [OG_PORTFOLIO_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Caike Campana · Election software, made dependable",
    description,
    images: [OG_PORTFOLIO_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <noscript>
          <style>{".reveal-item{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body
        className={`${display.variable} ${sans.variable} ${mono.variable} font-sans`}
      >
        {children}
      </body>
    </html>
  );
}

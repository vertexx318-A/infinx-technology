import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const monoFont = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Infinex — Engineer. Automate. Dominate.",
  description:
    "Infinex architects intelligent digital systems, automates core business operations, and builds acquisition engines that position ambitious companies to lead their markets.",
  metadataBase: new URL("https://infinex.tech"),
  openGraph: {
    title: "Infinex — Engineer. Automate. Dominate.",
    description:
      "Intelligent systems, automation, acquisition, positioning, media, and protection — engineered for market-leading companies.",
    url: "https://infinex.tech",
    siteName: "Infinex",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}

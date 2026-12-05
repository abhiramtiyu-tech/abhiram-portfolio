import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Geist,
  Geist_Mono,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bricolage",
});
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

const description =
  "Front-end tech lead, sketch artist and photographer in Bengaluru. 11 years engineering large-scale web applications, with an eye shaped by butterfly photography and portrait sketching.";

export const metadata: Metadata = {
  title: "Abhiram Tiyu — Observe. Wait. Refine.",
  description,
  openGraph: {
    title: "Abhiram Tiyu — Observe. Wait. Refine.",
    description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${bricolage.variable} ${instrumentSerif.variable}`}
    >
      <body className="bg-canopy font-sans text-paper">{children}</body>
    </html>
  );
}

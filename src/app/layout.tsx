import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Shiranui Corp — Solarpunk, made real",
  description:
    "Shiranui Corp designs solar-powered, repairable, open technology for communities that want to live well with the planet. Currently in formation.",
  openGraph: {
    title: "Shiranui Corp — Solarpunk, made real",
    description:
      "Solar-powered, repairable, open technology for communities. Currently in formation.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f3efe3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="grain min-h-full flex flex-col">{children}</body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Caveat, Courier_Prime, Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/fx/motion-provider";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Typewriter labels — the "studio notebook" voice
const courierPrime = Courier_Prime({
  variable: "--font-courier",
  subsets: ["latin"],
  weight: ["400", "700"],
});

// Handwriting for stickers and margin notes
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin", "latin-ext"], // latin-ext has the dotless ı used by the wordmark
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
      className={`${geistSans.variable} ${courierPrime.variable} ${caveat.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="grain min-h-full flex flex-col">
        <MotionProvider>
          <Nav />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Anton, Instrument_Sans } from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-anton",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ULTRAWASH+ — Powerful Cleaning. Healthier Living.",
  description:
    "Direct product manufacturer in Ghaziabad: Bathroom Cleaner, Glass Cleaner, Hand Wash, Dish Wash, Detergent Liquid, Floor Cleaner, Car Wash, and White Phenyl.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${instrumentSans.variable} scroll-smooth`}
    >
      <body className="antialiased selection:bg-[#16A34A] selection:text-white">
        {children}
      </body>
    </html>
  );
}

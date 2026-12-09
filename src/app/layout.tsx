import type { Metadata } from "next";
import { Baloo_2, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const baloo2 = Baloo_2({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-baloo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ULTRAWASH+ | Powerful Cleaning. Healthier Living.",
  description:
    "Direct manufacturer of Bathroom Cleaner, Glass Cleaner, Hand Wash, Dish Wash, Detergent Liquid, Floor Cleaner, Car Wash, and White Phenyl in Govindpuram, Ghaziabad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${baloo2.variable} scroll-smooth`}
    >
      <body className="antialiased selection:bg-[#16A34A] selection:text-white">
        {children}
      </body>
    </html>
  );
}

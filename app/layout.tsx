import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
// import "./globals.css";
import "./globals.css";

import Header from "../components/Header";
import Footer from "../components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pakpreneurship",
  description: "A learning and incubation center",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable}  ${geistMono.variable} ${poppins.variable} antialiased bg-black`}
      >
        <Header />
        <div className="md:my-1 mx-2  md:mx-8">{children}</div>
        <Footer />
      </body>
    </html>
  );
}

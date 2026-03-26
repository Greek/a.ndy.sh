import Navbar from "@/components/Navbar";
import "./globals.css";
import { Inter } from "next/font/google";
import { useLiveReload } from 'next-contentlayer/hooks'
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "andreas' site",
    template: "%s · andreas' site",
  },
  description: "my cool little site for my cool little opinions.",
  metadataBase: new URL("https://a.ndy.sh"),
  alternates: {
    canonical: "https://a.ndy.sh"
  }
};

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.className} font-light`}>
      <body
        className={`flex flex-col mt-8 mx-5 max-w-3xl lg:mx-auto lg:mt-14 bg-white dark:bg-black dark:text-white`}
      >
        <Navbar />
        <div className={`flex-auto md:mx-12 md:mt-2`}>{children}</div>
      </body>
    </html>
  );
}

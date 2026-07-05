import type { Metadata } from "next";
import { Source_Serif_4, Inter } from "next/font/google";
import "./globals.css";
import { CostProvider } from "@/context/CostProvider";
import { AiAvailabilityProvider } from "@/context/AiAvailabilityProvider";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Quill — Editorial Dashboard",
  description: "A newsletter editorial dashboard with an AI writing assistant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${inter.variable}`}>
      <body>
        <AiAvailabilityProvider>
          <CostProvider>{children}</CostProvider>
        </AiAvailabilityProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LabProvider } from "@/context/lab-context";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SEAVCONN",
  description: "SEA & EVCONN Laboratory Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <LabProvider>{children}</LabProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Providers } from "@/app/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "EduVerse",
  description: "Privacy-preserving micro courses using Zama FHEVM",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-emerald-50">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}



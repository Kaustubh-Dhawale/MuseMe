import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { ProgressProvider } from "@/components/providers/ProgressProvider";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "MuseMe — Learn music, one note at a time",
  description:
    "A free, bite-sized way to learn Piano, Guitar, or Violin. Keep your streak alive!",
};

export const viewport: Viewport = {
  themeColor: "#1cb0f6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <ProgressProvider>{children}</ProgressProvider>
      </body>
    </html>
  );
}

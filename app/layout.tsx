import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";

export const metadata: Metadata = {
  title: "Carlos ❤️ Miu",
  description:
    "A place where our love story lives forever. Photos, memories, videos and every beautiful moment together.",
  keywords: [
    "Carlos",
    "Miu",
    "Love",
    "Love Story",
    "Vietnam",
    "Peru",
    "Memories",
    "Gallery",
    "Couple",
  ],
  authors: [{ name: "Carlos Delgado" }],
  openGraph: {
    title: "Carlos ❤️ Miu",
    description:
      "A place where our love story lives forever.",
    images: ["/images/hero.jpg"],
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body suppressHydrationWarning>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
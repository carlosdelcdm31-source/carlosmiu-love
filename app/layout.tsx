import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://carlosmiu.love"),

  title: {
    default: "Carlos ❤️ Miu",
    template: "%s | Carlos ❤️ Miu",
  },

  description:
    "A place where our love story lives forever. Photos, memories, videos and every beautiful moment together.",

  applicationName: "Carlos ❤️ Miu",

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
    "Photos",
    "Relationship",
  ],

  authors: [
    {
      name: "Carlos Delgado",
    },
  ],

  creator: "Carlos Delgado",

  publisher: "Carlos ❤️ Miu",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Carlos ❤️ Miu",
    description:
      "A place where our love story lives forever. Photos, memories, videos and every beautiful moment together.",
    url: "https://carlosmiu.love",
    siteName: "Carlos ❤️ Miu",
    locale: "en_US",
    type: "website",

    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "Carlos ❤️ Miu",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Carlos ❤️ Miu",
    description:
      "A place where our love story lives forever. Photos, memories, videos and every beautiful moment together.",
    images: ["/images/hero.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
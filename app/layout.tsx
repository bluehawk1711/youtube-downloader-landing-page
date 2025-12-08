import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default:
      "VideoDownloader - Free 4K Video Downloader for YouTube, Instagram & More",
    template: "%s | VideoDownloader",
  },
  description:
    "Download videos from YouTube, Instagram, TikTok, and more in 4K, HD, and MP3 formats. Free, fast, and secure video downloader for Windows.",
  keywords: [
    "video downloader 4k free",
    "free youtube video downloader",
    "instagram reel downloader",
    "youtube video downloader free",
    "tiktok downloader",
    "4k video downloader",
    "mp3 converter",
    "video saver",
  ],
  authors: [{ name: "VideoDownloader Team" }],
  creator: "VideoDownloader Team",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_APP_DOMAIN, // Replace with actual URL
    title: "VideoDownloader - The Ultimate Free Video Downloader",
    description:
      "Download 4K videos from YouTube, Instagram, and TikTok for free. No watermarks, high speed.",
    siteName: "VideoDownloader",
    images: [
      {
        url: "/og-image.png", // We should ideally create this too, but for now...
        width: 1200,
        height: 630,
        alt: "VideoDownloader App",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VideoDownloader - Free 4K Video Downloader",
    description: "Download videos from your favorite platforms in seconds.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/icon.png",
  },
};

import { ThemeProvider } from "@/components/theme-provider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <meta
        name="google-site-verification"
        content="4jBIp_u1ex8ub0zCeOXN-UnbczFciy1aAO90vr7yhH8"
      />
      <Script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4597858955128032"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

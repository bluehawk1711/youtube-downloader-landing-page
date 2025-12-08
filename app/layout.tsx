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
      "4K Video Downloader for Windows – Free YouTube, Instagram & TikTok Downloader",
    template: "%s | 4K Video Downloader",
  },

  description:
    "Free 4K video downloader for Windows. Download videos, audio, reels and playlists from YouTube, Instagram, TikTok, Twitter and 1000+ sites in MP4 and MP3 formats. Fast, secure and watermark-free.",

  keywords: [
    "4K video downloader",
    "free video downloader for Windows",
    "YouTube video downloader PC",
    "Instagram reels downloader",
    "TikTok video downloader",
    "MP4 downloader",
    "MP3 converter",
    "playlist downloader",
    "download YouTube videos free",
    "desktop video downloader",
    "HD video downloader",
  ],

  authors: [{ name: "4K Video Downloader Team" }],
  creator: "4K Video Downloader Team",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_APP_DOMAIN,
    title:
      "4K Video Downloader – Download Videos from YouTube, Instagram & TikTok Free",
    description:
      "Download 4K, HD and MP3 from YouTube, Instagram, TikTok, Twitter and 1000+ platforms. Fast, free, no ads, no watermarks.",
    siteName: "4K Video Downloader",
    images: [
      {
        url: "/logp.webp",
        width: 1200,
        height: 630,
        alt: "4K Video Downloader App",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "4K Video Downloader – Fast & Free YouTube Downloader",
    description:
      "Download YouTube videos, reels, shorts, TikTok videos and more in MP4, MP3 and 4K quality.",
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

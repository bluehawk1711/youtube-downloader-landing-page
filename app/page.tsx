import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Steps } from "@/components/Steps";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { AdBanner } from "@/components/adsComponent/AdBanner";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ParallaxSection } from "@/components/ParallaxSection";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "4K Video Downloader for Windows",
    alternateName:
      "YouTube Video Downloader, TikTok Downloader, Instagram Video Saver",
    operatingSystem: "Windows 10, Windows 11",
    applicationCategory: "MultimediaApplication",
    applicationSubCategory: "VideoDownloader",
    softwareVersion: "1.0.1",

    description:
      "Fast and free 4K video downloader for Windows. Download videos, playlists, audio, reels and shorts from YouTube, Instagram, TikTok, Twitter and 1000+ sites in MP4, MP3, and more.",

    keywords:
      "4K video downloader, YouTube downloader for PC, TikTok video download Windows, Instagram reels downloader, free video downloader app, MP4 download, MP3 converter, playlist downloader, desktop video downloader",

    featureList: [
      "Download videos in 1080p, 2K, 4K",
      "YouTube playlist and channel download",
      "Instagram reels and TikTok video download",
      "MP4 and MP3 conversion",
      "Batch video download",
      "No watermark downloads",
      "Fast download engine",
      "Supports 1000+ websites",
      "Free to use, no ads",
    ],

    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "1250",
    },

    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },

    downloadUrl:
      "https://github.com/gourav-1711/4k-video-downloader/releases/download/First/4k-video-downloader.Setup.1.0.0.exe",

    operatingSystemsSupported: ["Windows 10", "Windows 11"],
  };

  return (
    <main className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white selection:bg-blue-500/30 overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />
      <Hero />


      <ParallaxSection speed={0.05}>
        <Features />
      </ParallaxSection>
      <AdBanner />

      <ParallaxSection speed={0.1}>
        <Steps />
      </ParallaxSection>
      <AdBanner />

      <ParallaxSection speed={0.05}>
        <FAQ />
      </ParallaxSection>

      <Footer />
      <ScrollToTop />
    </main>
  );
}

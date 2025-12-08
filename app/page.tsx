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
    name: "VideoDownloader",
    operatingSystem: "Windows 10, Windows 11",
    applicationCategory: "MultimediaApplication",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "1250",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    description:
      "The ultimate video downloader for your desktop. Download videos from YouTube, Instagram, TikTok, and more in 4K.",
    featureList:
      "4K Download, Batch Download, MP3 Conversion, Playlist Support",
  };

  return (
    <main className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white selection:bg-blue-500/30 overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <Navbar />
      <Hero />

      {/* Ad between Hero and Features */}
      <div className="bg-zinc-50 dark:bg-zinc-950 py-8 flex justify-center">
        <AdBanner size="banner" className="max-w-4xl mx-4" />
      </div>

      <ParallaxSection speed={0.05}>
        <Features />
      </ParallaxSection>

      <ParallaxSection speed={0.1}>
        <Steps />
      </ParallaxSection>

      <ParallaxSection speed={0.05}>
        <FAQ />
      </ParallaxSection>

      <Footer />
      <ScrollToTop />
    </main>
  );
}

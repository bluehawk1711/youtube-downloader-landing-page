import {
  Download,
  Zap,
  Layers,
  Monitor,
  Shield,
  Video,
  Music,
  FileVideo,
  Settings,
  HelpCircle,
} from "lucide-react";
import { ListVideo } from "lucide-react";

export const siteConfig = {
  name: "4K Video Downloader",
  description:
    "Powerful 4K video downloader for YouTube, Instagram, TikTok, Twitter and 1000+ sites. Download videos, playlists, and audio in high quality.",
  downloadLink:
    "https://github.com/gourav-1711/4k-video-downloader/releases/download/First/4k-video-downloader.Setup.1.0.0.exe",
  version: "1.0.1",
};

export const heroData = {
  title: "4K Video Downloader Free",
  subtitle:
    "Download videos, audio, playlists, and channels from 1000+ supported websites in FHD, 4K, and multiple formats. Fast, reliable, and watermark-free.",
  ctaText: "Download for Windows",
  image: "/image1.webp",
  images: [
    "/image1.webp",
    "/image2.webp",
    "/image3.webp",
    "/image4.webp",
    "/image5.webp",
  ],
};

export const featuresData = [
  {
    title: "Modern & Easy Interface",
    description:
      "Clean, intuitive design that makes downloading videos fast and simple.",
    icon: Layers,
  },
  {
    title: "Multiple Formats & Quality Options",
    description:
      "Download videos as MP4, MP3, and other formats with resolutions up to 4K.",
    icon: Settings,
  },
  {
    title: "One-Click Playlist Downloads",
    description:
      "Download complete playlists or channels instantly without manual work.",
    icon: ListVideo,
  },
  {
    title: "Ultra-Fast Download Speed",
    description:
      "Optimized engine for quick video downloads without buffering delays.",
    icon: Zap,
  },
  {
    title: "Video & Audio Conversion",
    description:
      "Convert videos easily to MP4, MP3, and other supported media formats.",
    icon: FileVideo,
  },
  {
    title: "Playlist & Channel Support",
    description:
      "Save full YouTube playlists or entire channels with a single click.",
    icon: ListVideo,
  },
  {
    title: "No Watermarks Ever",
    description:
      "Download clean, original quality videos with zero branding or watermarks.",
    icon: Shield,
  },
  {
    title: "Offline Viewing Ready",
    description:
      "Store downloaded videos locally and watch them anytime without internet.",
    icon: Monitor,
  },
  {
    title: "Full HD & 4K Resolution",
    description:
      "Enjoy high-quality downloads including 1080p, 2K, and 4K formats.",
    icon: Video,
  },
];

export const supportedPlatforms = [
  { name: "YouTube", icon: "youtube" },
  { name: "Instagram", icon: "instagram" },
  { name: "TikTok", icon: "tiktok" },
  { name: "Twitter", icon: "twitter" },
];

export const supportedSites =
  "https://ytdl-org.github.io/youtube-dl/supportedsites.html";

export const stepsData = [
  {
    step: 1,
    title: "Copy the Video Link",
    description:
      "Copy the URL of the video, audio, playlist, or channel you want to download.",
  },
  {
    step: 2,
    title: "Paste Link & Choose Format",
    description:
      "Paste the link into the downloader and select your preferred quality and file format.",
  },
  {
    step: 3,
    title: "Download Instantly",
    description:
      "Click download and your video or audio file will be saved to your computer.",
  },
];

export const faqData = [
  {
    question: "Is this app free to use?",
    answer:
      "Yes. The 4K Video Downloader app is completely free, ad-free, and has no usage limits.",
  },
  {
    question: "Is the application safe?",
    answer:
      "Absolutely. The app does not collect personal data and contains no malware, tracking, or unwanted software.",
  },
  {
    question: "Which operating systems are supported?",
    answer: "Currently available for Windows 10 and Windows 11.",
  },
];

export const footerData = {
  copyright:
    "©2025 4K Video Downloader. Download videos from 1000+ supported websites.",
  links: [
    {
      label: "Home",
      href: "/",
    },
  ],
};
